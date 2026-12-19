const KOKORO_CDN_URLS = [
  "https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/dist/kokoro.web.js",
  "https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/+esm",
  "https://esm.sh/kokoro-js@1.2.1"
];

const MODEL_ID = "onnx-community/Kokoro-82M-v1.0-ONNX";

let tts = null;
let initPromise = null;
let activeDevice = null;
let activeDtype = null;

async function loadKokoroModule() {
  const errors = [];
  for (const url of KOKORO_CDN_URLS) {
    try {
      const mod = await import(url);
      if (mod && mod.KokoroTTS) {
        return mod;
      }
      if (mod && mod.default && mod.default.KokoroTTS) {
        return mod.default;
      }
      errors.push(`${url}: KokoroTTS export not found`);
    } catch (err) {
      errors.push(`${url}: ${err && err.message ? err.message : String(err)}`);
    }
  }
  throw new Error(`kokoro-js の読み込みに失敗しました (${errors.join(" | ")})`);
}

async function hasUsableWebGPU() {
  try {
    if (typeof navigator === "undefined" || !navigator.gpu) return false;
    const adapter = await navigator.gpu.requestAdapter();
    return Boolean(adapter);
  } catch (_) {
    return false;
  }
}

function encodeWavFromFloat32(samples, sampleRate) {
  const numSamples = samples.length;
  const buffer = new ArrayBuffer(44 + numSamples * 2);
  const view = new DataView(buffer);

  function writeString(offset, str) {
    for (let i = 0; i < str.length; i += 1) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  }

  writeString(0, "RIFF");
  view.setUint32(4, 36 + numSamples * 2, true);
  writeString(8, "WAVE");
  writeString(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeString(36, "data");
  view.setUint32(40, numSamples * 2, true);

  let offset = 44;
  for (let i = 0; i < numSamples; i += 1) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    offset += 2;
  }
  return buffer;
}

async function initializeModel() {
  if (tts) {
    return { device: activeDevice, dtype: activeDtype };
  }
  if (initPromise) {
    return initPromise;
  }

  initPromise = (async () => {
    self.postMessage({ type: "status", state: "loading", message: "ライブラリを読み込み中..." });
    const { KokoroTTS } = await loadKokoroModule();

    const fileProgress = new Map();
    const progressCallback = (info) => {
      if (!info) return;
      const file = info.file || "model";
      if (typeof info.loaded === "number" && typeof info.total === "number" && info.total > 0) {
        fileProgress.set(file, { loaded: info.loaded, total: info.total });
        let loadedSum = 0;
        let totalSum = 0;
        for (const item of fileProgress.values()) {
          loadedSum += item.loaded;
          totalSum += item.total;
        }
        const percent = Math.min(100, Math.round((loadedSum / totalSum) * 100));
        self.postMessage({
          type: "progress",
          percent,
          loaded: loadedSum,
          total: totalSum,
          file
        });
      } else if (typeof info.progress === "number") {
        self.postMessage({
          type: "progress",
          percent: Math.min(100, Math.round(info.progress)),
          file
        });
      }
    };

    const webgpuAvailable = await hasUsableWebGPU();
    const candidates = webgpuAvailable
      ? [
          { device: "webgpu", dtype: "fp16" },
          { device: "wasm", dtype: "q8" }
        ]
      : [{ device: "wasm", dtype: "q8" }];

    let lastError = null;
    for (const candidate of candidates) {
      try {
        fileProgress.clear();
        self.postMessage({
          type: "status",
          state: "loading",
          message: `Kokoro モデルを読み込み中 (${candidate.device.toUpperCase()} / ${candidate.dtype})...`
        });
        tts = await KokoroTTS.from_pretrained(MODEL_ID, {
          dtype: candidate.dtype,
          device: candidate.device,
          progress_callback: progressCallback
        });
        activeDevice = candidate.device;
        activeDtype = candidate.dtype;
        self.postMessage({
          type: "ready",
          device: activeDevice,
          dtype: activeDtype
        });
        return { device: activeDevice, dtype: activeDtype };
      } catch (err) {
        lastError = err;
        tts = null;
      }
    }

    initPromise = null;
    throw lastError || new Error("Kokoro モデルの初期化に失敗しました。");
  })();

  return initPromise;
}

self.addEventListener("message", async (event) => {
  const data = event.data || {};

  if (data.type === "init") {
    try {
      await initializeModel();
    } catch (err) {
      self.postMessage({
        type: "error",
        id: data.id || null,
        message: err && err.message ? err.message : String(err)
      });
    }
    return;
  }

  if (data.type === "generate") {
    const { id, text, voice = "af_heart", speed = 1.0 } = data;
    try {
      await initializeModel();
      const rawAudio = await tts.generate(text, { voice, speed });

      let wavBuffer;
      if (rawAudio && typeof rawAudio.toBlob === "function") {
        const blob = rawAudio.toBlob();
        wavBuffer = await blob.arrayBuffer();
      } else if (rawAudio && rawAudio.audio) {
        wavBuffer = encodeWavFromFloat32(rawAudio.audio, rawAudio.sampling_rate || 24000);
      } else {
        throw new Error("音声データの生成に失敗しました。");
      }

      self.postMessage({ type: "audio", id, wavBuffer }, [wavBuffer]);
    } catch (err) {
      self.postMessage({
        type: "error",
        id,
        message: err && err.message ? err.message : String(err)
      });
    }
  }
});
