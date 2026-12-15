// オンライン英会話で間違えた英語表現・学んだ表現のデータ
// 新しい表現を追加する場合は、配列の先頭（最新順）にオブジェクトを追加してください。
window.ENGLISH_ENTRIES = [
  {
    id: "2026-12-15-10",
    date: "2026-12-15",
    category: "Naturalness",
    whatISaid: "Its position is not good for me, so I will not decide Amazon job.",
    correction: "The position wasn't a good fit for me, so I decided not to take the job at Amazon.",
    japanese: "そのポジションは私に合わなかったので、Amazonの仕事は選ばないことにしました。",
    explanation:
      "「〜しないことに決める」は「not decide 〜」ではなく「decide not to + 動詞」で表します。また、仕事や環境が「自分に合っている」と言うときは「a good fit for me」を使うと非常に自然です。過去の出来事なので時制も過去形（wasn't / decided）にします。",
    examples: [
      "The role wasn't a good fit for me, so I decided not to accept the offer.",
      "I decided not to go back to my hometown this December because of work."
    ],
    tags: ["naturalness", "infinitive", "career"],
    mastered: false
  },
  {
    id: "2026-12-15-09",
    date: "2026-12-15",
    category: "Grammar",
    whatISaid: "I think it keeps me my motivation.",
    correction: "I think it keeps me motivated.",
    japanese: "それが私のモチベーションを保ってくれると思います。",
    explanation:
      "「keep + 人 + 形容詞（motivated）」の形で「人のやる気を保たせる」とすっきり表現できます。「keeps me my motivation」のように目的語を2つ並べるのは不自然です。名詞の「motivation」を使いたいときは「keeps my motivation up」と言います。",
    examples: [
      "Talking with people working in the industry really kept me motivated.",
      "Setting small goals helps me keep my motivation up."
    ],
    tags: ["grammar", "collocation", "mindset"],
    mastered: false
  },
  {
    id: "2026-12-15-08",
    date: "2026-12-15",
    category: "Vocabulary",
    whatISaid: "So I choose a maker like an automobile, a personal computer, an appliance.",
    correction: "So I chose a manufacturer, such as an automaker, PC maker, or home appliance company.",
    japanese: "そのため、自動車やパソコン、家電などのメーカーを選びました。",
    explanation:
      "日本語の「メーカー（製造会社）」をそのまま「a maker」と言うのは和製英語的で不自然です。単独で「メーカー」と言うときは「a manufacturer」を使います（「automaker」「PC maker」のように製品名と組み合わせた複合語なら自然です）。",
    examples: [
      "I wanted to work for a manufacturer where I can build physical products.",
      "Japan is well known for its automobile and electronics manufacturers."
    ],
    tags: ["vocabulary", "wasei-eigo", "business"],
    mastered: false
  },
  {
    id: "2026-12-15-07",
    date: "2026-12-15",
    category: "Idioms",
    whatISaid: "Now I am a software and hardware engineer, so I came to my dream.",
    correction: "Now I'm a software and hardware engineer, so my dream came true.",
    japanese: "今はソフトウェアとハードウェア両方のエンジニアになり、夢がかないました。",
    explanation:
      "「夢がかなう」は「come to my dream」ではなく「my dream came true」が英語の定番表現です。自分を主語にしたい場合は「I achieved my dream.」や「I made my dream come true.」と言います。",
    examples: [
      "Working as both a software and hardware engineer made my dream come true.",
      "I hope your dream of traveling around Europe comes true."
    ],
    tags: ["idioms", "collocation", "career"],
    mastered: false
  },
  {
    id: "2026-12-15-06",
    date: "2026-12-15",
    category: "Preposition",
    whatISaid: "My company has a lot office in Japan, so we can work at Hokkaido, Osaka, Tokyo, and Nagoya.",
    correction: "My company has a lot of offices in Japan, so we can work in Hokkaido, Osaka, Tokyo, and Nagoya.",
    japanese: "私の会社は日本各地に多くのオフィスがあるので、北海道や大阪、東京、名古屋などで働けます。",
    explanation:
      "都市や都道府県など広いエリアの中で働くときは、前置詞「at」ではなく「in」を使います（「at」は特定の建物や地点に使います）。また、「たくさんの〜」は「a lot of + 複数名詞（offices）」の形にします。",
    examples: [
      "Our company has offices in Tokyo, Osaka, and Nagoya.",
      "I work at an office in central Tokyo."
    ],
    tags: ["preposition", "plural", "work"],
    mastered: false
  },
  {
    id: "2026-12-15-05",
    date: "2026-12-15",
    category: "Grammar",
    whatISaid: "I couldn't choice the company because of money.",
    correction: "I couldn't choose that company because of the salary.",
    japanese: "給与面の理由で、その会社を選ぶことができませんでした。",
    explanation:
      "「choice」は名詞（選択）なので、助動詞「couldn't」の後ろには置けません。動詞の「choose（選ぶ）」を使います。また、就職先を決める文脈での「お金」は「money」より「the salary」と言うとビジネスらしく自然です。",
    examples: [
      "It was hard to choose between two great job offers.",
      "I had to make a difficult choice about my career."
    ],
    tags: ["grammar", "part-of-speech", "business"],
    mastered: false
  },
  {
    id: "2026-12-15-04",
    date: "2026-12-15",
    category: "Grammar",
    whatISaid: "I worked software engineer at a robot company as internship and part-time job.",
    correction: "I worked as a software engineer at a robotics company as an intern and part-timer.",
    japanese: "ロボット企業で、インターンやアルバイトとしてソフトウェアエンジニアの仕事をしていました。",
    explanation:
      "「〜（職種）として働く」と言うときは「work as a + 職種」のように前置詞「as」と冠詞が必要です。また、人を指す場合は「internship（制度）」ではなく「an intern（インターン生）」、「part-time job（仕事）」ではなく「a part-timer（アルバイト従業員）」を使います。",
    examples: [
      "During university, I worked as an intern at a robotics company.",
      "She works as a hardware engineer in Tokyo."
    ],
    tags: ["grammar", "preposition", "work"],
    mastered: false
  },
  {
    id: "2026-12-15-03",
    date: "2026-12-15",
    category: "Preposition",
    whatISaid: "There are a lot of food stalls in New Year's, so I want to go with my friends.",
    correction: "There are a lot of food stalls on New Year's Day, so I want to go with my friends.",
    japanese: "お正月には屋台がたくさん出るので、友達と行きたいです。",
    explanation:
      "「元日に・お正月に」と言うときは前置詞「in」ではなく、特定の日には「on New Year's Day」、お正月期間全体を指すときは「during the New Year holidays」や「for New Year's」を使います。",
    examples: [
      "I'm planning to visit a nearby shrine on New Year's Day.",
      "Many people go back to their hometowns during the New Year holidays."
    ],
    tags: ["preposition", "time", "culture"],
    mastered: false
  },
  {
    id: "2026-12-15-02",
    date: "2026-12-15",
    category: "Grammar",
    whatISaid: "In my previous work, I don't have to go to the office, but by now, I have to go to the office.",
    correction: "In my previous role, I didn't have to go to the office, but now I have to.",
    japanese: "前の部署では出社する必要がありませんでしたが、今は出社しなければなりません。",
    explanation:
      "過去と現在を対比して「でも今は〜」と言うときは、「by now（今ごろまでには）」ではなくシンプルに「but now」を使います。また、以前の仕事の話なので「don't have to」は過去形の「didn't have to」にします。",
    examples: [
      "In my previous role, I worked fully remotely, but now I commute to the office.",
      "I used to hate coffee, but now I drink it every morning."
    ],
    tags: ["grammar", "tense", "work"],
    mastered: false
  },
  {
    id: "2026-12-15-01",
    date: "2026-12-15",
    category: "Phrasal Verb",
    whatISaid: "I may fall down asleep after lunch.",
    correction: "I might fall asleep after lunch.",
    japanese: "昼食のあと眠ってしまうかもしれません。",
    explanation:
      "「眠りに落ちる・寝落ちする」は「fall down asleep」ではなく「fall asleep」と言います。「fall down」は「（地面に）転ぶ・倒れる」という意味の別の句動詞なので、「down」は入れません。",
    examples: [
      "If I eat too much for lunch, I tend to fall asleep in the afternoon.",
      "I fell asleep on the train on my way home."
    ],
    tags: ["phrasal-verb", "sleep", "daily"],
    mastered: false
  },
  {
    id: "2026-12-14-10",
    date: "2026-12-14",
    category: "Grammar",
    whatISaid: "I use a lot of technologies, and I like study which is needed to make.",
    correction: "I used a lot of technology, and I liked studying things needed to make stuff.",
    japanese: "たくさんの技術に触れましたし、ものづくりに必要な勉強は好きでした。",
    explanation:
      "「科学技術全般」を指すときの「technology」は不可算名詞なので複数形にせず「a lot of technology」と言います。また、他動詞「make」の後ろには目的語（things / stuff）を補い、高校時代の話なので動詞も過去形（used / liked）にします。",
    examples: [
      "We used a lot of modern technology at my technical high school.",
      "I enjoy studying subjects that help me build things."
    ],
    tags: ["grammar", "uncountable", "school"],
    mastered: false
  },
  {
    id: "2026-12-14-09",
    date: "2026-12-14",
    category: "Vocabulary",
    whatISaid: "Shorinji Kenpo is mixed karate and judo.",
    correction: "Shorinji Kenpo is a mix of karate and judo.",
    japanese: "少林寺拳法は空手と柔道を合わせたような武道です。",
    explanation:
      "「AとBを合わせたもの」と説明するとき、「is mixed A and B」は文法的に不自然です。名詞を使って「is a mix of A and B（a combination of A and B）」とするか、動詞で「combines A and B」と表現します。",
    examples: [
      "This martial art is a mix of striking techniques and throws.",
      "The course combines engineering and computer science."
    ],
    tags: ["vocabulary", "collocation", "hobby"],
    mastered: false
  },
  {
    id: "2026-12-14-08",
    date: "2026-12-14",
    category: "Grammar",
    whatISaid: "I can't memorize the year which it happened.",
    correction: "I can't memorize the year when it happened.",
    japanese: "その出来事が起きた年号を覚えられません。",
    explanation:
      "「the year」のように「時」を表す名詞を説明し、後ろに完全な文（it happened）が続くときは、関係代名詞「which」ではなく関係副詞「when」（または「in which」）を使います。",
    examples: [
      "I always forget the exact year when historical events happened.",
      "Do you remember the day when we first met?"
    ],
    tags: ["grammar", "relative-clause", "school"],
    mastered: false
  },
  {
    id: "2026-12-14-07",
    date: "2026-12-14",
    category: "Grammar",
    whatISaid: "If I'm not receiving my suitcase before presentation, I had to print my presentation material at Spain's store.",
    correction: "If I hadn't received my suitcase before the presentation, I would have had to print my materials at a store in Spain.",
    japanese: "もし発表前にスーツケースを受け取れていなかったら、スペインのお店で資料を印刷しなければならなかったでしょう。",
    explanation:
      "過去の事実に反する仮定（「もし〜していなかったら…しなければならなかった」）は、仮定法過去完了の「If + 主語 + had(n't) + 過去分詞, 主語 + would have + 過去分詞」で表します。また、「スペインのお店」は「Spain's store」より「a store in Spain」が自然です。",
    examples: [
      "If I hadn't packed a backup file, I would have been in big trouble.",
      "If she hadn't helped me, I wouldn't have gotten my luggage back in time."
    ],
    tags: ["grammar", "conditional", "travel"],
    mastered: false
  },
  {
    id: "2026-12-14-06",
    date: "2026-12-14",
    category: "Grammar",
    whatISaid: "I asked him how to translate English to Spanish.",
    correction: "I asked him to translate English into Spanish.",
    japanese: "彼に英語をスペイン語に訳してくれるよう頼みました。",
    explanation:
      "「ask + 人 + how to 〜」は「どうやって〜するか方法を尋ねる」という意味になります。「〜してくれるよう頼む」と依頼するときは「ask + 人 + to 動詞」を使います。また、「AをBに翻訳する」は「translate A into B」と前置詞「into」を使うのが定番です。",
    examples: [
      "I asked a bilingual staff member to translate my question into Spanish.",
      "Could you translate this email into English for me?"
    ],
    tags: ["grammar", "infinitive", "travel"],
    mastered: false
  },
  {
    id: "2026-12-14-05",
    date: "2026-12-14",
    category: "Grammar",
    whatISaid: "So I was so tough.",
    correction: "So it was really tough for me.",
    japanese: "だから私にとって本当に大変でした。",
    explanation:
      "人（I）を主語にして「I was tough」と言うと「私（の性格や体）がタフ・手ごわいだった」という意味になってしまいます。「（状況が）大変だった・つらかった」と伝えたいときは出来事を主語にして「It was tough (for me).」と言います。",
    examples: [
      "Communicating without speaking Spanish was really tough for me.",
      "It was tough to find someone who spoke both English and Spanish."
    ],
    tags: ["grammar", "subject", "daily"],
    mastered: false
  },
  {
    id: "2026-12-14-04",
    date: "2026-12-14",
    category: "Grammar",
    whatISaid: "She searched the luggage where it is.",
    correction: "She tracked down where my luggage was.",
    japanese: "彼女は私の荷物がどこにあるか突き止めてくれました。",
    explanation:
      "「search + 場所」は「場所を捜索する」という意味になり、物を探すときは「search for + 物」とする必要があります。「どこにあるか突き止める・見つけ出す」という文脈では「track down」や「find out」を使うと自然です。過去の話なので節の中も時制を合わせて「was」にします。",
    examples: [
      "Thanks to my sister, she helped me find out where my luggage was.",
      "The airline staff tracked down my lost suitcase at the airport."
    ],
    tags: ["grammar", "phrasal-verb", "travel"],
    mastered: false
  },
  {
    id: "2026-12-14-03",
    date: "2026-12-14",
    category: "Vocabulary",
    whatISaid: "And first of all, I've lost my luggage.",
    correction: "And worst of all, I lost my luggage.",
    japanese: "しかも最悪なことに、荷物をなくしてしまいました。",
    explanation:
      "「first of all」は「まず第一に」という意味です。トラブルが重なって「さらに悪いことに・最悪なことに」と伝えたいときは「worst of all」や「to make matters worse」を使います。また、過去の特定の出来事なので現在完了（I've lost）ではなく過去形（I lost）にします。",
    examples: [
      "I was already nervous traveling alone, and worst of all, my luggage went missing.",
      "It started raining, and to make matters worse, I forgot my umbrella."
    ],
    tags: ["vocabulary", "tense", "travel"],
    mastered: false
  },
  {
    id: "2026-12-14-02",
    date: "2026-12-14",
    category: "Grammar",
    whatISaid: "Go to Spain for attending academic conferences is memorable.",
    correction: "Going to Spain to attend an academic conference was a memorable experience.",
    japanese: "学会に参加するためスペインに行ったことが思い出深いです。",
    explanation:
      "動詞句を文の主語にするときは原形（Go）ではなく動名詞（Going）にします。また、人の行動の目的を表す「〜するために」は「for + -ing」ではなくto不定詞（to attend）を使います（「for + -ing」は道具や仕組みの用途に使います）。",
    examples: [
      "Going abroad alone to attend a conference was nerve-wracking.",
      "I traveled to Spain to present my research."
    ],
    tags: ["grammar", "gerund", "infinitive"],
    mastered: false
  },
  {
    id: "2026-12-14-01",
    date: "2026-12-14",
    category: "Preposition",
    whatISaid: "So-so, because I'm busy for my work.",
    correction: "So-so, because I'm busy with work.",
    japanese: "まあまあです。仕事で忙しいので。",
    explanation:
      "「〜で忙しい」と言うときは前置詞「for」ではなく「with」を使い、「be busy with 〜」と表現します。なお、後ろに動作を続ける場合は「busy + 動名詞（-ing）」の形（例：busy working）にします。",
    examples: [
      "I've been really busy with work since I moved to a new position.",
      "She's busy preparing for her presentation next week."
    ],
    tags: ["preposition", "collocation", "work"],
    mastered: false
  },
  {
    id: "2026-12-10-10",
    date: "2026-12-10",
    category: "Vocabulary",
    whatISaid: "If I go to Europe, I have to take at least one week leaves.",
    correction: "If I go to Europe, I have to take at least a week off.",
    japanese: "ヨーロッパに行くなら、少なくとも1週間は休みを取る必要があります。",
    explanation:
      "「休暇」という意味の「leave」は不可算名詞なので複数形の「leaves」にはしません（「leaves」は「木の葉」に聞こえてしまいます）。日常会話では「take a week off（1週間休みを取る）」または「take at least one week of leave」と言うのが自然です。",
    examples: [
      "It's hard to take a whole week off from work.",
      "I'm planning to take three days off next month to visit Taiwan."
    ],
    tags: ["vocabulary", "uncountable", "work"],
    mastered: false
  },
  {
    id: "2026-12-10-09",
    date: "2026-12-10",
    category: "Vocabulary",
    whatISaid: "I want to go to other countries like German, France, and Finland.",
    correction: "I want to visit other countries like Germany, France, and Finland.",
    japanese: "ドイツやフランス、フィンランドなど他の国々にも行ってみたいです。",
    explanation:
      "「German」は「ドイツの・ドイツ人・ドイツ語」を表す語で、国名は「Germany」です。他の国名（France / Finland）と並べるときは国名の「Germany」を使います。",
    examples: [
      "I'd love to travel around Germany and France someday.",
      "My friend speaks German and works in Germany."
    ],
    tags: ["vocabulary", "country", "travel"],
    mastered: false
  },
  {
    id: "2026-12-10-08",
    date: "2026-12-10",
    category: "Grammar",
    whatISaid: "I only have been to Spain.",
    correction: "I have only been to Spain.",
    japanese: "（ヨーロッパでは）スペインにしか行ったことがありません。",
    explanation:
      "現在完了形（have + 過去分詞）で副詞「only」を使うときは、助動詞「have」の後ろ、過去分詞「been」の前に置いて「I have only been to 〜（I've only been to 〜）」とするのが自然な語順です。",
    examples: [
      "In Europe, I've only been to Spain so far.",
      "I've only tried crocheting a few times."
    ],
    tags: ["grammar", "word-order", "travel"],
    mastered: false
  },
  {
    id: "2026-12-10-07",
    date: "2026-12-10",
    category: "Grammar",
    whatISaid: "Before having my siblings, I don't have anybody to play with.",
    correction: "Before my siblings were born, I didn't have anyone to play with.",
    japanese: "きょうだいが生まれる前は、一緒に遊ぶ相手がいませんでした。",
    explanation:
      "「弟や妹ができる（生まれる）前は」と言うときは「Before having my siblings」より「Before my siblings were born」の方が自然です。また、子ども時代の話なので動詞も現在形（don't have）ではなく過去形（didn't have）にします。",
    examples: [
      "Before my younger sister was born, I was an only child.",
      "When I was little, I didn't have anyone to play video games with at home."
    ],
    tags: ["grammar", "tense", "family"],
    mastered: false
  },
  {
    id: "2026-12-10-06",
    date: "2026-12-10",
    category: "Naturalness",
    whatISaid: "I've never experienced it like that.",
    correction: "I've never experienced anything like that.",
    japanese: "そのような経験は一度もありません。",
    explanation:
      "「そういうことは経験したことがない」と言うとき、「it like that」は不自然です。否定文（never）の中で「そのようなこと（何事も）」を表すときは「anything like that」を使います。特定の出来事だけを指すならシンプルに「I've never experienced that.」と言います。",
    examples: [
      "I've seen people sleeping on the street, but I've never experienced anything like that myself.",
      "Have you ever experienced anything like that?"
    ],
    tags: ["naturalness", "pronoun", "conversation"],
    mastered: false
  },
  {
    id: "2026-12-10-05",
    date: "2026-12-10",
    category: "Grammar",
    whatISaid: "I couldn't focus on my work yesterday's morning.",
    correction: "I couldn't focus on my work yesterday morning.",
    japanese: "昨日の朝は仕事に集中できませんでした。",
    explanation:
      "「昨日の朝」は所有格の「's」を付けず「yesterday morning」と言います。「tomorrow morning（明日の朝）」「yesterday afternoon（昨日の午後）」「last night（昨夜）」も同様に「's」は不要です。",
    examples: [
      "I had a bad hangover yesterday morning, so I couldn't concentrate.",
      "Let's have a quick meeting tomorrow morning at 10."
    ],
    tags: ["grammar", "time", "daily"],
    mastered: false
  },
  {
    id: "2026-12-10-04",
    date: "2026-12-10",
    category: "Grammar",
    whatISaid: "Last Sunday, I eat out with my siblings in Tokyo.",
    correction: "Last Sunday, I ate out with my siblings in Tokyo.",
    japanese: "先週の日曜日、東京できょうだいたちと外食しました。",
    explanation:
      "「last Sunday」や「the day before yesterday」など過去の出来事を話すときは、現在形の「eat out」ではなく不規則動詞の過去形「ate out」を使います。会話中にとっさに過去形へ切り替えられるように意識しておくと自然です。",
    examples: [
      "The day before yesterday, I ate out with my friends after work.",
      "We ate out at an Italian restaurant near Tokyo Station last weekend."
    ],
    tags: ["grammar", "tense", "daily"],
    mastered: false
  },
  {
    id: "2026-12-10-03",
    date: "2026-12-10",
    category: "Vocabulary",
    whatISaid: "There are a lot of attendance, so the networking speed is slow.",
    correction: "There are a lot of attendees, so the internet speed slows down.",
    japanese: "参加者が多いので、インターネットの速度が遅くなります。",
    explanation:
      "「attendance」は「出席・出席率」を表す不可算名詞なので、「参加者・出席者」という人を指すときは複数形の「attendees」や「participants」を使います。また、通信速度は「networking speed」ではなく「internet speed」または「internet connection」と言うのが自然です。",
    examples: [
      "There were over fifty attendees in yesterday's online meeting.",
      "My internet speed slows down when everyone turns on their video."
    ],
    tags: ["vocabulary", "business", "tech"],
    mastered: false
  },
  {
    id: "2026-12-10-02",
    date: "2026-12-10",
    category: "Grammar",
    whatISaid: "Everyone don't turn on camera.",
    correction: "Nobody turns on their camera.",
    japanese: "誰もカメラをオンにしません。",
    explanation:
      "「everyone」は単数扱いなので「don't」は使えません。また、「Everyone doesn't 〜」と言うと「全員が〜するわけではない（部分否定）」という意味になるため、「誰も〜しない」と全面否定するときは「Nobody」または「No one」を主語にして単数動詞（turns on）を使います。「camera」には所有格「their」も補います。",
    examples: [
      "Nobody turns on their camera during large online meetings.",
      "Everyone keeps their camera off to save bandwidth."
    ],
    tags: ["grammar", "negation", "business"],
    mastered: false
  },
  {
    id: "2026-12-10-01",
    date: "2026-12-10",
    category: "Grammar",
    whatISaid: "In my work time, I usually communicate with chat, so I hardly have time to verbal communication.",
    correction: "During work hours, I usually communicate via chat, so I hardly have time for verbal communication.",
    japanese: "勤務時間中はたいていチャットでやり取りするので、口頭で話す時間がほとんどありません。",
    explanation:
      "「勤務時間中に」は「in my work time」ではなく「during work hours」や「at work」と言います。「チャットで」という連絡手段は「via chat」または「by chat」が自然です。また、名詞（verbal communication）につなぐ前置詞は「to」ではなく「for」（動詞を使うなら「to communicate verbally」）にします。",
    examples: [
      "During work hours, I mostly communicate with my team via chat.",
      "I rarely have time for verbal communication when working remotely."
    ],
    tags: ["grammar", "preposition", "business"],
    mastered: false
  },
  {
    id: "2026-12-07-10",
    date: "2026-12-07",
    category: "Grammar",
    whatISaid: "For me, my grandmother and father are taking care of me.",
    correction: "In my case, my grandparents took care of me.",
    japanese: "私の場合、祖父母が面倒を見てくれていました。",
    explanation:
      "子ども時代の話をするときは現在進行形（are taking care）ではなく過去形（took care）や「used to take care」を使います。また、「祖父と祖母」は「grandmother and father」ではなく「grandparents」とまとめるとすっきり自然です。",
    examples: [
      "When I was little, my grandparents often took care of me after school.",
      "In my case, both of my parents worked full-time."
    ],
    tags: ["grammar", "tense", "family"],
    mastered: false
  },
  {
    id: "2026-12-07-09",
    date: "2026-12-07",
    category: "Grammar",
    whatISaid: "There are few kindergartens, so we cannot go my children to kindergarten if we want.",
    correction: "There are too few kindergartens, so we can't send our children to kindergarten even if we want to.",
    japanese: "幼稚園が少なすぎるので、通わせたくても子どもを幼稚園に行かせられません。",
    explanation:
      "「go」は自動詞なので「go my children」のように目的語を置けません。「子どもを幼稚園（学校）に通わせる」と言うときは他動詞「send」を使って「send our children to kindergarten」と表現します。",
    examples: [
      "Many working parents struggle to send their children to daycare in Tokyo.",
      "My parents sent me to a local kindergarten near our house."
    ],
    tags: ["grammar", "transitive-verb", "family"],
    mastered: false
  },
  {
    id: "2026-12-07-08",
    date: "2026-12-07",
    category: "Preposition",
    whatISaid: "I want to have a first kid until 30 years old.",
    correction: "I want to have my first child by the time I'm 30.",
    japanese: "30歳までに最初の子を持ちたいです。",
    explanation:
      "「〜までに」という期限を表すときは、「until（〜までずっと継続）」ではなく前置詞「by」を使います。年齢の期限は「by age 30」や「by the time I'm 30（by the time I turn 30）」と言うのが自然です。",
    examples: [
      "I'd like to get married by the time I turn 30.",
      "Please submit the report by Friday, not until Friday."
    ],
    tags: ["preposition", "time", "family"],
    mastered: false
  },
  {
    id: "2026-12-07-07",
    date: "2026-12-07",
    category: "Grammar",
    whatISaid: "If one of the kids go out, other kids are lonely.",
    correction: "If one of the kids goes out, the other one will be lonely.",
    japanese: "2人のうち1人が出かけると、もう1人が寂しくなってしまいます。",
    explanation:
      "「one of + 複数名詞」は「〜のうちの1人」という単数扱いなので動詞に「-s」を付けて「goes out」にします。また、2人のうちの「残りのもう1人」は「other kids」ではなく特定の単数を指す「the other one（the other kid）」で表します。",
    examples: [
      "One of my siblings lives in Seattle, and the other two live in Nagoya.",
      "I have two sisters; one is married, and the other is a university student."
    ],
    tags: ["grammar", "pronoun", "family"],
    mastered: false
  },
  {
    id: "2026-12-07-06",
    date: "2026-12-07",
    category: "Grammar",
    whatISaid: "If I have one children, I think he is lonely because he don't have anyone to play with.",
    correction: "If I have one child, I think he'll be lonely because he won't have anyone to play with.",
    japanese: "子どもが1人だけだと、遊ぶ相手がいなくて寂しいと思います。",
    explanation:
      "「children」は複数形なので、1人のときは単数形の「one child」にします。また、主語が三人称単数（he）なので「he don't have」ではなく「he doesn't have」、将来の仮定なら「he won't have」とします。",
    examples: [
      "Being an only child can sometimes feel lonely.",
      "He doesn't have anyone to play video games with at home."
    ],
    tags: ["grammar", "plural", "family"],
    mastered: false
  },
  {
    id: "2026-12-07-05",
    date: "2026-12-07",
    category: "Vocabulary",
    whatISaid: "Because it takes much money to go back to my hometown.",
    correction: "Because it costs a lot of money to go back to my hometown.",
    japanese: "実家に帰るのにお金がたくさんかかるからです。",
    explanation:
      "時間がかかるときは「take」を使いますが、お金がかかるときは動詞「cost」を使うのが自然です。また、「much money」は主に否定文や疑問文で使い、肯定文では「a lot of money」を使います。",
    examples: [
      "It costs about a hundred dollars to take the bullet train to Nagoya.",
      "It takes two hours, and it costs a lot of money."
    ],
    tags: ["vocabulary", "verb", "money"],
    mastered: false
  },
  {
    id: "2026-12-07-04",
    date: "2026-12-07",
    category: "Naturalness",
    whatISaid: "I'm happy with boys and girls.",
    correction: "I'll be happy with either a boy or a girl.",
    japanese: "男の子でも女の子でも、どちらでも嬉しいです。",
    explanation:
      "生まれてくる赤ちゃんが「男の子でも女の子でもどちらでも」と言うときは、複数の「boys and girls」ではなく「either A or B（AかBのどちらか）」を使い、「either a boy or a girl」と単数形で表します。これからの話なので「I'll be happy」とするとさらに自然です。",
    examples: [
      "We'll be happy with either a boy or a girl as long as the baby is healthy.",
      "You can choose either coffee or tea with your meal."
    ],
    tags: ["naturalness", "conjunction", "family"],
    mastered: false
  },
  {
    id: "2026-12-07-03",
    date: "2026-12-07",
    category: "Grammar",
    whatISaid: "Last summer, I've been to Seattle to see my sister.",
    correction: "Last summer, I went to Seattle to see my sister.",
    japanese: "去年の夏、妹に会うためにシアトルへ行きました。",
    explanation:
      "「last summer」「yesterday」など明確な過去の一時点を表す語句と一緒に、現在完了形（have been to）は使えません。過去の出来事としてシンプルに過去形「went to」を使います。",
    examples: [
      "Last summer, I visited my sister and her husband in Seattle.",
      "I have been to Seattle twice, and I went there last August."
    ],
    tags: ["grammar", "tense", "travel"],
    mastered: false
  },
  {
    id: "2026-12-07-02",
    date: "2026-12-07",
    category: "Grammar",
    whatISaid: "Now I don't have girlfriend now.",
    correction: "I don't have a girlfriend right now.",
    japanese: "今は彼女がいません。",
    explanation:
      "文頭と文末に「now」を2回重ねる必要はありません。「今現在」と自然に言うときは文末に「right now」を置きます。また、「girlfriend」は可算名詞なので不定冠詞「a」を忘れずに付けます。",
    examples: [
      "I don't have a girlfriend right now, so I'm focusing on my career.",
      "She doesn't have a car at the moment."
    ],
    tags: ["grammar", "article", "daily"],
    mastered: false
  },
  {
    id: "2026-12-07-01",
    date: "2026-12-07",
    category: "Vocabulary",
    whatISaid: "Today I eat out with my sister. She goes back to Japan.",
    correction: "Tonight, I'm eating out with my sister. She came back to Japan.",
    japanese: "今夜、妹と外食します。日本に帰ってきているんです。",
    explanation:
      "話し手（自分）が今いる場所へ誰かが戻ってくるときは「go back」ではなく「come back」を使います。また、これから決まっている夜の予定を表すときは現在形（eat out）ではなく現在進行形（I'm eating out）や「be going to」が自然です。",
    examples: [
      "My sister came back to Japan from Seattle for a short visit.",
      "I'm meeting my friends for dinner tonight."
    ],
    tags: ["vocabulary", "tense", "daily"],
    mastered: false
  },
  {
    id: "2026-12-04-10",
    date: "2026-12-04",
    category: "Vocabulary",
    whatISaid: "Sometimes I can ride business class thanks to my sister.",
    correction: "Sometimes I can fly business class thanks to my sister.",
    japanese: "姉のおかげで、たまにビジネスクラスに乗ることができます。",
    explanation:
      "飛行機の座席クラス（エコノミーやビジネスクラス）を利用して移動するときは、「ride」ではなく動詞「fly」を使って「fly business class」「fly economy」と表現します。「ride」は主に自転車・バス・電車などに使う動詞です。",
    examples: [
      "I got a free upgrade and was able to fly business class to Canada.",
      "Most travelers fly economy on short domestic flights."
    ],
    tags: ["vocabulary", "collocation", "travel"],
    mastered: false
  },
  {
    id: "2026-12-04-09",
    date: "2026-12-04",
    category: "Grammar",
    whatISaid: "Advice is that go travel to other countries.",
    correction: "My advice would be to travel to other countries.",
    japanese: "アドバイスは、他の国へ旅行することです。",
    explanation:
      "「〜することです」と補語に動作を置くときは「that + 動詞の原形（go travel）」にはできず、to不定詞を使って「My advice is to 〜」または仮定の表現で「My advice would be to 〜」とします。また、「travel」自体が動詞なので「go travel」と「go」を付ける必要はありません。",
    examples: [
      "My advice to my younger self would be to travel abroad more.",
      "The best advice I can give you is to start studying early."
    ],
    tags: ["grammar", "infinitive", "travel"],
    mastered: false
  },
  {
    id: "2026-12-04-08",
    date: "2026-12-04",
    category: "Preposition",
    whatISaid: "I like making people happy with making things by myself.",
    correction: "I like making people happy by making things myself.",
    japanese: "自分で物を作って人を喜ばせるのが好きです。",
    explanation:
      "「〜することによって」と手段・方法を表すときは、前置詞「with + -ing」ではなく「by + -ing」を使います。「with」は「with a knife（ナイフを使って）」のように具体的な道具や材料の名詞と組み合わせます。",
    examples: [
      "I make my friends happy by baking cakes for their birthdays.",
      "She learned to crochet by watching online videos."
    ],
    tags: ["preposition", "gerund", "hobby"],
    mastered: false
  },
  {
    id: "2026-12-04-07",
    date: "2026-12-04",
    category: "Grammar",
    whatISaid: "Now it is difficult to do with someone.",
    correction: "Now it is difficult to do those things with someone.",
    japanese: "今は誰かと一緒にそういうことをするのが難しいです。",
    explanation:
      "動詞「do」は目的語を必要とする他動詞なので、「to do with someone」のように目的語を省略できません。前に話した食事やゲームなどを受けて「do those things」や「do them」のように目的語を補います。",
    examples: [
      "Living alone makes it harder to do those things with other people.",
      "I enjoy eating out, and it's even more fun to do it with friends."
    ],
    tags: ["grammar", "transitive-verb", "daily"],
    mastered: false
  },
  {
    id: "2026-12-04-06",
    date: "2026-12-04",
    category: "Grammar",
    whatISaid: "I try to listen.",
    correction: "I'll try listening to it.",
    japanese: "聴いてみますね。",
    explanation:
      "これから試してみる意思を表すときは未来の「I'll」を使い、「試しに〜してみる」は「try + 動名詞（-ing）」にします（「try to 〜」は「〜しようと努力する」の意味）。また、「listen」の後ろに対象を置くときは前置詞「to」と目的語「it」が必要です。",
    examples: [
      "Thanks for the recommendation. I'll try listening to that song tonight.",
      "I'll check it out when I have some free time."
    ],
    tags: ["grammar", "gerund", "conversation"],
    mastered: false
  },
  {
    id: "2026-12-04-05",
    date: "2026-12-04",
    category: "Vocabulary",
    whatISaid: "Until now, I like tempura too.",
    correction: "Even now, I still like tempura.",
    japanese: "今でも天ぷらが好きです。",
    explanation:
      "「until now」は「今までずっと（しかし今は違う）」というニュアンスになりやすく、「今も変わらず好き」という文脈には不自然です。「今でもまだ〜」と表すときは「still」や「even now」を使います。",
    examples: [
      "I loved tempura as a child, and I still love it today.",
      "Even now, my grandmother's tempura is my favorite dish."
    ],
    tags: ["vocabulary", "adverb", "daily"],
    mastered: false
  },
  {
    id: "2026-12-04-04",
    date: "2026-12-04",
    category: "Grammar",
    whatISaid: "In my hometown, I order a cup of coffee. We can eat breakfast for free.",
    correction: "In my hometown, if you order a cup of coffee, you can get breakfast for free.",
    japanese: "地元では、コーヒーを1杯注文すると無料で朝食がついてきます。",
    explanation:
      "「〜すると…できる」という条件を表すときは、2つの文を並べるのではなく接続詞「if」や「when」でつなぎます。また、一般的なルールや習慣を説明するときは、主語を一般の「you」にそろえると自然です。",
    examples: [
      "If you order a coffee in the morning, you get toast and a boiled egg for free.",
      "When you visit Kyoto in autumn, you can see beautiful red leaves."
    ],
    tags: ["grammar", "conjunction", "daily"],
    mastered: false
  },
  {
    id: "2026-12-04-03",
    date: "2026-12-04",
    category: "Grammar",
    whatISaid: "My hometown is famous for the cafe. So when I'm a child, I used to go to a cafe.",
    correction: "My hometown is famous for its cafes, so when I was a child, I used to go to cafes.",
    japanese: "私の地元は喫茶店で有名なので、子どものころはよく通っていました。",
    explanation:
      "「famous for the cafe」だと特定の1店舗を指してしまいます。地元の喫茶店全般やカフェ文化を言うときは複数形の「its cafes」や「its cafe culture」を使います。また、「子どものころ」は過去の話なので「when I'm a child」ではなく過去形の「when I was a child」にします。",
    examples: [
      "Nagoya is famous for its cafes and morning breakfast culture.",
      "When I was a child, I used to visit my grandmother every weekend."
    ],
    tags: ["grammar", "tense", "article"],
    mastered: false
  },
  {
    id: "2026-12-04-02",
    date: "2026-12-04",
    category: "Naturalness",
    whatISaid: "Can I wait a minute?",
    correction: "Could you wait a minute?",
    japanese: "少し待っていただけますか？",
    explanation:
      "考える時間が欲しいときに「Can I wait a minute?」と言うと「私が1分待ってもいいですか？」という意味になってしまいます。相手に待ってほしいときは主語を「you」にして「Could you wait a minute?」と言うか、「Give me a second, please.」「Let me think for a moment.」と表現します。",
    examples: [
      "Could you wait a minute? Let me think about how to explain it.",
      "Give me a second to gather my thoughts."
    ],
    tags: ["naturalness", "conversation", "polite"],
    mastered: false
  },
  {
    id: "2026-12-04-01",
    date: "2026-12-04",
    category: "Grammar",
    whatISaid: "In Japan, it is both boys and girls.",
    correction: "In Japan, it's used for both boys and girls.",
    japanese: "日本では、男の子にも女の子にも使われる名前です。",
    explanation:
      "「it is both boys and girls」だと「その名前自体が男の子と女の子である」という意味になってしまいます。「男女両方に使われる」と表すときは受動態の「be used for 〜」を使います。シンプルに「It's a unisex name.」と言っても自然です。",
    examples: [
      "In Japan, the name Rin is used for both boys and girls.",
      "Alex is a popular unisex name in English-speaking countries."
    ],
    tags: ["grammar", "passive", "conversation"],
    mastered: false
  },
  {
    id: "2026-12-02-10",
    date: "2026-12-02",
    category: "Grammar",
    whatISaid: "Because Japan is so safe, so we can stay comfortable without harm.",
    correction: "Because Japan is so safe, we can live comfortably without worrying about danger.",
    japanese: "日本はとても安全なので、危険を心配せずに快適に暮らすことができます。",
    explanation:
      "接続詞「because」と「so」は1つの文で同時に使えません。どちらか一方だけを使います。また、「快適に暮らす」は「stay comfortable」より動詞「live」と副詞「comfortably」を使って「live comfortably」と表現すると自然です。",
    examples: [
      "Because the city is very safe, you can walk around at night without worrying.",
      "Japan is very safe, so people can live comfortably."
    ],
    tags: ["grammar", "conjunction", "living"],
    mastered: false
  },
  {
    id: "2026-12-02-09",
    date: "2026-12-02",
    category: "Grammar",
    whatISaid: "Recently, I eat out rather than cooking by myself.",
    correction: "Recently, I've been eating out rather than cooking for myself.",
    japanese: "最近は自炊するよりも外食することが多いです。",
    explanation:
      "「rather than」の前後では動詞の形をそろえるのが基本です。「Recently（最近ずっと）」と合わせて現在完了進行形「I've been eating out」にすると、後ろの「cooking」とも形がそろい自然です。また、「自炊する」は「cook by myself（1人で）」より「cook for myself（自分のために）」や「cook at home」がよく使われます。",
    examples: [
      "Recently, I've been walking to the station rather than taking the bus.",
      "I prefer to eat out rather than cook for myself on busy weekdays."
    ],
    tags: ["grammar", "parallelism", "daily"],
    mastered: false
  },
  {
    id: "2026-12-02-08",
    date: "2026-12-02",
    category: "Grammar",
    whatISaid: "I usually call to my family, so I'm not lonely.",
    correction: "I usually call my family, so I don't feel lonely.",
    japanese: "普段は家族に電話するので、寂しくありません。",
    explanation:
      "「〜に電話する」という意味の「call」は他動詞なので、前置詞「to」は入れずに「call my family」と直接目的語を続けます。前置詞を使うのは「talk to my family」や「give a call to my family」のときです。",
    examples: [
      "I call my parents every Sunday evening.",
      "Feel free to call me whenever you need help."
    ],
    tags: ["grammar", "transitive-verb", "daily"],
    mastered: false
  },
  {
    id: "2026-12-02-07",
    date: "2026-12-02",
    category: "Grammar",
    whatISaid: "I go back home 3rd or 4th time a year.",
    correction: "I go back home three or four times a year.",
    japanese: "年に3〜4回は実家に帰ります。",
    explanation:
      "回数を表すときは序数（3rd / 4th：3番目・4番目）ではなく基数（three / four）と複数形の「times」を使い、「three or four times a year」と言います。なお、「1回」は「once」、「2回」は「twice」が一般的です。",
    examples: [
      "I visit my hometown three or four times a year.",
      "We go out for dinner together twice a month."
    ],
    tags: ["grammar", "frequency", "daily"],
    mastered: false
  },
  {
    id: "2026-12-02-06",
    date: "2026-12-02",
    category: "Grammar",
    whatISaid: "It takes one half, 30 minutes by a rapid train.",
    correction: "It takes an hour and a half by bullet train.",
    japanese: "新幹線で1時間半かかります。",
    explanation:
      "「1時間半」は「an hour and a half」または「one and a half hours」と言います。また、交通手段を表す「by + 乗り物」の後ろには冠詞「a」を付けず「by bullet train（新幹線で）」「by express train（急行で）」のように無冠詞で使います。",
    examples: [
      "It takes about an hour and a half from Tokyo to Nagoya by bullet train.",
      "The meeting lasted one and a half hours."
    ],
    tags: ["grammar", "article", "travel"],
    mastered: false
  },
  {
    id: "2026-12-02-05",
    date: "2026-12-02",
    category: "Naturalness",
    whatISaid: "I have to change my house next year.",
    correction: "I have to move to a new place next year.",
    japanese: "来年、新しい家に引っ越さなければなりません。",
    explanation:
      "「引っ越す」と言うときに「change my house」と直訳するのは不自然です。英語ではシンプルに「move」または「move to a new place（apartment）」と表現します。",
    examples: [
      "I'm planning to move to a bigger apartment next spring.",
      "We had to move because of my job transfer."
    ],
    tags: ["naturalness", "verb", "living"],
    mastered: false
  },
  {
    id: "2026-12-02-04",
    date: "2026-12-02",
    category: "Vocabulary",
    whatISaid: "I can live here at cheap cost.",
    correction: "I can live here at a low cost.",
    japanese: "ここでは低い費用で暮らすことができます。",
    explanation:
      "「cost（費用）」や「price（価格）」と組み合わせる形容詞は「cheap」ではなく「low（低い）」や「high（高い）」を使うのが自然です。「cheap」を使いたい場合は「Rent is cheap here.」のように品物や家賃そのものを主語にします。",
    examples: [
      "Living in a company dormitory lets me stay in Tokyo at a low cost.",
      "The rent is surprisingly cheap for this neighborhood."
    ],
    tags: ["vocabulary", "collocation", "living"],
    mastered: false
  },
  {
    id: "2026-12-02-03",
    date: "2026-12-02",
    category: "Vocabulary",
    whatISaid: "Tokyo has a lot of interesting and funny places such as museums and aquariums.",
    correction: "Tokyo has a lot of interesting and fun places, such as museums and aquariums.",
    japanese: "東京には美術館や水族館など、興味深くて楽しい場所がたくさんあります。",
    explanation:
      "「funny」は「笑える・おかしい」という意味で、「楽しい」と言いたいときは「fun」を使います。美術館やイベントなどの「楽しい場所」を表すときは「fun places」が適切です。",
    examples: [
      "There are so many fun places to visit around Tokyo.",
      "That comedy movie was really funny, and we had a fun time watching it."
    ],
    tags: ["vocabulary", "adjective", "daily"],
    mastered: false
  },
  {
    id: "2026-12-02-02",
    date: "2026-12-02",
    category: "Grammar",
    whatISaid: "Passing the university is one of the most happiest things for me.",
    correction: "Getting into university is one of the happiest moments of my life.",
    japanese: "大学に合格したことは、私にとって最も幸せな瞬間のひとつです。",
    explanation:
      "「happiest」自体が最上級なので、前に「most」を重ねて「the most happiest」にするのは誤りです（二重最上級）。また、「大学に合格する」は「pass the university」ではなく「get into university」または「pass the university entrance exam」と言います。",
    examples: [
      "Getting into my first-choice university was one of the happiest days of my life.",
      "Passing the entrance exam made all my hard work pay off."
    ],
    tags: ["grammar", "superlative", "education"],
    mastered: false
  },
  {
    id: "2026-12-02-01",
    date: "2026-12-02",
    category: "Vocabulary",
    whatISaid: "For me, happiness is enjoying my hobbies and staying with my family and friends.",
    correction: "For me, happiness is enjoying my hobbies and spending time with my family and friends.",
    japanese: "私にとっての幸せは、趣味を楽しむことや家族や友達と過ごすことです。",
    explanation:
      "「家族や友達と過ごす」と言うときは「stay with 〜」ではなく「spend time with 〜」を使うのが自然です。「stay with 〜」は「（人の家に）泊まる・同居する」といった滞在の意味合いが強くなります。",
    examples: [
      "I love spending time with my family during the holidays.",
      "Spending time with close friends always cheers me up."
    ],
    tags: ["vocabulary", "collocation", "daily"],
    mastered: false
  },
  {
    id: "2026-12-01-11",
    date: "2026-12-01",
    category: "Grammar",
    whatISaid: "Stress makes me annoying and sometimes makes me motivated.",
    correction: "Stress makes me annoyed, though sometimes it makes me motivated.",
    japanese: "ストレスは私をイライラさせますが、ときにはやる気を出させてくれることもあります。",
    explanation:
      "「-ing」形の形容詞（annoying）は「（他人を）イライラさせる」、過去分詞の「-ed」形（annoyed）は「（自分が）イライラしている」を表します。「Stress makes me annoying」だと「自分が周囲をイライラさせる人になる」という意味になってしまうため、自分の感情には「annoyed」を使います。",
    examples: [
      "Long delays on the train really make me annoyed.",
      "That loud noise outside is so annoying."
    ],
    tags: ["grammar", "participle", "emotion"],
    mastered: false
  },
  {
    id: "2026-12-01-10",
    date: "2026-12-01",
    category: "Grammar",
    whatISaid: "I think I don't talk my sleep and sleepwalk.",
    correction: "I don't think I talk in my sleep or sleepwalk.",
    japanese: "寝言を言ったり夢遊病になったりすることはないと思います。",
    explanation:
      "「〜しないと思う」と言うときは「I think I don't 〜」より否定を前に出して「I don't think I 〜」にするのが自然です。また、「寝言を言う」は前置詞「in」を入れて「talk in one's sleep」と言い、否定文で「AもBもしない」とつなぐときは「and」ではなく「or」を使います。",
    examples: [
      "I don't think I talk in my sleep, as far as I know.",
      "I don't drink coffee or energy drinks after 3 p.m."
    ],
    tags: ["grammar", "negation", "sleep"],
    mastered: false
  },
  {
    id: "2026-12-01-09",
    date: "2026-12-01",
    category: "Grammar",
    whatISaid: "What does it mean, sleepwalk?",
    correction: "What does \"sleepwalk\" mean?",
    japanese: "「sleepwalk」はどういう意味ですか？",
    explanation:
      "単語の意味を尋ねるときは「What does it mean, 〜?」ではなく、知りたい語を主語の位置に置いて「What does 〜 mean?」とします。レッスン中に知らない単語が出てきたとき、とっさに使える便利な構文です。",
    examples: [
      "Excuse me, what does \"sleepwalk\" mean?",
      "What does this phrase mean in English?"
    ],
    tags: ["grammar", "word-order", "conversation"],
    mastered: false
  },
  {
    id: "2026-12-01-08",
    date: "2026-12-01",
    category: "Grammar",
    whatISaid: "Could you say again, please?",
    correction: "Could you say that again, please?",
    japanese: "もう一度言っていただけますか？",
    explanation:
      "動詞「say」は目的語を必要とする他動詞なので、「say again」ではなく「that」を入れて「Could you say that again, please?」と言います。同じ意味の「Could you repeat that, please?」もオンライン英会話でよく使う定番表現です。",
    examples: [
      "Sorry, I didn't catch that. Could you say that again, please?",
      "Could you repeat the question, please?"
    ],
    tags: ["grammar", "conversation", "polite"],
    mastered: false
  },
  {
    id: "2026-12-01-07",
    date: "2026-12-01",
    category: "Grammar",
    whatISaid: "If I can't sleep, I'll go out and walking around my house.",
    correction: "If I can't sleep, I'll go out and walk around my neighborhood.",
    japanese: "眠れないときは、外に出て近所を歩きます。",
    explanation:
      "等位接続詞「and」でつなぐ動詞は同じ形にそろえる必要があります。「go out」が原形なので、後ろも「walking」ではなく原形の「walk」にします。また、家の周辺を散歩するニュアンスなら「around my house」より「around my neighborhood」の方が自然です。",
    examples: [
      "When I need fresh air, I go out and walk around my neighborhood.",
      "On weekends, I like to sit in a cafe and read a book."
    ],
    tags: ["grammar", "parallelism", "daily"],
    mastered: false
  },
  {
    id: "2026-12-01-06",
    date: "2026-12-01",
    category: "Naturalness",
    whatISaid: "Most of the workers have long work time, so it's overtime.",
    correction: "Most workers work long hours and often work overtime.",
    japanese: "ほとんどの労働者は長時間働いており、残業も多いです。",
    explanation:
      "「長時間労働をする」は「have long work time」ではなく「work long hours」が定番の言い回しです。「残業する」も「it's overtime」ではなく動詞を使って「work overtime」と表現します。また、特定の集団ではなく一般の労働者を指すため「Most workers」とします。",
    examples: [
      "Many people in Japan work long hours during the busy season.",
      "I had to work overtime every day this week to meet the deadline."
    ],
    tags: ["naturalness", "collocation", "work"],
    mastered: false
  },
  {
    id: "2026-12-01-05",
    date: "2026-12-01",
    category: "Preposition",
    whatISaid: "I tend to take long sleep in the weekend.",
    correction: "I tend to sleep in on the weekend.",
    japanese: "週末は遅くまで寝る傾向があります。",
    explanation:
      "「週末に」と言うときは前置詞「in」ではなく「on」（イギリス英語では「at」）を使い、「on the weekend」または「on weekends」と表現します。また、「休日にゆっくり長く寝る・朝寝坊する」は句動詞「sleep in」や「sleep longer」を使うと自然です。",
    examples: [
      "I love sleeping in on weekends when I don't have to work.",
      "We usually sleep longer on the weekend to catch up on rest."
    ],
    tags: ["preposition", "phrasal-verb", "sleep"],
    mastered: false
  },
  {
    id: "2026-12-01-04",
    date: "2026-12-01",
    category: "Vocabulary",
    whatISaid: "I drink caffeine-less drink before sleeping.",
    correction: "I drink caffeine-free drinks before bed.",
    japanese: "寝る前はカフェインレスの飲み物を飲みます。",
    explanation:
      "「カフェインレス（caffeine-less）」は和製英語で、英語では「caffeine-free」と言います。コーヒーや紅茶の場合は「decaf（デカフェ）」もよく使われます。また、「寝る前に」は「before sleeping」より「before bed」や「before going to bed」が自然です。",
    examples: [
      "I prefer caffeine-free herbal tea in the evening.",
      "Could I have a decaf latte, please?"
    ],
    tags: ["vocabulary", "wasei-eigo", "sleep"],
    mastered: false
  },
  {
    id: "2026-12-01-03",
    date: "2026-12-01",
    category: "Vocabulary",
    whatISaid: "For good sleeping, I use eye mask when I sleep.",
    correction: "To sleep well, I wear an eye mask when I go to bed.",
    japanese: "よく眠るために、寝るときはアイマスクをつけています。",
    explanation:
      "アイマスクや眼鏡など身につけるものには、動詞「use」より「wear」を使うのが自然です。「eye mask」は可算名詞なので冠詞「an」も必要です。また、「よく眠るために」は「For good sleeping」より「To sleep well」や「For a good night's sleep」と言います。",
    examples: [
      "I always wear an eye mask on long flights.",
      "Keeping the room dark helps you get a good night's sleep."
    ],
    tags: ["vocabulary", "article", "sleep"],
    mastered: false
  },
  {
    id: "2026-12-01-02",
    date: "2026-12-01",
    category: "Idioms",
    whatISaid: "(Are you a night owl or an early bird?) I'm not annoyed by birds.",
    correction: "I'm more of a night owl, not an early bird.",
    japanese: "朝型というより、どちらかというと夜型です。",
    explanation:
      "「night owl（夜のフクロウ）」は「夜型の人」、「early bird（早起きの鳥）」は「朝型の人」を指す定番イディオムです。文字通りの「鳥」ではなく、生活リズムを尋ねる表現としてよく使われます。",
    examples: [
      "I'm definitely a night owl; I usually go to bed around midnight.",
      "My sister is an early bird and wakes up at 5:30 every morning."
    ],
    tags: ["idioms", "sleep", "daily"],
    mastered: false
  },
  {
    id: "2026-12-01-01",
    date: "2026-12-01",
    category: "Naturalness",
    whatISaid: "Usually, I take seven hours to sleep.",
    correction: "Usually, I get seven hours of sleep.",
    japanese: "普段は7時間寝ています。",
    explanation:
      "「〜時間寝る（睡眠をとる）」と言うとき、「take 7 hours to sleep」とすると「寝つくのに7時間かかる」という意味になってしまいます。英語では「get 7 hours of sleep」または「sleep for 7 hours」と表現するのが自然です。",
    examples: [
      "I try to get at least seven hours of sleep every night.",
      "I slept for fourteen hours last weekend because of jet lag."
    ],
    tags: ["naturalness", "collocation", "sleep"],
    mastered: false
  },
  {
    id: "2026-11-27-10",
    date: "2026-11-27",
    category: "Vocabulary",
    whatISaid: "Choosing the environment which affects positive effects is important.",
    correction: "Choosing an environment that has a positive effect on us is important.",
    japanese: "良い影響を与えてくれる環境を選ぶことが大切です。",
    explanation:
      "「affect（影響を与える：動詞）」と「effect（影響：名詞）」を「affects positive effects」のように重ねて使うのは誤りです。「良い影響を与える」と言いたいときは「have a positive effect on 〜」または「positively affect 〜」のどちらかを使います。",
    examples: [
      "Surrounding yourself with supportive people has a positive effect on your mindset.",
      "A quiet workspace can positively affect your productivity."
    ],
    tags: ["vocabulary", "collocation", "mindset"],
    mastered: false
  },
  {
    id: "2026-11-27-09",
    date: "2026-11-27",
    category: "Vocabulary",
    whatISaid: "If my coworkers work hard, he affects I have to work hard.",
    correction: "If my coworkers work hard, it motivates me to work hard, too.",
    japanese: "同僚が一生懸命働いていると、私も頑張ろうという気持ちになります。",
    explanation:
      "「affect」は後ろに名詞（目的語）を取る動詞なので、文（I have to work hard）を直接続けることはできません。周囲の姿勢に刺激されて前向きになるニュアンスには「motivate + 人 + to 動詞」や「encourage + 人 + to 動詞」を使います。前の状況全体を受ける主語も「he」ではなく「it」にします。",
    examples: [
      "Seeing my teammates work hard motivates me to do my best.",
      "Her positive attitude encourages everyone around her to stay focused."
    ],
    tags: ["vocabulary", "verb", "mindset"],
    mastered: false
  },
  {
    id: "2026-11-27-08",
    date: "2026-11-27",
    category: "Grammar",
    whatISaid: "Mindset doesn't need it, but it makes our lives easier to stay.",
    correction: "A mindset isn't strictly necessary, but it makes our lives easier.",
    japanese: "マインドセットは必須ではありませんが、人生をより生きやすくしてくれます。",
    explanation:
      "「必要ではない」と言うときに能動態の「doesn't need it」を使うと「それがそれを必要としない」という意味になってしまいます。「isn't necessary」や「You don't necessarily need it」と表します。また、「生きやすくする」は「easier to stay」ではなく「makes our lives easier」だけで十分に伝わります。",
    examples: [
      "A detailed plan isn't strictly necessary, but it makes the trip smoother.",
      "Having a clear goal makes it easier to make daily decisions."
    ],
    tags: ["grammar", "naturalness", "mindset"],
    mastered: false
  },
  {
    id: "2026-11-27-07",
    date: "2026-11-27",
    category: "Naturalness",
    whatISaid: "My work is remote working, so in weekdays, I don't have to go out.",
    correction: "I work remotely, so on weekdays I don't have to go out.",
    japanese: "リモートワークなので、平日は外出する必要がありません。",
    explanation:
      "「仕事がリモートワークです」と言いたいとき、「My work is remote working」は不自然です。動詞を使って「I work remotely.」とするか、「My job is remote.」と言うのが自然です。また、「平日に」は「in weekdays」ではなく前置詞「on」を使って「on weekdays」と表現します。",
    examples: [
      "I work remotely full-time, so I rarely commute to the office.",
      "My job is mostly remote, except for one day a week."
    ],
    tags: ["naturalness", "preposition", "work"],
    mastered: false
  },
  {
    id: "2026-11-27-06",
    date: "2026-11-27",
    category: "Grammar",
    whatISaid: "I choose go on foot instead of by bicycle or by train.",
    correction: "I choose to go on foot instead of biking or taking the train.",
    japanese: "自転車や電車ではなく、歩いて行くようにしています。",
    explanation:
      "「choose」の後ろに動詞を続けるときは「to」不定詞（choose to go）にします。また、「instead of」は前置詞なので後ろには名詞や動名詞（-ing）を置き、「by」は直接続けません（「instead of going by bike or train」なら自然です）。",
    examples: [
      "I chose to walk to the station instead of taking the bus.",
      "She tries to take the stairs instead of using the elevator."
    ],
    tags: ["grammar", "infinitive", "daily"],
    mastered: false
  },
  {
    id: "2026-11-27-05",
    date: "2026-11-27",
    category: "Vocabulary",
    whatISaid: "I don't do exercise every day, so I want to acquire an exercising habit.",
    correction: "I don't exercise every day, so I want to build an exercise habit.",
    japanese: "今は毎日運動していないので、運動習慣を身につけたいです。",
    explanation:
      "「習慣を身につける」と言うとき、「acquire a habit」は硬く不自然な表現です。英語では「build a habit」「develop a habit」「get into the habit of 〜ing」を使うのが定番です。また、「運動習慣」は「exercise habit」、動詞も「do exercise」より「exercise」の方が自然です。",
    examples: [
      "It takes time to build a daily exercise habit.",
      "I want to get into the habit of reading before bed."
    ],
    tags: ["vocabulary", "collocation", "habits"],
    mastered: false
  },
  {
    id: "2026-11-27-04",
    date: "2026-11-27",
    category: "Grammar",
    whatISaid: "I have meetings which communicate with Indian coworkers.",
    correction: "I have meetings where I communicate with my Indian coworkers.",
    japanese: "インド人の同僚とコミュニケーションを取る会議があります。",
    explanation:
      "「meetings which communicate...」とすると「会議そのものが会話する」という意味になってしまいます。「〜する会議」のように場所や場面を表すときは関係副詞「where」（または「in which」）を使います。シンプルに「I have meetings with my Indian coworkers.」と言っても自然です。",
    examples: [
      "We have weekly meetings where we share our project progress.",
      "I have online meetings with my Indian coworkers every day."
    ],
    tags: ["grammar", "relative-clause", "business"],
    mastered: false
  },
  {
    id: "2026-11-27-03",
    date: "2026-11-27",
    category: "Grammar",
    whatISaid: "Most of text communication are written in English.",
    correction: "Most of our text communication is written in English.",
    japanese: "テキストでのやり取りのほとんどは英語で書かれています。",
    explanation:
      "「most of」の後ろには「our」や「the」などの限定詞が付いた名詞を置きます（一般論なら「of」を省いて「Most text communication」とします）。また、「communication」は不可算名詞なので、動詞は「are」ではなく単数形の「is」を使います。",
    examples: [
      "Most of our communication with the team is done in English.",
      "Most of our text messages are written in English."
    ],
    tags: ["grammar", "uncountable", "business"],
    mastered: false
  },
  {
    id: "2026-11-27-02",
    date: "2026-11-27",
    category: "Preposition",
    whatISaid: "Usually, I take the lessons at lunch break.",
    correction: "Usually, I take lessons during my lunch break.",
    japanese: "普段は昼休みにレッスンを受けています。",
    explanation:
      "「昼休みの間に」と言うときは前置詞「at」ではなく「during」（または「on」）を使い、所有格「my」を付けて「during my lunch break」と表現します。また、特定のレッスンではなく一般的な習慣を指すため、「the lessons」の「the」は不要です。",
    examples: [
      "I usually study English during my lunch break.",
      "She often goes for a quick walk on her lunch break."
    ],
    tags: ["preposition", "article", "daily"],
    mastered: false
  },
  {
    id: "2026-11-27-01",
    date: "2026-11-27",
    category: "Preposition",
    whatISaid: "I'll go to coffee with my friends.",
    correction: "I'll go for coffee with my friends.",
    japanese: "友達とコーヒーを飲みに行きます。",
    explanation:
      "「コーヒーを飲みに行く」と言うとき、「coffee」は場所ではないため「go to coffee」とは言えません。前置詞「for」を使って「go for coffee」とするか、「grab coffee」「get coffee」「go to a cafe」と表現します。",
    examples: [
      "Let's go for coffee sometime this weekend.",
      "I'm going to grab coffee with my friends on Sunday."
    ],
    tags: ["preposition", "daily", "casual"],
    mastered: false
  },
  {
    id: "2026-11-24-10",
    date: "2026-11-24",
    category: "Grammar",
    whatISaid: "I also like ocean too.",
    correction: "I like the ocean, too.",
    japanese: "海も好きです。",
    explanation:
      "「also」と「too」はどちらも「〜も」という意味なので、1つの文で同時に重ねて使いません。どちらか一方を使います。また、一般的な「海」を指すときは定冠詞「the」を付けて「the ocean」と言います。",
    examples: [
      "I like forests, and I like the ocean, too.",
      "I also enjoy visiting museums when I travel."
    ],
    tags: ["grammar", "article", "nature"],
    mastered: false
  },
  {
    id: "2026-11-24-09",
    date: "2026-11-24",
    category: "Grammar",
    whatISaid: "I will visit a famous places and hidden places.",
    correction: "I visit both famous places and hidden gems.",
    japanese: "有名な場所と穴場スポットの両方を訪れます。",
    explanation:
      "複数形の名詞（places）の前に単数の冠詞「a」は付けられません。また、観光客にあまり知られていない「穴場・隠れた名所」は「hidden gems」と言うととても自然です。",
    examples: [
      "Kyoto has many famous temples as well as hidden gems.",
      "I love discovering hidden gems in local neighborhoods."
    ],
    tags: ["grammar", "vocabulary", "travel"],
    mastered: false
  },
  {
    id: "2026-11-24-08",
    date: "2026-11-24",
    category: "Preposition",
    whatISaid: "Making a plan before going to trip is important.",
    correction: "Making a plan before going on a trip is important.",
    japanese: "旅行に出かける前に計画を立てることが大切です。",
    explanation:
      "「旅行に行く」と言うときは「go to trip」ではなく、前置詞「on」と冠詞「a」を使って「go on a trip」と表現します。",
    examples: [
      "We are planning to go on a trip to Hokkaido next winter.",
      "I always check the weather forecast before going on a trip."
    ],
    tags: ["preposition", "collocation", "travel"],
    mastered: false
  },
  {
    id: "2026-11-24-07",
    date: "2026-11-24",
    category: "Grammar",
    whatISaid: "I'm so enjoyed because the cuisine is so tasty.",
    correction: "I really enjoyed it because the food was so tasty.",
    japanese: "料理がとても美味しかったので、すごく楽しめました。",
    explanation:
      "「とても楽しんだ」と言うとき、be動詞（I'm）と「enjoy / enjoyed」は一緒に使えません（「I'm enjoyed」だと受動態になってしまいます）。シンプルに「I really enjoyed it」と表現します。",
    examples: [
      "I really enjoyed the poutine we had in Vancouver.",
      "Did you enjoy your trip to Seattle?"
    ],
    tags: ["grammar", "verb", "travel"],
    mastered: false
  },
  {
    id: "2026-11-24-06",
    date: "2026-11-24",
    category: "Grammar",
    whatISaid: "Vancouver city is more clean.",
    correction: "Vancouver is cleaner.",
    japanese: "バンクーバーの方がきれいです。",
    explanation:
      "「clean」は1音節の短い形容詞なので、比較級にするときは「more clean」ではなく語尾に「-er」を付けて「cleaner」とします。また、都市名には通常「city」を付けず「Vancouver」だけで表します。",
    examples: [
      "The streets in Vancouver are much cleaner than I expected.",
      "This route is shorter and faster."
    ],
    tags: ["grammar", "comparison", "travel"],
    mastered: false
  },
  {
    id: "2026-11-24-05",
    date: "2026-11-24",
    category: "Vocabulary",
    whatISaid: "Trip date is the most priority for me.",
    correction: "The travel dates are my top priority.",
    japanese: "旅行の日程が私にとって最優先事項です。",
    explanation:
      "「最優先事項・一番の優先」と言うときは「the most priority」ではなく「my top priority」または「the highest priority」と表現します。",
    examples: [
      "Safety is always our top priority.",
      "When planning a trip, the budget is my top priority."
    ],
    tags: ["vocabulary", "collocation", "travel"],
    mastered: false
  },
  {
    id: "2026-11-24-04",
    date: "2026-11-24",
    category: "Grammar",
    whatISaid: "I consider how much does it cost and how long do we need.",
    correction: "I consider how much it costs and how many days we need.",
    japanese: "どれくらい費用がかかるかと、何日必要かを考慮します。",
    explanation:
      "「consider」などの後ろに疑問詞節（間接疑問文）を置くときは、疑問文の語順（does it cost / do we need）ではなく平叙文の語順（it costs / we need）にします。",
    examples: [
      "I need to check how much the flight costs.",
      "Do you know how long it takes to get to Vancouver?"
    ],
    tags: ["grammar", "word-order", "travel"],
    mastered: false
  },
  {
    id: "2026-11-24-03",
    date: "2026-11-24",
    category: "Vocabulary",
    whatISaid: "I have no confidence to play this next role.",
    correction: "I don't feel confident taking on this new role.",
    japanese: "この新しい役割をこなす自信がありません。",
    explanation:
      "仕事上の「役割を引き受ける・担う」と言うときは、「play a role（演劇の役を演じる）」ではなく「take on a role」や「handle a role」を使います。また、「〜する自信がない」は「I don't feel confident 〜ing」や「I'm not confident that I can 〜」が自然です。",
    examples: [
      "I'm excited to take on a new role next month.",
      "She feels confident leading the team."
    ],
    tags: ["vocabulary", "business", "work"],
    mastered: false
  },
  {
    id: "2026-11-24-02",
    date: "2026-11-24",
    category: "Vocabulary",
    whatISaid: "I will change my position and I promote it.",
    correction: "I'm moving to a new position and getting promoted.",
    japanese: "新しいポジションに移り、昇進します。",
    explanation:
      "「昇進する」と言うときは能動態「promote it」ではなく受動態の「get promoted」または「be promoted」を使います。また、社内異動でポジションが変わる場合は「move to a new position」と表現すると自然です。",
    examples: [
      "Congratulations on getting promoted!",
      "He is moving to a new role in the engineering department next month."
    ],
    tags: ["vocabulary", "business", "work"],
    mastered: false
  },
  {
    id: "2026-11-24-01",
    date: "2026-11-24",
    category: "Grammar",
    whatISaid: "Yesterday it's holiday, so it was so relaxed at my home.",
    correction: "Yesterday was a holiday, so I just relaxed at home.",
    japanese: "昨日は祝日だったので、家でゆっくり過ごしました。",
    explanation:
      "「自分がリラックスした」と言うときは「it was so relaxed」ではなく、人（I）を主語にして「I just relaxed at home.」と表現します（「it was relaxing」なら「くつろげる時間だった」という意味になります）。昨日の話なので時制も過去形（was）にします。",
    examples: [
      "Yesterday was a national holiday, so I stayed home and relaxed.",
      "I had a very relaxing weekend at home."
    ],
    tags: ["grammar", "tense", "daily"],
    mastered: false
  },
  {
    id: "2026-11-20-10",
    date: "2026-11-20",
    category: "Preposition",
    whatISaid: "When I go to Seattle, I buy coffee beans for my souvenir.",
    correction: "When I go to Seattle, I buy coffee beans as a souvenir.",
    japanese: "シアトルに行くときは、お土産としてコーヒー豆を買います。",
    explanation:
      "「お土産として」と言うときは、前置詞「for」ではなく「as（〜として）」を使い、「as a souvenir」または「as souvenirs」と表現します。",
    examples: [
      "I bought some local snacks as souvenirs for my coworkers.",
      "She brought back a mug from Seattle as a souvenir."
    ],
    tags: ["travel", "preposition", "souvenir"],
    mastered: false
  },
  {
    id: "2026-11-20-09",
    date: "2026-11-20",
    category: "Grammar",
    whatISaid: "The leaves color turn to be orange.",
    correction: "The leaves turn orange.",
    japanese: "葉がオレンジ色に変わります。",
    explanation:
      "「（色が）〜に変わる」と言うときは「turn + 形容詞（色）」の形をそのまま使い、「to be」や「color」を間に入れる必要はありません。",
    examples: [
      "The leaves turn red and yellow in autumn.",
      "His face turned bright red."
    ],
    tags: ["nature", "verb", "color"],
    mastered: false
  },
  {
    id: "2026-11-20-08",
    date: "2026-11-20",
    category: "Naturalness",
    whatISaid: "I prefer going to sea to mountain.",
    correction: "I prefer going to the beach over the mountains.",
    japanese: "私は山よりビーチに行く方が好きです。",
    explanation:
      "ビーチと山を比べるときは「sea」より「the beach」と言うのが自然です。また、「prefer A to B」や「prefer A over B」の形を使うときは比較する名詞の冠詞（the）を落とさないようにします。",
    examples: [
      "I prefer the beach to the mountains.",
      "Do you prefer staying indoors over going out?"
    ],
    tags: ["travel", "preference", "article"],
    mastered: false
  },
  {
    id: "2026-11-20-07",
    date: "2026-11-20",
    category: "Grammar",
    whatISaid: "I like to go to Finland to see Aurora.",
    correction: "I'd like to go to Finland to see the aurora.",
    japanese: "オーロラを見るためにフィンランドに行ってみたいです。",
    explanation:
      "「〜したい」という願望を表すときは「I like to」ではなく「I'd like to（I would like to）」を使います。「I like to」は「普段〜するのが好き」という習慣の意味になります。また、オーロラは「the aurora」または「the Northern Lights」のように「the」を付けます。",
    examples: [
      "I'd like to visit Finland someday to see the Northern Lights.",
      "Where would you like to go on your next vacation?"
    ],
    tags: ["travel", "desire", "article"],
    mastered: false
  },
  {
    id: "2026-11-20-06",
    date: "2026-11-20",
    category: "Vocabulary",
    whatISaid: "I want to order a different menu depending on my feeling.",
    correction: "I like to order something different depending on my mood.",
    japanese: "気分によって違うものを注文するのが好きです。",
    explanation:
      "英語の「menu」は料理や飲み物の一覧表全体を指す言葉で、個別の注文品には使いません。1つひとつの注文品を指すときは「item」「drink」「order」、あるいは「something different（いつもと違うもの）」のように表現します。",
    examples: [
      "I don't have a go-to order at Starbucks; it depends on my mood.",
      "I usually try a new seasonal item on the menu."
    ],
    tags: ["cafe", "vocabulary", "conversation"],
    mastered: false
  },
  {
    id: "2026-11-20-05",
    date: "2026-11-20",
    category: "Preposition",
    whatISaid: "Staying at Seattle is the longest vacation.",
    correction: "Staying in Seattle was my longest vacation.",
    japanese: "シアトルでの滞在はこれまでで一番長い休暇でした。",
    explanation:
      "都市名のように広い場所を表すときは、前置詞は「at」ではなく「in」を使います。また、過去の旅行の話なので時制は過去形（was）にします。",
    examples: [
      "I stayed in Seattle for two weeks.",
      "Living in Tokyo is very convenient."
    ],
    tags: ["travel", "preposition", "tense"],
    mastered: false
  },
  {
    id: "2026-11-20-04",
    date: "2026-11-20",
    category: "Grammar",
    whatISaid: "I've been there to meet my sister.",
    correction: "I went there to visit my sister.",
    japanese: "姉妹に会うためにそこへ行きました。",
    explanation:
      "特定の過去の旅行について話すときは、現在完了の「have been」ではなく過去形の「went」を使います。また、すでに知っている家族や友人に会いにいく場合は「meet」より「visit」が自然です。",
    examples: [
      "I went to Seattle last summer to visit my sister.",
      "I'm planning to visit my friend in Osaka next month."
    ],
    tags: ["travel", "tense", "vocabulary"],
    mastered: false
  },
  {
    id: "2026-11-20-03",
    date: "2026-11-20",
    category: "Grammar",
    whatISaid: "Japan's summer has so humid.",
    correction: "Summer in Japan is very humid.",
    japanese: "日本の夏はとても蒸し暑いです。",
    explanation:
      "「humid（蒸し暑い）」は形容詞なので「has」ではなく be動詞（is）と組み合わせて使います。名詞の「humidity（湿度）」を使う場合は「It has low humidity.」のように言えます。",
    examples: [
      "It's very humid in Tokyo during July.",
      "Singapore is hot, though some places feel less humid indoors."
    ],
    tags: ["weather", "grammar", "adjective"],
    mastered: false
  },
  {
    id: "2026-11-20-02",
    date: "2026-11-20",
    category: "Grammar",
    whatISaid: "when I was an university student",
    correction: "when I was a university student",
    japanese: "私が大学生だったとき",
    explanation:
      "「university」は文字では母音の u で始まりますが、発音が子音の /j/（ユ）で始まるため、冠詞は「an」ではなく「a」を使います。",
    examples: [
      "I visited Cebu when I was a university student.",
      "She wants to study at a university in the US."
    ],
    tags: ["article", "pronunciation", "grammar"],
    mastered: false
  },
  {
    id: "2026-11-20-01",
    date: "2026-11-20",
    category: "Vocabulary",
    whatISaid: "I'm good because today is Friday, so tomorrow is holiday.",
    correction: "I'm good because today is Friday, and tomorrow is the weekend.",
    japanese: "今日は金曜日で明日は週末なので、気分が良いです。",
    explanation:
      "英語の「holiday」は祝日や長期休暇を指すことが多く、通常の土日を指す場合は「the weekend」や「a day off」を使います。",
    examples: [
      "I'm so glad tomorrow is the weekend.",
      "I have a day off tomorrow, so I'm going out with friends."
    ],
    tags: ["daily", "vocabulary", "conversation"],
    mastered: false
  },
  {
    id: "2026-11-19-10",
    date: "2026-11-19",
    category: "Grammar",
    whatISaid: "Some people order, but some people cook by ourselves.",
    correction: "Some people order it, while others cook it themselves.",
    japanese: "注文する人もいれば、自分たちで作る人もいます。",
    explanation:
      "主語が「some people / others（三人称複数＝彼ら）」なので、再帰代名詞も「ourselves（私たち自身）」ではなく「themselves（彼ら自身）」に揃える必要があります。",
    examples: [
      "Some people buy osechi online, while others make it themselves.",
      "They repaired the roof themselves."
    ],
    tags: ["grammar", "pronoun", "culture"],
    mastered: false
  },
  {
    id: "2026-11-19-09",
    date: "2026-11-19",
    category: "Naturalness",
    whatISaid: "Japan has custom, people eat soba when it is New Year's Eve.",
    correction: "Japan has a custom of eating soba on New Year's Eve.",
    japanese: "日本には大晦日にそばを食べる習慣があります。",
    explanation:
      "「〜する習慣がある」と言うときは、可算名詞「custom」に冠詞「a」を付け、「have a custom of + 動名詞」の形でつなぐと自然です。また、特定の日（大晦日）には前置詞「on」を使います。",
    examples: [
      "We have a custom of taking off our shoes before entering a house.",
      "People in Japan eat toshikoshi soba on New Year's Eve."
    ],
    tags: ["naturalness", "culture", "preposition"],
    mastered: false
  },
  {
    id: "2026-11-19-08",
    date: "2026-11-19",
    category: "Preposition",
    whatISaid: "I did a resort hotel three days.",
    correction: "I stayed at a resort hotel for three days.",
    japanese: "リゾートホテルに3日間泊まりました。",
    explanation:
      "「ホテルに泊まる」は「do a hotel」ではなく「stay at a hotel」を使います。また、「3日間」のように期間を表すときは前置詞「for」を付けて「for three days」と表現します。",
    examples: [
      "We stayed at a nice resort hotel in Cebu for three days.",
      "How long did you stay in Kyoto?"
    ],
    tags: ["preposition", "travel", "collocation"],
    mastered: false
  },
  {
    id: "2026-11-19-07",
    date: "2026-11-19",
    category: "Preposition",
    whatISaid: "I'll go back to my hometown in New Year.",
    correction: "I'll go back to my hometown for New Year's.",
    japanese: "お正月に地元へ帰省する予定です。",
    explanation:
      "「お正月に・年末年始に（帰省する）」と言うときは、前置詞「in」ではなく「for New Year's」や「over the New Year holidays」を使います。特定の日である元日を指す場合は「on New Year's Day」とします。",
    examples: [
      "I'm going back to Nagoya for New Year's.",
      "What do you usually eat on New Year's Day?"
    ],
    tags: ["preposition", "time", "culture"],
    mastered: false
  },
  {
    id: "2026-11-19-06",
    date: "2026-11-19",
    category: "Vocabulary",
    whatISaid: "Hokkaido is located in the northest of Japan.",
    correction: "Hokkaido is located in the northernmost part of Japan.",
    japanese: "北海道は日本の最北部に位置しています。",
    explanation:
      "「north」に「-est」を付けた「northest」という語は存在しません。「日本の最北端にある」と言うときは「in the northernmost part of Japan」や、シンプルに「in northern Japan」と表現します。",
    examples: [
      "Hokkaido is the northernmost prefecture in Japan.",
      "Okinawa is located in the southernmost part of Japan."
    ],
    tags: ["vocabulary", "geography", "travel"],
    mastered: false
  },
  {
    id: "2026-11-19-05",
    date: "2026-11-19",
    category: "Grammar",
    whatISaid: "I'm not heard of the name before.",
    correction: "I haven't heard of that name before.",
    japanese: "その名前はこれまで聞いたことがありません。",
    explanation:
      "「今まで聞いたことがない」という現在完了形の否定では、be動詞（I'm）ではなく助動詞「have（I haven't / I've never）」を使います。",
    examples: [
      "I haven't heard of that wine brand before.",
      "Have you ever heard of Koshu wine?"
    ],
    tags: ["grammar", "tense", "conversation"],
    mastered: false
  },
  {
    id: "2026-11-19-04",
    date: "2026-11-19",
    category: "Grammar",
    whatISaid: "I bought grape juice for my brother because he's not adult.",
    correction: "I bought grape juice for my brother because he's not an adult.",
    japanese: "弟はまだ大人ではないので、ぶどうジュースを買いました。",
    explanation:
      "「adult（大人）」は可算名詞なので、単数で使うときは冠詞「an」が必要です（「not an adult」）。なお、「未成年だ」と言うときは「he's underage」や「he's still a minor」とも言えます。",
    examples: [
      "In Japan, you can drink alcohol once you become an adult at 20.",
      "He's still underage, so he ordered a non-alcoholic drink."
    ],
    tags: ["grammar", "article", "family"],
    mastered: false
  },
  {
    id: "2026-11-19-03",
    date: "2026-11-19",
    category: "Vocabulary",
    whatISaid: "I prefer to non-sparkly wine to sparkly wine.",
    correction: "I prefer non-sparkling wine to sparkling wine.",
    japanese: "スパークリングワインより発泡していないワインの方が好きです。",
    explanation:
      "発泡性のワインは「sparkly」ではなく「sparkling wine」、発泡していないワインは「non-sparkling wine」または「still wine」と言います。また、「prefer」は他動詞なので後ろの「to」は不要で「prefer A to B」の形をとります。",
    examples: [
      "Do you prefer sparkling water or still water?",
      "I prefer sweet white wine to dry red wine."
    ],
    tags: ["vocabulary", "food", "grammar"],
    mastered: false
  },
  {
    id: "2026-11-19-02",
    date: "2026-11-19",
    category: "Grammar",
    whatISaid: "Some of them are not, but the most wine is sweet.",
    correction: "Some of them aren't, but most of the wines are sweet.",
    japanese: "そうでないものもありますが、ほとんどのワインは甘いです。",
    explanation:
      "「ほとんどの〜」を表す「most」には定冠詞「the」を付けません（「the most」は「最も〜」という最上級の意味になります）。特定の複数種類のワインを指すときは「most of the wines are sweet」と表現します。",
    examples: [
      "Most of the wines produced in Yamanashi are easy to drink.",
      "Most people enjoy sweet drinks."
    ],
    tags: ["grammar", "quantifier", "food"],
    mastered: false
  },
  {
    id: "2026-11-19-01",
    date: "2026-11-19",
    category: "Grammar",
    whatISaid: "Yes, I've ate sandwiches.",
    correction: "Yes, I've eaten a sandwich.",
    japanese: "はい、サンドイッチを食べました。",
    explanation:
      "現在完了形（have + 過去分詞）では、動詞「eat」の過去形「ate」ではなく過去分詞形「eaten」を使います。また、1つのサンドイッチなら単数形「a sandwich」にします。",
    examples: [
      "Have you eaten lunch yet? — Yes, I've already eaten.",
      "I ate a sandwich for lunch before the lesson."
    ],
    tags: ["grammar", "tense", "daily"],
    mastered: false
  },
  {
    id: "2026-11-17-10",
    date: "2026-11-17",
    category: "Naturalness",
    whatISaid: "Some Chinese food is not a good taste for me.",
    correction: "Some Chinese dishes aren't really to my taste.",
    japanese: "中華料理の中にはあまり私の口に合わないものもあります。",
    explanation:
      "「口に合わない・味が好みではない」と言うときは「not a good taste for me」ではなく、「be not to my taste」や「doesn't suit my taste」と表現すると自然です。",
    examples: [
      "The soup was a bit too spicy and wasn't really to my taste.",
      "Turkish cuisine really suits my taste."
    ],
    tags: ["naturalness", "food", "travel"],
    mastered: false
  },
  {
    id: "2026-11-17-09",
    date: "2026-11-17",
    category: "Vocabulary",
    whatISaid: "It's difficult to see street cats in Japan.",
    correction: "It's rare to see stray cats in Japan.",
    japanese: "日本では野良猫を見かけることはめったにありません。",
    explanation:
      "飼い主のいない「野良猫・野良犬」は英語で「street cats」より「stray cats（stray dogs）」と言うのが一般的です。また、「めったに見かけない」には「rare」もよく使われます。",
    examples: [
      "You can see many stray cats on the streets of Istanbul.",
      "We adopted a stray cat that we found near our house."
    ],
    tags: ["vocabulary", "pets", "travel"],
    mastered: false
  },
  {
    id: "2026-11-17-08",
    date: "2026-11-17",
    category: "Grammar",
    whatISaid: "I think Turkey is the most I like.",
    correction: "I think I like Turkey the most.",
    japanese: "トルコが一番好きだと思います。",
    explanation:
      "「〜が一番好きです」と言うとき、「A is the most I like」の語順にはできません。「I like Turkey the most.」または「Turkey is my favorite.」と表現します。",
    examples: [
      "Out of all the countries I've visited, I like Turkey the most.",
      "Which city did you like the most on your trip?"
    ],
    tags: ["grammar", "word-order", "preference"],
    mastered: false
  },
  {
    id: "2026-11-17-07",
    date: "2026-11-17",
    category: "Preposition",
    whatISaid: "I've been in Malaysia, the Philippines, and Singapore.",
    correction: "I've been to Malaysia, the Philippines, and Singapore.",
    japanese: "マレーシア、フィリピン、シンガポールに行ったことがあります。",
    explanation:
      "「（場所に）行ったことがある」という経験を伝えるときは、「have been in（ずっと滞在している）」ではなく「have been to（行ったことがある）」を使います。",
    examples: [
      "Have you ever been to Spain?",
      "I've been to the US twice to visit my sister."
    ],
    tags: ["preposition", "travel", "grammar"],
    mastered: false
  },
  {
    id: "2026-11-17-06",
    date: "2026-11-17",
    category: "Vocabulary",
    whatISaid: "I want to go to Hokkaido Prefecture to enjoy skiing.",
    correction: "I want to go to Hokkaido to enjoy skiing.",
    japanese: "スキーを楽しむために北海道に行きたいです。",
    explanation:
      "「北海道」は「都・道・府・県」のうち「道」にあたるため、英語では「Hokkaido Prefecture」とは言わず、単に「Hokkaido」だけで表します（東京も日常会話では「Tokyo」のみを使います）。",
    examples: [
      "I've never been to Hokkaido, so I'd love to visit in winter.",
      "Hokkaido is famous for its fresh seafood and ski resorts."
    ],
    tags: ["vocabulary", "geography", "travel"],
    mastered: false
  },
  {
    id: "2026-11-17-05",
    date: "2026-11-17",
    category: "Vocabulary",
    whatISaid: "I went to making soba workshop.",
    correction: "I went to a soba-making workshop.",
    japanese: "そば打ち体験に行きました。",
    explanation:
      "「そば打ち体験・ワークショップ」のように「〜作り体験」を表すときは、「making soba workshop」ではなく「a soba-making workshop」のようにハイフンでつないだ複合形容詞の形にし、冠詞「a」を付けます。",
    examples: [
      "We joined a pottery-making workshop during our trip.",
      "The soba-making workshop in Tochigi was really fun."
    ],
    tags: ["vocabulary", "travel", "hobby"],
    mastered: false
  },
  {
    id: "2026-11-17-04",
    date: "2026-11-17",
    category: "Vocabulary",
    whatISaid: "Tochigi is located above Tokyo.",
    correction: "Tochigi is located north of Tokyo.",
    japanese: "栃木は東京の北に位置しています。",
    explanation:
      "地図上の位置関係で「〜の北にある」と言うときは、「above（真上・上空）」ではなく「north of Tokyo」や「in the northern part of 〜」を使います。",
    examples: [
      "Tochigi Prefecture is located just north of Tokyo.",
      "Nagoya is located west of Tokyo."
    ],
    tags: ["vocabulary", "geography", "preposition"],
    mastered: false
  },
  {
    id: "2026-11-17-03",
    date: "2026-11-17",
    category: "Grammar",
    whatISaid: "I like Japanese histories.",
    correction: "I like Japanese history.",
    japanese: "私は日本の歴史が好きです。",
    explanation:
      "「歴史」という意味の「history」は通常不可算名詞として扱うため、複数形の「histories」にはせず「Japanese history」とします。",
    examples: [
      "I'm interested in Japanese history and traditional culture.",
      "Kyoto is full of sites rich in history."
    ],
    tags: ["grammar", "uncountable", "travel"],
    mastered: false
  },
  {
    id: "2026-11-17-02",
    date: "2026-11-17",
    category: "Naturalness",
    whatISaid: "I like the wine most of alcohol.",
    correction: "Wine is my favorite alcoholic drink.",
    japanese: "お酒の中でワインが一番好きです。",
    explanation:
      "ワイン全般（特定のワインではない）を指すときは「the」は不要です。また、「お酒の中で一番好き」と言うときは「most of alcohol」ではなく「Wine is my favorite alcoholic drink.」や「Out of all alcoholic drinks, I like wine the most.」と表現します。",
    examples: [
      "Red wine is my favorite alcoholic drink.",
      "I visited a winery in Yamanashi and tasted several local wines."
    ],
    tags: ["naturalness", "food", "preference"],
    mastered: false
  },
  {
    id: "2026-11-17-01",
    date: "2026-11-17",
    category: "Grammar",
    whatISaid: "This year, I've been traveling three times.",
    correction: "I've traveled three times this year.",
    japanese: "今年これまでに3回旅行しました。",
    explanation:
      "「今年これまでに3回旅行した」のように回数や経験を伝えるときは、現在完了進行形（have been traveling）ではなく現在完了形（have traveled）を使います。",
    examples: [
      "I've traveled domestically three times this year.",
      "How many times have you visited Kyoto?"
    ],
    tags: ["grammar", "tense", "travel"],
    mastered: false
  },
  {
    id: "2026-11-14-10",
    date: "2026-11-14",
    category: "Grammar",
    whatISaid: "I usually go, the store is about to close.",
    correction: "I usually go right before the store closes.",
    japanese: "お店が閉まる直前によく行きます。",
    explanation:
      "2つの節をつなげて「お店が閉まる直前に行く」と言うときは、接続詞の「before」や「when」を入れて「right before the store closes」または「when the store is about to close」と表現します。",
    examples: [
      "I often go to the supermarket right before it closes to buy discounted bento.",
      "We arrived at the restaurant just before it closed."
    ],
    tags: ["grammar", "conjunction", "shopping"],
    mastered: false
  },
  {
    id: "2026-11-14-09",
    date: "2026-11-14",
    category: "Naturalness",
    whatISaid: "It's difficult to manage fresh foods in my fridge.",
    correction: "It's difficult to use up fresh ingredients in my fridge before they spoil.",
    japanese: "冷蔵庫の生鮮食材が傷む前に使い切るのは難しいです。",
    explanation:
      "「食材が傷まないうちに使い切る・やりくりする」と言うときは、「manage fresh foods」よりも「use up fresh ingredients before they spoil（または go bad）」と表現すると具体的で自然です。また、食材全般を指すとき「food」は不可算名詞です。",
    examples: [
      "Living alone makes it hard to use up vegetables before they go bad.",
      "I try to keep only what I can finish in my fridge."
    ],
    tags: ["naturalness", "cooking", "daily"],
    mastered: false
  },
  {
    id: "2026-11-14-08",
    date: "2026-11-14",
    category: "Grammar",
    whatISaid: "At the supermarket, the least amount of onions are three, which is excessive for one people.",
    correction: "At the supermarket, the smallest pack has three onions, which is too much for one person.",
    japanese: "スーパーでは最小パックでも玉ねぎが3個入りで、1人には多すぎます。",
    explanation:
      "「1人」は「one people」ではなく単数形の「one person」を使います（people は複数形）。また、「最小パック」は「the smallest pack」と言い、主語が単数なので動詞も「has（is）」にします。",
    examples: [
      "A pack of three onions is too much for one person.",
      "I wish supermarkets sold smaller portions for single people."
    ],
    tags: ["grammar", "singular", "shopping"],
    mastered: false
  },
  {
    id: "2026-11-14-07",
    date: "2026-11-14",
    category: "Naturalness",
    whatISaid: "It's difficult to cook for only me.",
    correction: "It's difficult to cook just for myself.",
    japanese: "自分1人のためだけに料理するのは大変です。",
    explanation:
      "「自分一人のために」と言うときは、「for only me」ではなく再帰代名詞を使って「just for myself」や「for myself alone」と表現するのが自然です。",
    examples: [
      "It takes too much effort to cook a full meal just for myself.",
      "I enjoy baking, even when I'm making it just for myself."
    ],
    tags: ["naturalness", "cooking", "pronoun"],
    mastered: false
  },
  {
    id: "2026-11-14-06",
    date: "2026-11-14",
    category: "Grammar",
    whatISaid: "I usually go out for eating out or buying food at the supermarket.",
    correction: "I usually go out to eat or buy groceries at the supermarket.",
    japanese: "普段は外食をするか、スーパーで食料品を買うために出かけます。",
    explanation:
      "「〜しに出かける」と目的を表すときは「for + 動名詞」よりも不定詞「to + 動詞の原形（go out to eat）」を使うのが自然です。また、「go out」と「eating out」で「out」が重複するため「go out to eat」ですっきり表せます。",
    examples: [
      "I went out to grab dinner with my coworkers.",
      "On weekends, I go out to buy groceries for the week."
    ],
    tags: ["grammar", "infinitive", "daily"],
    mastered: false
  },
  {
    id: "2026-11-14-05",
    date: "2026-11-14",
    category: "Vocabulary",
    whatISaid: "I walk or use bicycle instead of train and cars.",
    correction: "I walk or ride a bicycle instead of taking the train or driving.",
    japanese: "電車に乗ったり車に乗ったりする代わりに、歩いたり自転車に乗ったりします。",
    explanation:
      "「自転車に乗る」は「use bicycle」より「ride a bicycle（または ride a bike）」を使います。同様に「電車に乗る」は「take the train」、「車に乗る・運転する」は「drive（または ride in a car）」と表現します。",
    examples: [
      "I try to ride my bicycle to the station instead of taking the bus.",
      "We took the train instead of driving because of the traffic."
    ],
    tags: ["vocabulary", "collocation", "daily"],
    mastered: false
  },
  {
    id: "2026-11-14-04",
    date: "2026-11-14",
    category: "Grammar",
    whatISaid: "I try to do it as possible I can.",
    correction: "I try to do it as much as possible.",
    japanese: "できるだけそうするようにしています。",
    explanation:
      "「できるだけ〜」と言うときは、「as ... as possible」または「as ... as I can」のどちらか一方を使います。「possible」と「I can」を混ぜて「as possible I can」にしないように注意しましょう。",
    examples: [
      "I try to walk as much as possible during my commute.",
      "Please send me the report as soon as you can."
    ],
    tags: ["grammar", "comparison", "conversation"],
    mastered: false
  },
  {
    id: "2026-11-14-03",
    date: "2026-11-14",
    category: "Grammar",
    whatISaid: "I don't have less time to do exercise.",
    correction: "I don't have much time to exercise.",
    japanese: "運動する時間があまりありません。",
    explanation:
      "比較対象がない状態で否定文に「less」を使うと意味が不自然になります。「あまり時間がない」と言うときは「don't have much time」または「have little time」を使います。また、「運動する」は「do exercise」より動詞の「exercise」が自然です。",
    examples: [
      "I don't have much time to exercise on weekdays.",
      "Even if you have little time, stretching for five minutes helps."
    ],
    tags: ["grammar", "quantifier", "health"],
    mastered: false
  },
  {
    id: "2026-11-14-02",
    date: "2026-11-14",
    category: "Grammar",
    whatISaid: "Keeping our body looks good.",
    correction: "Keeping our bodies fit and healthy.",
    japanese: "体を健康で引き締まった状態に保つこと。",
    explanation:
      "「keep + 目的語 + 形容詞」で「〜を…の状態に保つ」を表すため、後ろに動詞の「looks」は置けません。「fit（健康で引き締まった）」「healthy」「in good shape」などの形容詞・句を直接続けます。",
    examples: [
      "Regular exercise helps keep our bodies fit and healthy.",
      "I try to eat well to keep my body in good shape."
    ],
    tags: ["grammar", "health", "verb"],
    mastered: false
  },
  {
    id: "2026-11-14-01",
    date: "2026-11-14",
    category: "Vocabulary",
    whatISaid: "What does being healthy mean to you? — Health means living without disease.",
    correction: "Health means living free from illness and disease.",
    japanese: "健康とは病気や不調のない状態で生きることです。",
    explanation:
      "「病気（illness / disease）なしで生きること」と表現するときは、「without disease」でも通じますが、「free from illness」「without any serious health issues」のように言うとより自然でこなれた表現になります。",
    examples: [
      "Being healthy means living free from illness and stress.",
      "A balanced diet helps you stay free from disease."
    ],
    tags: ["vocabulary", "health", "conversation"],
    mastered: false
  },
  {
    id: "2026-11-13-10",
    date: "2026-11-13",
    category: "Vocabulary",
    whatISaid: "I bring my single lens camera.",
    correction: "I brought my DSLR camera.",
    japanese: "一眼レフカメラを持っていきました。",
    explanation:
      "「一眼レフカメラ」は英語では「a single-lens reflex camera」または略して「SLR」「DSLR（デジタル一眼レフ）」と言います。また、過去の旅行の話なので「bring」ではなく過去形「brought」を使います。",
    examples: [
      "I always bring my DSLR camera when I visit an aquarium.",
      "She loves taking landscape photos with her mirrorless camera."
    ],
    tags: ["vocabulary", "hobby", "photography"],
    mastered: false
  },
  {
    id: "2026-11-13-09",
    date: "2026-11-13",
    category: "Vocabulary",
    whatISaid: "My hometown is Nagoya, but I migrated to Tokyo to work.",
    correction: "My hometown is Nagoya, but I moved to Tokyo for work.",
    japanese: "地元は名古屋ですが、仕事のために東京へ引っ越しました。",
    explanation:
      "「migrate」は主に国境を越えて移住したり、鳥や動物が季節移動したりするときに使う硬い語です。国内で就職などのために引っ越すときは、シンプルに「moved to Tokyo for work」と表現するのが自然です。",
    examples: [
      "I moved to Tokyo after graduating from university.",
      "Many young people move to big cities for work."
    ],
    tags: ["vocabulary", "daily", "work"],
    mastered: false
  },
  {
    id: "2026-11-13-08",
    date: "2026-11-13",
    category: "Preposition",
    whatISaid: "I usually go Seattle alone because it's difficult to adjust our schedule.",
    correction: "I usually go to Seattle alone because it's hard to coordinate our schedules.",
    japanese: "スケジュールを合わせるのが難しいので、普段は1人でシアトルに行きます。",
    explanation:
      "「go」の後ろに都市名などの目的地を置くときは前置詞「to」が必要です（「go to Seattle」）。また、「お互いの予定を合わせる」と言うときは「adjust」よりも「coordinate our schedules」がよく使われます。",
    examples: [
      "I go to Seattle every year to visit my sister.",
      "It's hard to coordinate everyone's schedules for a family trip."
    ],
    tags: ["preposition", "travel", "family"],
    mastered: false
  },
  {
    id: "2026-11-13-07",
    date: "2026-11-13",
    category: "Preposition",
    whatISaid: "She was married with Americans, so after graduate, she married to Seattle.",
    correction: "She married an American, so after graduating, she moved to Seattle.",
    japanese: "姉はアメリカ人と結婚したので、卒業後にシアトルへ引っ越しました。",
    explanation:
      "「（人）と結婚する」と言うときは他動詞の「marry + 人」を使うか、「get married to + 人」のように前置詞「to」を使います（「with」は使いません）。また、「結婚してシアトルに移った」は「moved to Seattle」と表現します。",
    examples: [
      "My sister got married to an American and moved to Seattle.",
      "They married five years ago."
    ],
    tags: ["preposition", "family", "grammar"],
    mastered: false
  },
  {
    id: "2026-11-13-06",
    date: "2026-11-13",
    category: "Grammar",
    whatISaid: "One of my sister lives in Seattle now.",
    correction: "One of my sisters lives in Seattle now.",
    japanese: "姉妹の1人が今シアトルに住んでいます。",
    explanation:
      "「〜のうちの1人」を表すときは「one of + 複数名詞」になるため、「sister」ではなく複数形の「sisters」にします。",
    examples: [
      "One of my sisters works at Seattle's airport.",
      "One of my friends recommended this book to me."
    ],
    tags: ["grammar", "plural", "family"],
    mastered: false
  },
  {
    id: "2026-11-13-05",
    date: "2026-11-13",
    category: "Preposition",
    whatISaid: "My house doesn't have space to animals.",
    correction: "My house doesn't have enough space for pets.",
    japanese: "私の家にはペットを飼う十分なスペースがありません。",
    explanation:
      "「〜のためのスペース・余裕」と言うときは「space to + 名詞」ではなく「space for + 名詞」（または「room for + 名詞」）と前置詞「for」を使います。",
    examples: [
      "Our apartment doesn't have enough space for a large dog.",
      "Is there any space for one more suitcase in the trunk?"
    ],
    tags: ["preposition", "daily", "pets"],
    mastered: false
  },
  {
    id: "2026-11-13-04",
    date: "2026-11-13",
    category: "Grammar",
    whatISaid: "Now I live in company's dormitory, and there is prohibit to have pets.",
    correction: "Now I live in a company dormitory, and pets are prohibited.",
    japanese: "今は社員寮に住んでいて、ペットは禁止されています。",
    explanation:
      "「prohibit」は動詞なので「there is prohibit」という形にはできません。「ペットの飼育が禁止されている」と言うときは「pets are prohibited」または「we are not allowed to have pets」と表現します。また、「社員寮」は「a company dormitory」とします。",
    examples: [
      "Pets are strictly prohibited in this apartment building.",
      "We are not allowed to keep pets in our company dormitory."
    ],
    tags: ["grammar", "daily", "pets"],
    mastered: false
  },
  {
    id: "2026-11-13-03",
    date: "2026-11-13",
    category: "Vocabulary",
    whatISaid: "The test max score is 1000 and if we take the over 700...",
    correction: "The maximum score is 1,000, and you pass if you score over 700.",
    japanese: "満点は1,000点で、700点以上取ると合格です。",
    explanation:
      "試験の「満点」は「the maximum score」または「a perfect score」と言います。また、「〜点以上を取る」は「take over 700」ではなく「score over 700」や「get over 700」を使います。",
    examples: [
      "The maximum score on this exam is 1,000 points.",
      "You need to score at least 700 to pass the test."
    ],
    tags: ["vocabulary", "exam", "study"],
    mastered: false
  },
  {
    id: "2026-11-13-02",
    date: "2026-11-13",
    category: "Vocabulary",
    whatISaid: "I feel nervous because I had the exam two times, but I failed.",
    correction: "I feel nervous because I've taken the exam twice and failed both times.",
    japanese: "すでに2回受けて2回とも落ちているので緊張しています。",
    explanation:
      "「試験を受ける」は「have an exam」より「take an exam」を使うのが自然です。また、「2回」を表すときは「two times」よりも「twice」がよく使われます。",
    examples: [
      "I've taken this certification exam twice already.",
      "She passed the driving test on her first try, whereas I took it twice."
    ],
    tags: ["vocabulary", "collocation", "exam"],
    mastered: false
  },
  {
    id: "2026-11-13-01",
    date: "2026-11-13",
    category: "Preposition",
    whatISaid: "In this weekend, I have a qualification exam.",
    correction: "This weekend, I have a certification exam.",
    japanese: "今週末、資格試験があります。",
    explanation:
      "「this」「next」「last」「every」などが名詞の前に付くときは、前置詞の「in」や「on」は不要になります（「This weekend」「Next Monday」「Last week」）。",
    examples: [
      "This weekend, I'm going to study at a cafe.",
      "I have an important meeting next Monday."
    ],
    tags: ["preposition", "time", "exam"],
    mastered: false
  },
  {
    id: "2026-11-11-10",
    date: "2026-11-11",
    category: "Grammar",
    whatISaid: "Frozen food are so delicious, so I don't cook recently.",
    correction: "Frozen food is so delicious, so I haven't cooked much recently.",
    japanese: "冷凍食品がとても美味しいので、最近はあまり自炊していません。",
    explanation:
      "「frozen food（冷凍食品）」は総称として不可算名詞で扱うため、be動詞は「is」を使います。また、「最近ずっと自炊していない」という過去から現在までの継続を表すときは、現在完了形（haven't cooked much recently）にします。",
    examples: [
      "Japanese frozen food is really high quality these days.",
      "I've been so busy that I haven't cooked at home recently."
    ],
    tags: ["grammar", "tense", "food"],
    mastered: false
  },
  {
    id: "2026-11-11-09",
    date: "2026-11-11",
    category: "Naturalness",
    whatISaid: "Using computers too much makes our health bad.",
    correction: "Using computers too much is bad for our health.",
    japanese: "パソコンを使いすぎると健康に悪いです。",
    explanation:
      "「健康に悪い」と言うときは「make our health bad」よりも「be bad for our health」や「harm our health」を使う方が英語として自然です。",
    examples: [
      "Sitting at a desk all day is bad for your health.",
      "Lack of sleep can seriously harm your health."
    ],
    tags: ["naturalness", "health", "technology"],
    mastered: false
  },
  {
    id: "2026-11-11-08",
    date: "2026-11-11",
    category: "Preposition",
    whatISaid: "Some people are absorbed with computers.",
    correction: "Some people get too absorbed in computers.",
    japanese: "パソコンにのめり込みすぎてしまう人もいます。",
    explanation:
      "「〜に夢中になる・没頭する」と言うときは、「be absorbed with」ではなく「be absorbed in」または「get absorbed in」のように前置詞「in」を使います。",
    examples: [
      "He was so absorbed in his video game that he didn't hear me.",
      "It's easy to get absorbed in social media for hours."
    ],
    tags: ["preposition", "collocation", "technology"],
    mastered: false
  },
  {
    id: "2026-11-11-07",
    date: "2026-11-11",
    category: "Grammar",
    whatISaid: "It is easy to take care of pet robot than real pet like dogs and cats.",
    correction: "It is easier to take care of pet robots than real pets like dogs and cats.",
    japanese: "犬や猫のような本物のペットより、ペットロボットの方が世話をしやすいです。",
    explanation:
      "「than（〜より）」を使って比較するときは、形容詞を比較級「easier」にする必要があります。また、一般的なペットやロボット全般を指すときは可算名詞を複数形（pet robots / real pets）にします。",
    examples: [
      "It is easier to study online than to commute to a school.",
      "Living with pet robots is becoming more common in Japan."
    ],
    tags: ["grammar", "comparison", "technology"],
    mastered: false
  },
  {
    id: "2026-11-11-06",
    date: "2026-11-11",
    category: "Grammar",
    whatISaid: "We have to call other people without, unless I remember the cell phone number.",
    correction: "We can call people even if we don't remember their phone numbers.",
    japanese: "電話番号を覚えていなくても電話をかけることができます。",
    explanation:
      "「電話番号を覚えていなくても電話できる」と言うときは、「have to（〜しなければならない）」ではなく「can（〜できる）」を使い、「even if we don't remember 〜（たとえ覚えていなくても）」とつなげると意味が明確になります。",
    examples: [
      "Thanks to smartphones, we can call anyone even if we don't memorize their number.",
      "You can use this app even if you don't have an account."
    ],
    tags: ["grammar", "conjunction", "technology"],
    mastered: false
  },
  {
    id: "2026-11-11-05",
    date: "2026-11-11",
    category: "Grammar",
    whatISaid: "I remember my cell phone number when I was a child.",
    correction: "I used to remember my phone number when I was a child.",
    japanese: "子どもの頃は自分の電話番号を覚えていました。",
    explanation:
      "「子どもの頃は覚えていた（今は覚えていない）」という過去の状態や習慣を表すときは、現在形（remember）ではなく「used to remember」または過去形「remembered」を使います。",
    examples: [
      "I used to remember all my friends' phone numbers.",
      "When I was young, I remembered every line of my favorite anime."
    ],
    tags: ["grammar", "tense", "conversation"],
    mastered: false
  },
  {
    id: "2026-11-11-04",
    date: "2026-11-11",
    category: "Vocabulary",
    whatISaid: "In Japan, most Japanese cannot write a difficult language.",
    correction: "In Japan, many people can no longer write complex kanji by hand.",
    japanese: "日本では、複雑な漢字を手書きできなくなっている人が多いです。",
    explanation:
      "「難しい漢字（文字）」を指すときは、「a difficult language（難しい言語）」ではなく「complex kanji」や「difficult characters」と言います。また、「手書きで」は「by hand」を添えると明確です。",
    examples: [
      "Since I type everything on a PC, I forget how to write complex kanji by hand.",
      "Chinese and Japanese share many similar characters."
    ],
    tags: ["vocabulary", "culture", "daily"],
    mastered: false
  },
  {
    id: "2026-11-11-03",
    date: "2026-11-11",
    category: "Preposition",
    whatISaid: "We can connect other people every time.",
    correction: "We can connect with other people anytime.",
    japanese: "いつでも他の人とつながることができます。",
    explanation:
      "「人とつながる・連絡を取り合う」という意味で「connect」を使うときは、自動詞として前置詞「with」を付け「connect with other people」とします（「connect A」はケーブルや機器をつなぐときに使います）。",
    examples: [
      "Social media allows us to connect with people around the world.",
      "I use LinkedIn to connect with other engineers."
    ],
    tags: ["preposition", "technology", "conversation"],
    mastered: false
  },
  {
    id: "2026-11-11-02",
    date: "2026-11-11",
    category: "Grammar",
    whatISaid: "AI makes our working efficiency.",
    correction: "AI makes our work more efficient.",
    japanese: "AIは私たちの仕事をより効率的にしてくれます。",
    explanation:
      "「make + 目的語 + 形容詞」で「〜を…の状態にする」を表すときは、名詞の「efficiency」ではなく形容詞の「efficient」を使い「makes our work more efficient」とします。名詞「efficiency」を使う場合は「AI improves our work efficiency.」と表現します。",
    examples: [
      "New tools have made our development process much more efficient.",
      "Automation can significantly improve work efficiency."
    ],
    tags: ["grammar", "ai", "work"],
    mastered: false
  },
  {
    id: "2026-11-11-01",
    date: "2026-11-11",
    category: "Grammar",
    whatISaid: "Today I'm working day.",
    correction: "Today is a workday.",
    japanese: "今日は仕事の日です。",
    explanation:
      "「今日は仕事の日（出勤日）です」と言うとき、「I（私）」を主語にして「I'm working day」とは言えません。「Today is a workday.」または「I'm working today.」「I have work today.」と表現します。",
    examples: [
      "Today is a workday, so I don't have any plans after work.",
      "Are you working today, or is it your day off?"
    ],
    tags: ["grammar", "work", "daily"],
    mastered: false
  },
  {
    id: "2026-11-03-10",
    date: "2026-11-03",
    category: "Vocabulary",
    whatISaid: "Everyone has smartphones, so we can communicate with every time, everywhere.",
    correction: "Everyone has a smartphone, so we can communicate with each other anytime, anywhere.",
    japanese: "誰もがスマートフォンを持っているので、いつでもどこでも連絡を取り合えます。",
    explanation:
      "「いつでも、どこでも」と言うときは「every time, everywhere」ではなく「anytime, anywhere」を使います。また、「communicate with」の後ろには「each other（お互い）」のように連絡をとる相手が必要です。",
    examples: [
      "With messaging apps, we can stay in touch anytime, anywhere.",
      "Team members can communicate with each other easily online."
    ],
    tags: ["vocabulary", "technology", "conversation"],
    mastered: false
  },
  {
    id: "2026-11-03-09",
    date: "2026-11-03",
    category: "Vocabulary",
    whatISaid: "Before smartphones, we had to make a point with my friends.",
    correction: "Before smartphones, we had to make plans in advance with friends.",
    japanese: "スマートフォンの普及前は、友達と事前に予定を立てる必要がありました。",
    explanation:
      "「友達と会う約束をする・予定を立てる」と言うときは、「make a point（要点を述べる／わざわざ〜する）」ではなく「make plans」を使います。なお、「make an appointment」は主に病院やビジネスなどの予約に使います。",
    examples: [
      "Let's make plans to grab dinner next week.",
      "I need to make a dental appointment for Friday."
    ],
    tags: ["vocabulary", "daily", "conversation"],
    mastered: false
  },
  {
    id: "2026-11-03-08",
    date: "2026-11-03",
    category: "Preposition",
    whatISaid: "There is no chance to communicate with English.",
    correction: "There is no chance to communicate in English.",
    japanese: "英語でコミュニケーションをとる機会がありません。",
    explanation:
      "「（言語）でコミュニケーションをとる・話す」と言うとき、言語の前置詞は「with」ではなく「in」を使います（「communicate in English」「speak in Japanese」）。「communicate with 〜」は後ろに「人」を置くときに使います。",
    examples: [
      "Online lessons give me a great opportunity to communicate in English.",
      "I try to communicate with my coworkers clearly."
    ],
    tags: ["preposition", "english", "conversation"],
    mastered: false
  },
  {
    id: "2026-11-03-07",
    date: "2026-11-03",
    category: "Grammar",
    whatISaid: "Now we can easy to go where we want.",
    correction: "Now we can easily go wherever we want.",
    japanese: "今では行きたい場所へどこへでも簡単に行けます。",
    explanation:
      "助動詞「can」の後ろに形容詞「easy」を直接置くことはできません。「簡単に〜できる」と言うときは、副詞の「easily」を使って「we can easily go」とするか、「it is easy for us to go」の形にします。",
    examples: [
      "Thanks to navigation apps, we can easily find our way anywhere.",
      "With high-speed trains, it is easy to travel across Japan."
    ],
    tags: ["grammar", "adverb", "travel"],
    mastered: false
  },
  {
    id: "2026-11-03-06",
    date: "2026-11-03",
    category: "Vocabulary",
    whatISaid: "I think an automobile car is one of the best technological advancements.",
    correction: "I think the car is one of the best technological advancements.",
    japanese: "車は最も優れた技術進歩の1つだと思います。",
    explanation:
      "「automobile」と「car」はどちらも「自動車」を意味するため、並べて使うと意味が重複します。日常会話ではシンプルに「the car」または「cars」だけで十分です。",
    examples: [
      "The smartphone is one of the greatest inventions of the 21st century.",
      "Modern cars are much safer and more fuel-efficient than older ones."
    ],
    tags: ["vocabulary", "technology", "naturalness"],
    mastered: false
  },
  {
    id: "2026-11-03-05",
    date: "2026-11-03",
    category: "Grammar",
    whatISaid: "If the source which AI search incorrect, AI's information is wrong.",
    correction: "If the source that AI uses is incorrect, the information will be wrong.",
    japanese: "AIが参照する情報源が間違っていれば、その情報も誤ったものになります。",
    explanation:
      "形容詞「incorrect」を使うときは、if節の中にbe動詞（is）が必要です（「If the source ... is incorrect」）。主語と動詞の対応を忘れずに補いましょう。",
    examples: [
      "If the data is inaccurate, the final result will be wrong.",
      "Always double-check whether the source is reliable."
    ],
    tags: ["grammar", "technology", "ai"],
    mastered: false
  },
  {
    id: "2026-11-03-04",
    date: "2026-11-03",
    category: "Preposition",
    whatISaid: "AI also search for the internet or books.",
    correction: "AI also searches the internet or books.",
    japanese: "AIもインターネットや書籍を検索します。",
    explanation:
      "「インターネットを検索する」と言うときは「search for the internet」ではなく「search the internet」と他動詞で使います。「search for 〜」は「（見つからないもの）を探し求める」という意味になるため、「search for information on the internet」のように使います。",
    examples: [
      "I searched the internet for a solution to the bug.",
      "AI searches a huge amount of data to generate answers."
    ],
    tags: ["preposition", "technology", "ai"],
    mastered: false
  },
  {
    id: "2026-11-03-03",
    date: "2026-11-03",
    category: "Preposition",
    whatISaid: "To technology, we can easily communicate with people who live far from us.",
    correction: "Thanks to technology, we can easily communicate with people who live far from us.",
    japanese: "テクノロジーのおかげで、遠くに住んでいる人とも簡単に連絡が取れます。",
    explanation:
      "「〜のおかげで」という肯定的な理由・背景を表すときは、「To 〜」ではなく「Thanks to 〜」を使います。",
    examples: [
      "Thanks to video calls, I can talk with my sister in the US anytime.",
      "Thanks to AI tools, I can write code much faster."
    ],
    tags: ["preposition", "technology", "conversation"],
    mastered: false
  },
  {
    id: "2026-11-03-02",
    date: "2026-11-03",
    category: "Grammar",
    whatISaid: "I use smartphone for searching, listen to music, and watching videos.",
    correction: "I use my smartphone for searching, listening to music, and watching videos.",
    japanese: "検索したり、音楽を聴いたり、動画を見たりするのにスマホを使っています。",
    explanation:
      "前置詞「for」の後ろに複数の動作を並べるときは、すべて動名詞（-ing）に形を揃えます（searching, listening, and watching）。また、「smartphone」は可算名詞なので「my smartphone」のように所有格や冠詞を付けます。",
    examples: [
      "I use my laptop for coding, writing emails, and attending meetings.",
      "She uses the app for tracking her expenses and setting budgets."
    ],
    tags: ["grammar", "gerund", "parallelism"],
    mastered: false
  },
  {
    id: "2026-11-03-01",
    date: "2026-11-03",
    category: "Preposition",
    whatISaid: "I have no plan without studying.",
    correction: "I have no plans other than studying.",
    japanese: "勉強以外に予定はありません。",
    explanation:
      "「〜以外に（〜を除いて）予定がない」と言うときは、「without（〜なしで）」ではなく「other than 〜」や「aside from 〜」を使います。また、「予定」は複数形の「plans」を使うのが自然です。",
    examples: [
      "I have no plans this weekend other than studying for my exam.",
      "Aside from work, I don't have much to do today."
    ],
    tags: ["preposition", "daily", "conversation"],
    mastered: false
  },
  {
    id: "2026-11-02-10",
    date: "2026-11-02",
    category: "Vocabulary",
    whatISaid: "I think technology makes discrimination splitting.",
    correction: "I think technology makes discrimination spread.",
    japanese: "テクノロジーは差別を拡散させると思います。",
    explanation:
      "「広がる・拡散する」は「split（分裂する・割れる）」ではなく「spread」を使います。また、「make + 目的語 + 動詞の原形」の形をとるため、「splitting」ではなく原形の「spread」にします。",
    examples: [
      "Social media can make misinformation spread very quickly.",
      "Technology has accelerated the spread of both knowledge and prejudice."
    ],
    tags: ["vocabulary", "grammar", "technology"],
    mastered: false
  },
  {
    id: "2026-11-02-09",
    date: "2026-11-02",
    category: "Naturalness",
    whatISaid: "I try to do no discrimination.",
    correction: "I try not to discriminate against others.",
    japanese: "他の人を差別しないように心がけています。",
    explanation:
      "「差別する」は「do discrimination」ではなく、動詞の「discriminate（against 〜）」を使います。「〜しないように心がける」は「try not to + 動詞の原形」で表すと自然です。",
    examples: [
      "We should try not to judge people before getting to know them.",
      "Companies must not discriminate against applicants based on age."
    ],
    tags: ["verb", "discussion", "social"],
    mastered: false
  },
  {
    id: "2026-11-02-08",
    date: "2026-11-02",
    category: "Grammar",
    whatISaid: "I think prejudice is the same meaning as stereotype.",
    correction: "I think prejudice has the same meaning as stereotype.",
    japanese: "偏見はステレオタイプと同じ意味だと思います。",
    explanation:
      "「AはBと同じ意味だ」と言うとき、「A is the same meaning as B」だと「A＝意味」になってしまいます。意味を「持っている」と考えて「A has the same meaning as B」とするか、動詞を使って「A means the same thing as B」と表現します。",
    examples: [
      "Does this word have the same meaning as the one we learned yesterday?",
      "In this context, 'prejudice' and 'bias' mean almost the same thing."
    ],
    tags: ["grammar", "vocabulary", "discussion"],
    mastered: false
  },
  {
    id: "2026-11-02-07",
    date: "2026-11-02",
    category: "Vocabulary",
    whatISaid: "I went to high school which is not smart.",
    correction: "I didn't go to a prestigious high school.",
    japanese: "私は名門高校に通っていたわけではありません。",
    explanation:
      "「smart」は主に人の知性に対して使う形容詞で、学校に対して「進学校・名門校」と言うときは「prestigious（名門の）」「top」「good」などを使います。また、「high school」は具体的な1つの学校を指すため、冠詞「a」が必要です。",
    examples: [
      "He graduated from a prestigious university in Tokyo.",
      "She didn't go to a top high school, but she worked hard and succeeded."
    ],
    tags: ["vocabulary", "education", "article"],
    mastered: false
  },
  {
    id: "2026-11-02-06",
    date: "2026-11-02",
    category: "Preposition",
    whatISaid: "When I applied job interview, I couldn't get the chance to be interviewed.",
    correction: "When I applied for a job, I didn't get a chance to be interviewed.",
    japanese: "求人に応募したとき、面接を受ける機会すら得られませんでした。",
    explanation:
      "「〜に応募する」と言うときは、他動詞のように直接名詞を置かず、「apply for + 名詞」と前置詞「for」を付けます。また、「面接に応募する」のではなく「仕事（求人）に応募する」ので、「apply for a job」や「apply for a position」と言うのが自然です。",
    examples: [
      "I applied for several jobs after graduating from university.",
      "She applied for a marketing position at a global company."
    ],
    tags: ["preposition", "job", "business"],
    mastered: false
  },
  {
    id: "2026-11-02-05",
    date: "2026-11-02",
    category: "Naturalness",
    whatISaid: "People in Japan have the same nationality, same religion, and same color of skins.",
    correction: "People in Japan share the same nationality, religion, and skin color.",
    japanese: "日本の人々は同じ国籍、宗教、肌の色を共有しています。",
    explanation:
      "「肌の色」は「color of skins」ではなく「skin color（不可算）」と言うのが自然です。また、「同じ〜を持っている」と言うときは「share the same A, B, and C」のように「the same」を1回にまとめるとすっきりします。",
    examples: [
      "People should not be judged by their skin color or nationality.",
      "We share the same goal and values."
    ],
    tags: ["naturalness", "vocabulary", "discussion"],
    mastered: false
  },
  {
    id: "2026-11-02-04",
    date: "2026-11-02",
    category: "Grammar",
    whatISaid: "In Japan, other discrimination hardly occurred.",
    correction: "In Japan, other forms of discrimination rarely happen.",
    japanese: "日本では、他の種類の差別はめったに起きません。",
    explanation:
      "日本の現状という一般的な事実を述べているため、過去形（occurred）ではなく現在形（happen / occur）を使います。また、「他の種類の差別」と言うときは「other forms of discrimination」や「other types of discrimination」と表現すると自然です。",
    examples: [
      "Other forms of discrimination rarely happen in this community.",
      "Such misunderstandings hardly ever occur when people communicate openly."
    ],
    tags: ["tense", "grammar", "discussion"],
    mastered: false
  },
  {
    id: "2026-11-02-03",
    date: "2026-11-02",
    category: "Grammar",
    whatISaid: "Everyone may be able to discrimination because we don't know everything.",
    correction: "Anyone might discriminate against others because we don't know everything.",
    japanese: "私たちはすべてを知っているわけではないので、誰でも他人を差別してしまうことがあります。",
    explanation:
      "「discrimination」は名詞なので、「to」の後ろには動詞の「discriminate（差別する）」を使います（通常「discriminate against + 人」の形をとります）。また、「〜してしまうかもしれない」という可能性を表すときは、「be able to（〜する能力がある）」ではなく「might」や「can」を使います。",
    examples: [
      "Anyone can unintentionally discriminate against others out of ignorance.",
      "We might hurt someone's feelings without realizing it."
    ],
    tags: ["grammar", "verb", "discussion"],
    mastered: false
  },
  {
    id: "2026-11-02-02",
    date: "2026-11-02",
    category: "Grammar",
    whatISaid: "Almost doctors are men and almost women are good at cooking.",
    correction: "Most doctors are men, and most women are good at cooking.",
    japanese: "ほとんどの医師は男性で、ほとんどの女性は料理が得意です。",
    explanation:
      "「almost」は副詞なので、「almost + 名詞」の形では使えません。「ほとんどの〜」と名詞に直接つなげるときは「most + 名詞」または「almost all + 名詞」を使います。",
    examples: [
      "Most people in my office commute by train.",
      "Almost all students passed the final exam."
    ],
    tags: ["grammar", "quantifier", "conversation"],
    mastered: false
  },
  {
    id: "2026-11-02-01",
    date: "2026-11-02",
    category: "Grammar",
    whatISaid: "In Japan this week, tomorrow is national holiday.",
    correction: "Tomorrow is a national holiday in Japan.",
    japanese: "明日は日本の祝日です。",
    explanation:
      "「holiday」や「national holiday」は可算名詞なので、単数で使うときは冠詞「a」が必要です。また、「this week」と「tomorrow」を重ねるより、「Tomorrow is a national holiday in Japan.」のようにシンプルに言うと自然です。",
    examples: [
      "Next Monday is a national holiday in Japan.",
      "Do you have any plans for the national holiday tomorrow?"
    ],
    tags: ["article", "daily", "conversation"],
    mastered: false
  },
  {
    id: "2026-10-30-10",
    date: "2026-10-30",
    category: "Grammar",
    whatISaid: "My company said to me to get a license.",
    correction: "My company told me to get a certification.",
    japanese: "会社から資格を取得するように言われました。",
    explanation:
      "「（人）に〜するように言う」と言うときは、「say to 人 to 〜」の形は使えず、「tell + 人 + to + 動詞の原形」または「ask + 人 + to 〜」を使います。また、ITやAI関連の資格は運転免許などの公的免許を指す「license」より「certification」が自然です。",
    examples: [
      "My manager told me to take the cloud certification exam.",
      "She asked me to send the report before noon."
    ],
    tags: ["grammar", "vocabulary", "work"],
    mastered: false
  },
  {
    id: "2026-10-30-09",
    date: "2026-10-30",
    category: "Vocabulary",
    whatISaid: "On YouTube, I can stop and restart and go back again.",
    correction: "On YouTube, I can pause, replay, and go back.",
    japanese: "YouTubeでは一時停止したり、再生し直したり、巻き戻したりできます。",
    explanation:
      "動画の再生を一時停止するときは「stop（完全に終了する）」よりも「pause（一時停止する）」を使うのが自然です。また、もう一度見直すときは「replay」や「rewind（巻き戻す）」と言えます。",
    examples: [
      "I often pause the video to take notes.",
      "It's helpful that I can rewind and watch difficult parts again."
    ],
    tags: ["vocabulary", "technology", "study"],
    mastered: false
  },
  {
    id: "2026-10-30-08",
    date: "2026-10-30",
    category: "Phrasal Verb",
    whatISaid: "I catch up AI news on YouTube.",
    correction: "I catch up on AI news on YouTube.",
    japanese: "YouTubeでAIの最新ニュースを追っています。",
    explanation:
      "「（最新情報やニュースなど）に追いつく・情報を追う」と言うときは、「catch up」だけでなく前置詞「on」を付けて「catch up on + 名詞」と表現します。",
    examples: [
      "I usually catch up on tech news every morning.",
      "I need to catch up on my emails after taking a day off."
    ],
    tags: ["phrasal-verb", "preposition", "work"],
    mastered: false
  },
  {
    id: "2026-10-30-07",
    date: "2026-10-30",
    category: "Grammar",
    whatISaid: "To understand deeply the subject, I watch movies on YouTube.",
    correction: "To understand the subject deeply, I watch videos on YouTube.",
    japanese: "その科目を深く理解するために、YouTubeで動画を見ています。",
    explanation:
      "他動詞（understand）と目的語（the subject）の間に副詞（deeply）を挟まず、目的語の後ろに置いて「understand the subject deeply」とするのが自然な語順です。",
    examples: [
      "Reading books helps me understand the topic deeply.",
      "She speaks English fluently."
    ],
    tags: ["grammar", "word-order", "study"],
    mastered: false
  },
  {
    id: "2026-10-30-06",
    date: "2026-10-30",
    category: "Vocabulary",
    whatISaid: "I usually watch science and mathematic movie on YouTube.",
    correction: "I usually watch science and math videos on YouTube.",
    japanese: "普段YouTubeで理科や数学の動画を見ています。",
    explanation:
      "英語の「movie」は主に劇場公開される長編映画を指し、YouTube などのネット上の動画や解説動画には「video（videos）」を使います。また、「数学」は「mathematic」ではなく「math」または「mathematics」と言います。",
    examples: [
      "I watch educational videos on YouTube when I want to learn something new.",
      "There are many helpful math tutorials online."
    ],
    tags: ["vocabulary", "education", "daily"],
    mastered: false
  },
  {
    id: "2026-10-30-05",
    date: "2026-10-30",
    category: "Grammar",
    whatISaid: "I prefer watching movie with my friends to alone.",
    correction: "I prefer watching movies with my friends to watching them alone.",
    japanese: "1人で観るより友達と映画を観る方が好きです。",
    explanation:
      "「prefer A to B」を使うときは、AとBの文法的な形を揃える必要があります。「watching movies 〜（動名詞句）」と比べる相手も「watching them alone（動名詞句）」にします。また、映画全般を指すときは複数形「movies」が自然です。",
    examples: [
      "I prefer working in the office to working from home.",
      "She prefers reading books to watching TV."
    ],
    tags: ["grammar", "preference", "conversation"],
    mastered: false
  },
  {
    id: "2026-10-30-04",
    date: "2026-10-30",
    category: "Preposition",
    whatISaid: "I've not heard the movie.",
    correction: "I've never heard of that movie.",
    japanese: "その映画は聞いたことがありません。",
    explanation:
      "「〜の存在を知っている／聞いたことがある」と言うときは、「hear」だけでなく前置詞「of」または「about」を付けて「hear of 〜」と表現します。「hear + 名詞」だけだと「音や声を聞く」という意味になります。",
    examples: [
      "I've never heard of that restaurant before.",
      "Have you heard about the new anime movie?"
    ],
    tags: ["preposition", "vocabulary", "conversation"],
    mastered: false
  },
  {
    id: "2026-10-30-03",
    date: "2026-10-30",
    category: "Grammar",
    whatISaid: "I watched Conan when I was a kid, but recently I don't watch it.",
    correction: "I watched Conan when I was a kid, but I haven't watched it recently.",
    japanese: "子どもの頃はコナンを見ていましたが、最近は見ていません。",
    explanation:
      "「最近ずっと〜していない」と過去から現在までの継続・経験を表すときは、現在形（don't watch）ではなく現在完了形（haven't watched it recently）を使います。",
    examples: [
      "I haven't been to a movie theater recently.",
      "Have you watched any good movies lately?"
    ],
    tags: ["grammar", "tense", "daily"],
    mastered: false
  },
  {
    id: "2026-10-30-02",
    date: "2026-10-30",
    category: "Naturalness",
    whatISaid: "This anime sound is so nice, so it is a good experience, which I watch at theater.",
    correction: "The sound is great, so watching it in a theater is a wonderful experience.",
    japanese: "音響が素晴らしいので、映画館で観るのは素敵な体験です。",
    explanation:
      "「映画館で観ると良い体験になる」と言うときは、関係代名詞「which」でつなぐよりも「watching it in a theater is a wonderful experience」のように動名詞を主語にするとすっきり自然に伝わります。また、「theater」には冠詞（a / the）が必要です。",
    examples: [
      "Watching live music in a concert hall is an unforgettable experience.",
      "The sound quality in that theater is amazing."
    ],
    tags: ["naturalness", "movie", "grammar"],
    mastered: false
  },
  {
    id: "2026-10-30-01",
    date: "2026-10-30",
    category: "Grammar",
    whatISaid: "Today, I have a qualification exam after the work.",
    correction: "Today, I have a certification exam after work.",
    japanese: "今日、仕事のあとに資格試験があります。",
    explanation:
      "「仕事のあとに」と言うとき、業務や労働を意味する不可算名詞の「work」には定冠詞「the」を付けず「after work」と言います（通勤の「at work」「before work」も同様です）。",
    examples: [
      "I'm going to meet my friends after work today.",
      "Do you usually relax at home after work?"
    ],
    tags: ["grammar", "article", "work"],
    mastered: false
  },
  {
    id: "2026-10-29-10",
    date: "2026-10-29",
    category: "Vocabulary",
    whatISaid: "My dormitory is close to university, so it is easy to go university every time to study.",
    correction: "My dormitory was close to the university, so it was easy to go to campus anytime to study.",
    japanese: "寮が大学の近くだったので、いつでもキャンパスに行って勉強しやすかったです。",
    explanation:
      "「いつでも（好きなときに）」と言うときは「every time（〜するたびに毎回）」ではなく「anytime」を使います。また、「大学に行く」は前置詞「to」を付けて「go to the university」や「go to campus」とし、過去の話なので時制を過去形にします。",
    examples: [
      "Because the library is open 24 hours, students can study there anytime.",
      "Every time I visit my hometown, I meet up with old friends."
    ],
    tags: ["vocabulary", "preposition", "university"],
    mastered: false
  },
  {
    id: "2026-10-29-09",
    date: "2026-10-29",
    category: "Grammar",
    whatISaid: "When I was a university student, I don't have time to enjoy your life.",
    correction: "When I was a university student, I didn't have time to enjoy my life.",
    japanese: "大学生の頃は自分の生活を楽しむ時間がありませんでした。",
    explanation:
      "大学時代の過去の話なので「don't have」ではなく過去形の「didn't have」にします。また、主語が「I（私）」なので「your life」ではなく「my life」で統一します。",
    examples: [
      "When I was in college, I didn't have much time to travel.",
      "I'm trying to enjoy my life more outside of work."
    ],
    tags: ["grammar", "tense", "university"],
    mastered: false
  },
  {
    id: "2026-10-29-08",
    date: "2026-10-29",
    category: "Grammar",
    whatISaid: "Local people easy to work at Toyota.",
    correction: "It's easy for local people to work at Toyota.",
    japanese: "地元の人にとってはトヨタで働きやすいです。",
    explanation:
      "「easy」や「difficult」は人を主語にして「Local people are easy to 〜」と言うと「地元の人は扱いやすい」という意味になります。「地元の人にとって〜しやすい」と言うときは「It is easy for local people to 〜」の構文を使います。",
    examples: [
      "It's easy for local residents to commute to the headquarters.",
      "It was difficult for me to get used to living alone at first."
    ],
    tags: ["grammar", "work", "conversation"],
    mastered: false
  },
  {
    id: "2026-10-29-07",
    date: "2026-10-29",
    category: "Vocabulary",
    whatISaid: "Yes, headquarter is located in my hometown.",
    correction: "Yes, the headquarters is located in my hometown.",
    japanese: "はい、本社が私の地元にあります。",
    explanation:
      "「本社・本部」を表す「headquarters」は、単数の会社の本社を指す場合でも常に語尾に「s」が付きます。また、特定の会社の本社を指すので定冠詞「the」や所有格（Toyota's）を付けます。",
    examples: [
      "The company's headquarters is located in Aichi Prefecture.",
      "I visited our Tokyo headquarters for a meeting last week."
    ],
    tags: ["vocabulary", "business", "article"],
    mastered: false
  },
  {
    id: "2026-10-29-06",
    date: "2026-10-29",
    category: "Grammar",
    whatISaid: "She studied English and she go abroad a lot. Now she work at Seattle airport.",
    correction: "She studied English and went abroad a lot. Now she works at Seattle's airport.",
    japanese: "彼女は英語を勉強して海外にたくさん行きました。今はシアトルの空港で働いています。",
    explanation:
      "過去の出来事（海外へよく行った）には過去形「went abroad」を、現在の事実（主語が she）には三単現の「s」を付けて「works」を使います。時制と主語に合わせた動詞の変化に注意しましょう。",
    examples: [
      "My sister studied hard and now she works at an international airport.",
      "He went abroad several times when he was in college."
    ],
    tags: ["grammar", "tense", "family"],
    mastered: false
  },
  {
    id: "2026-10-29-05",
    date: "2026-10-29",
    category: "Preposition",
    whatISaid: "My siblings have the same choice like me.",
    correction: "My siblings made the same choice as me.",
    japanese: "きょうだいたちも私と同じ選択をしました。",
    explanation:
      "「〜と同じ（選択・もの）」と言うときは「the same ... like 〜」ではなく、「the same ... as 〜」と前置詞「as」を使います。また、「選択をする」は「have a choice」より「make a choice」が自然です。",
    examples: [
      "He made the same career choice as his father.",
      "We ordered the same dish as last time."
    ],
    tags: ["preposition", "collocation", "family"],
    mastered: false
  },
  {
    id: "2026-10-29-04",
    date: "2026-10-29",
    category: "Grammar",
    whatISaid: "After graduate high school, most people work.",
    correction: "After graduating from high school, most people start working.",
    japanese: "高校を卒業したあと、ほとんどの人が働き始めます。",
    explanation:
      "前置詞「after」の後ろに動詞を置くときは動名詞（graduating）にします。また、「graduate」は自動詞なので、学校名を続けるときは必ず前置詞「from」を付けて「graduate from high school」と言います。",
    examples: [
      "After graduating from university, I started working as an engineer.",
      "What do you want to do after you graduate from high school?"
    ],
    tags: ["grammar", "preposition", "education"],
    mastered: false
  },
  {
    id: "2026-10-29-03",
    date: "2026-10-29",
    category: "Vocabulary",
    whatISaid: "We don't have deadline, so it's not pleasure.",
    correction: "We don't have strict deadlines, so there's no pressure.",
    japanese: "厳しい締め切りがないのでプレッシャーがありません。",
    explanation:
      "「プレッシャー（重圧）」は「pleasure（喜び・楽しみ）」ではなく「pressure」です。発音と綴りの混同に気をつけましょう。また、「プレッシャーがない」は「it's not pressure」ではなく「there's no pressure」や「it's not stressful」と表現します。",
    examples: [
      "Without strict deadlines, there is much less pressure at work.",
      "It was a pleasure meeting you today."
    ],
    tags: ["vocabulary", "pronunciation", "work"],
    mastered: false
  },
  {
    id: "2026-10-29-02",
    date: "2026-10-29",
    category: "Phrasal Verb",
    whatISaid: "It is easy to eat out restaurants.",
    correction: "It is easy to eat out at restaurants.",
    japanese: "レストランで外食しやすいです。",
    explanation:
      "「eat out（外食する）」は目的語をとらない自動詞句なので、後ろに「restaurants」を直接置けません。場所を付け加える場合は「eat out at restaurants」のように前置詞「at」を入れるか、単に「eat out」だけで表します。",
    examples: [
      "Living in Tokyo makes it easy to eat out at various restaurants.",
      "We usually eat out on Friday nights."
    ],
    tags: ["phrasal-verb", "preposition", "daily"],
    mastered: false
  },
  {
    id: "2026-10-29-01",
    date: "2026-10-29",
    category: "Preposition",
    whatISaid: "It is easy to keep balance, career and daily life.",
    correction: "It is easy to keep a balance between my career and daily life.",
    japanese: "仕事と日常生活のバランスを保つのが簡単です。",
    explanation:
      "「AとBのバランスを保つ」と言うときは、可算名詞「balance」に冠詞「a」を付け、前置詞「between」を使って「keep a balance between A and B」と表現します。",
    examples: [
      "Working remotely helps me keep a good balance between work and personal life.",
      "It's important to maintain a healthy work-life balance."
    ],
    tags: ["preposition", "work", "lifestyle"],
    mastered: false
  },
  {
    id: "2026-10-28-10",
    date: "2026-10-28",
    category: "Grammar",
    whatISaid: "He taught how making things is fun.",
    correction: "He taught me to enjoy making things.",
    japanese: "父はものづくりを楽しむことを教えてくれました。",
    explanation:
      "「（人）に〜することを教える」と言うときは、「teach + 人 + to + 動詞の原形」の形をとります。「teach」の後ろに「me（誰に）」を補い、「to enjoy」のように不定詞を続けると自然です。",
    examples: [
      "My father taught me to appreciate the process of creating something.",
      "She taught her students to think critically."
    ],
    tags: ["grammar", "verb", "education"],
    mastered: false
  },
  {
    id: "2026-10-28-09",
    date: "2026-10-28",
    category: "Vocabulary",
    whatISaid: "I chose a software engineer as a job.",
    correction: "I chose software engineering as my career.",
    japanese: "キャリアとしてソフトウェアエンジニアリングを選びました。",
    explanation:
      "職種や分野そのものを「キャリアとして選んだ」と言うときは、人を表す「a software engineer」ではなく分野を表す「software engineering」を使います。また、「as a job」より「as my career」と言うと将来の道を選んだニュアンスが自然に伝わります。",
    examples: [
      "She chose graphic design as her career.",
      "I decided to pursue software engineering after university."
    ],
    tags: ["vocabulary", "career", "work"],
    mastered: false
  },
  {
    id: "2026-10-28-08",
    date: "2026-10-28",
    category: "Grammar",
    whatISaid: "Maybe I'm not. I'm inspired by my parents.",
    correction: "Maybe not, but I was inspired by my parents.",
    japanese: "そうではないかもしれませんが、両親に影響を受けました。",
    explanation:
      "相手の質問に対して「たぶんそうではない」と短く返すときは「Maybe I'm not.」ではなく「Maybe not.」と言います。また、子どもの頃に受けた影響の話なので、現在形（I'm inspired）ではなく過去形（I was inspired）にします。",
    examples: [
      "Did you have a favorite teacher? — Maybe not, but my parents inspired me.",
      "I was deeply inspired by his dedication."
    ],
    tags: ["grammar", "tense", "conversation"],
    mastered: false
  },
  {
    id: "2026-10-28-07",
    date: "2026-10-28",
    category: "Preposition",
    whatISaid: "Yes, I went kindergarten.",
    correction: "Yes, I went to kindergarten.",
    japanese: "はい、幼稚園に通っていました。",
    explanation:
      "「go」は自動詞なので、行き先や通った学校を後ろに置くときは前置詞「to」が必要です（「go to kindergarten」）。前置詞なしで言う場合は他動詞の「attend」を使い、「I attended kindergarten.」とします。",
    examples: [
      "Did you go to kindergarten in your hometown?",
      "Both of my siblings attended the same elementary school."
    ],
    tags: ["preposition", "education", "daily"],
    mastered: false
  },
  {
    id: "2026-10-28-06",
    date: "2026-10-28",
    category: "Vocabulary",
    whatISaid: "Some children cannot go kindergarten, even if their family can pay money.",
    correction: "Some children cannot attend kindergarten, even if their family can afford it.",
    japanese: "たとえ家庭に払う余裕があっても、幼稚園に通えない子どもたちがいます。",
    explanation:
      "「（経済的に）費用を払う余裕がある」と言うときは、「can pay money」より「can afford it」または「can afford to pay for kindergarten」が自然です。また、「幼稚園に通う」は「go to kindergarten」または「attend kindergarten」とします。",
    examples: [
      "Even if families can afford private school, there may not be enough spots.",
      "I couldn't afford to buy a car when I was a student."
    ],
    tags: ["vocabulary", "education", "social"],
    mastered: false
  },
  {
    id: "2026-10-28-05",
    date: "2026-10-28",
    category: "Grammar",
    whatISaid: "In Philippines, do you have to pay money to go to school?",
    correction: "In the Philippines, do you have to pay to go to school?",
    japanese: "フィリピンでは学校に通うのにお金を払う必要がありますか？",
    explanation:
      "「Philippines（フィリピン）」のように複数形の国名には定冠詞「the」を付けて「the Philippines」とします（「the United States」などと同様です）。また、「お金を払う」は文脈から明らかなので「pay」だけで十分伝わります。",
    examples: [
      "Public schools in the Philippines are free through high school.",
      "Have you ever traveled to the Philippines or the United States?"
    ],
    tags: ["grammar", "article", "geography"],
    mastered: false
  },
  {
    id: "2026-10-28-04",
    date: "2026-10-28",
    category: "Vocabulary",
    whatISaid: "We can study language, scientific things, and societies.",
    correction: "We can study languages, science, and social studies.",
    japanese: "言語や理科、社会科を学ぶことができます。",
    explanation:
      "学校の教科名として言うときは、「scientific things」ではなく「science（理科・科学）」、「societies」ではなく「social studies（社会科）」を使います。",
    examples: [
      "My favorite subjects in high school were science and social studies.",
      "Students learn foreign languages as well as practical life skills."
    ],
    tags: ["vocabulary", "education", "school"],
    mastered: false
  },
  {
    id: "2026-10-28-03",
    date: "2026-10-28",
    category: "Grammar",
    whatISaid: "Regardless of where you live and how much your family have money.",
    correction: "Regardless of where they live or how much their family earns.",
    japanese: "どこに住んでいるかや、家族がどれだけ稼いでいるかに関係なく。",
    explanation:
      "「どれくらいのお金」と言うときは「how much money your family has」のように「how much + 名詞」の語順にします。また、家庭の収入について述べるときは「have money」より「how much their family earns（どれくらい稼いでいるか）」と表現すると自然です。",
    examples: [
      "Everyone deserves a good education regardless of how much their family earns.",
      "I don't know how much money we need for the trip."
    ],
    tags: ["grammar", "word-order", "vocabulary"],
    mastered: false
  },
  {
    id: "2026-10-28-02",
    date: "2026-10-28",
    category: "Preposition",
    whatISaid: "Can be educated until high school for free.",
    correction: "Students can receive a free education through high school.",
    japanese: "生徒は高校まで無料で教育を受けられます。",
    explanation:
      "「高校まで（高校卒業まで含めて）」と言うときは、「until high school（高校に入るまで、と解釈されやすい）」ではなく「through high school」を使います。また、「教育を受ける」は受動態「be educated」より「receive an education」が自然で、主語（Students）も忘れずに補います。",
    examples: [
      "In Japan, students can receive a free education through high school.",
      "The library is open Monday through Friday."
    ],
    tags: ["preposition", "education", "naturalness"],
    mastered: false
  },
  {
    id: "2026-10-28-01",
    date: "2026-10-28",
    category: "Naturalness",
    whatISaid: "Today is not off.",
    correction: "Today is not my day off.",
    japanese: "今日は休みではありません。",
    explanation:
      "「今日は休みではない」と言うとき、「today」を主語にして「today is not off」とは言いません。「Today is not my day off.」または「I'm working today.」「I have work today.」と表現します。",
    examples: [
      "Tomorrow is my day off, so I'm going to a museum.",
      "Is today your day off, or are you working?"
    ],
    tags: ["naturalness", "work", "daily"],
    mastered: false
  },
  {
    id: "2026-10-27-10",
    date: "2026-10-27",
    category: "Naturalness",
    whatISaid: "It is difficult to monitor our children do SNS by parents.",
    correction: "It is difficult for parents to monitor how their children use social media.",
    japanese: "親が子どものSNSの使い方を監視するのは難しいです。",
    explanation:
      "SNSを「使う」ときは「do SNS」ではなく「use social media」と言います。また、「親が〜するのは難しい」と行動の主体を示すときは、文末に「by parents」を置くのではなく「It is difficult for parents to 〜」の形にします。",
    examples: [
      "It is hard for parents to monitor what their kids watch online.",
      "Many parents worry about how their children use social media."
    ],
    tags: ["naturalness", "family", "technology"],
    mastered: false
  },
  {
    id: "2026-10-27-09",
    date: "2026-10-27",
    category: "Grammar",
    whatISaid: "One of the important role is support our dreams.",
    correction: "One of the important roles is to support our dreams.",
    japanese: "重要な役割の1つは、子どもたちの夢を応援することです。",
    explanation:
      "「〜のうちの1つ」を表すときは「one of the + 複数名詞」になるため、「role」ではなく「roles」にします。また、be動詞（is）の後ろに動詞を置くときは「to support」または「supporting」の形にします。",
    examples: [
      "One of the main goals is to improve our communication skills.",
      "One of a parent's most important roles is to guide their children."
    ],
    tags: ["grammar", "plural", "family"],
    mastered: false
  },
  {
    id: "2026-10-27-08",
    date: "2026-10-27",
    category: "Grammar",
    whatISaid: "I want to do it, but I have so concerned.",
    correction: "I want to do it, but I have a lot of concerns.",
    japanese: "そうしたいのですが、たくさんの懸念があります。",
    explanation:
      "「concerned」は形容詞なので「have」の後ろには置けません。「心配・懸念がある」と言うときは名詞の複数形を使って「I have a lot of concerns.」とするか、be動詞を使って「I'm very concerned (about it).」と表現します。",
    examples: [
      "I have some concerns about the cost of raising children.",
      "Many young people are concerned about their financial future."
    ],
    tags: ["grammar", "vocabulary", "conversation"],
    mastered: false
  },
  {
    id: "2026-10-27-07",
    date: "2026-10-27",
    category: "Vocabulary",
    whatISaid: "In Japan these days, raising fee is increasing.",
    correction: "In Japan these days, the cost of raising children is increasing.",
    japanese: "最近の日本では、子育てにかかる費用が増えています。",
    explanation:
      "「子育てにかかる費用・養育費」は「raising fee」とは言わず、「the cost of raising children」や「child-rearing costs」と表現します。「fee」は授業料や入場料・手数料など特定のサービスに対する料金を指します。",
    examples: [
      "The cost of raising children has been increasing in Japan.",
      "High living costs make it harder for young couples to start a family."
    ],
    tags: ["vocabulary", "family", "social"],
    mastered: false
  },
  {
    id: "2026-10-27-06",
    date: "2026-10-27",
    category: "Grammar",
    whatISaid: "I wanted to go study abroad, and they paid fee.",
    correction: "I wanted to study abroad, and they paid for the expenses.",
    japanese: "留学したかったのですが、両親が費用を払ってくれました。",
    explanation:
      "「fee」は可算名詞なので単数無冠詞では使えません。留学の費用全般を指すときは「the expenses」や「the costs」を使い、「paid for the expenses（費用を負担してくれた）」のように表現します。授業料を指す場合は「tuition」を使います。",
    examples: [
      "My parents paid for all my living expenses while I was abroad.",
      "She worked part-time to pay her own tuition."
    ],
    tags: ["grammar", "vocabulary", "education"],
    mastered: false
  },
  {
    id: "2026-10-27-05",
    date: "2026-10-27",
    category: "Grammar",
    whatISaid: "When I was a child, I usually be scolded by my father.",
    correction: "When I was a child, I was often scolded by my father.",
    japanese: "子どもの頃、よく父に叱られました。",
    explanation:
      "子どもの頃の過去の話なので、be動詞の原形「be」ではなく過去形「was」を使います。また、頻度を表す副詞（often / usually）はbe動詞の後ろに置きます。",
    examples: [
      "I was often scolded by my parents for staying up too late.",
      "He used to get scolded by his teacher for forgetting his homework."
    ],
    tags: ["grammar", "tense", "passive"],
    mastered: false
  },
  {
    id: "2026-10-27-04",
    date: "2026-10-27",
    category: "Grammar",
    whatISaid: "I call with my family every day.",
    correction: "I call my family every day.",
    japanese: "毎日家族に電話しています。",
    explanation:
      "「（人に）電話をかける」という意味の「call」は他動詞なので、前置詞「with」は不要で直接目的語をとります。「talk with 〜」や「chat with 〜」と混同しないように注意しましょう。",
    examples: [
      "I call my parents every Sunday to catch up.",
      "Please call me when you arrive at the station."
    ],
    tags: ["grammar", "verb", "family"],
    mastered: false
  },
  {
    id: "2026-10-27-03",
    date: "2026-10-27",
    category: "Phrasal Verb",
    whatISaid: "I usually eat out breakfast with my family in holiday.",
    correction: "I usually go out for breakfast with my family on holidays.",
    japanese: "休日にはよく家族と朝ごはんを外で食べます。",
    explanation:
      "「eat out」は「外食する」という自動詞句なので、後ろに直接「breakfast」を続けることはできません。「朝ごはんを外で食べる」は「go out for breakfast」または「eat breakfast out」と言います。また、「休日に」は「on holidays」と前置詞「on」を使います。",
    examples: [
      "We often go out for dinner on weekends.",
      "In Nagoya, many people go out for breakfast at local cafes."
    ],
    tags: ["phrasal-verb", "preposition", "daily"],
    mastered: false
  },
  {
    id: "2026-10-27-02",
    date: "2026-10-27",
    category: "Preposition",
    whatISaid: "If I have bad concerning things, I usually ask advice for my family.",
    correction: "If I have any concerns, I usually ask my family for advice.",
    japanese: "心配事があるときは、たいてい家族にアドバイスを求めます。",
    explanation:
      "「（人）にアドバイスを求める」は「ask advice for 〜」ではなく「ask + 人 + for advice」または「ask advice from + 人」と表現します。また、「心配事」は「bad concerning things」より名詞の「concerns」や「worries」を使うとすっきりします。",
    examples: [
      "Whenever I have a problem, I ask my friends for advice.",
      "You can always ask your mentor for advice about your career."
    ],
    tags: ["preposition", "vocabulary", "conversation"],
    mastered: false
  },
  {
    id: "2026-10-27-01",
    date: "2026-10-27",
    category: "Phrasal Verb",
    whatISaid: "We can cheer up each other.",
    correction: "We can cheer each other up.",
    japanese: "お互いを励まし合うことができます。",
    explanation:
      "「cheer up（元気づける）」のような他動詞句で、目的語が「each other」や代名詞（me, you, them など）のときは、動詞と副詞の間に目的語を挟んで「cheer each other up」とするのが自然です。",
    examples: [
      "Good friends always cheer each other up during tough times.",
      "I bought her favorite dessert to cheer her up."
    ],
    tags: ["phrasal-verb", "family", "conversation"],
    mastered: false
  },
  {
    id: "2026-10-26-10",
    date: "2026-10-26",
    category: "Naturalness",
    whatISaid: "I make my rule long time I use SNS.",
    correction: "I set a time limit for using social media.",
    japanese: "SNSを使う時間の上限を決めています。",
    explanation:
      "「使用時間のルールを作る（時間を制限する）」と言うときは「set a time limit for 〜」や「limit my screen time on 〜」と表現すると自然です。また、英語では和製英語の「SNS」よりも「social media」が一般的に使われます。",
    examples: [
      "I try to limit my screen time on social media before bed.",
      "She set a strict time limit for playing video games."
    ],
    tags: ["naturalness", "vocabulary", "lifestyle"],
    mastered: false
  },
  {
    id: "2026-10-26-09",
    date: "2026-10-26",
    category: "Grammar",
    whatISaid: "I do not distract when I'm in working room.",
    correction: "I don't get distracted when I'm in my workspace.",
    japanese: "仕事部屋にいるときは気が散りません。",
    explanation:
      "「distract」は「（人の）気を散らす」という他動詞なので、「気が散らない」と言うときは「I don't get distracted」のように受動態にします。また、仕事用の部屋は「working room」ではなく「workspace」や「home office」と言うのが自然です。",
    examples: [
      "I easily get distracted when there is noise around me.",
      "Having a dedicated workspace helps me stay focused."
    ],
    tags: ["grammar", "work", "vocabulary"],
    mastered: false
  },
  {
    id: "2026-10-26-08",
    date: "2026-10-26",
    category: "Grammar",
    whatISaid: "It is good effect for me.",
    correction: "It has a good effect on me.",
    japanese: "私にとって良い効果があります。",
    explanation:
      "「effect（効果）」は名詞なので、「It is good effect」ではなく「It has a good effect on me.」のように動詞「have」と前置詞「on」を組み合わせて使います。形容詞を使って「It is very effective for me.」と言うこともできます。",
    examples: [
      "Taking a short walk has a positive effect on my mood.",
      "Separating work and living spaces is very effective for me."
    ],
    tags: ["grammar", "preposition", "conversation"],
    mastered: false
  },
  {
    id: "2026-10-26-07",
    date: "2026-10-26",
    category: "Grammar",
    whatISaid: "We are difficult to calm down alone now.",
    correction: "It's difficult for us to unwind on our own now.",
    japanese: "今は1人でゆっくりくつろぐのが難しいです。",
    explanation:
      "「difficult」や「easy」などの形容詞は、人を主語にして「We are difficult to 〜」と言うと「私たちは扱いにくい人だ」という意味になります。「私たちが〜するのは難しい」と言うときは「It is difficult for us to 〜」の形を使います。また、仕事後にリラックスする意味では「unwind」も自然です。",
    examples: [
      "It is difficult for me to separate work from my private life.",
      "It's hard to unwind when you keep checking work emails."
    ],
    tags: ["grammar", "lifestyle", "conversation"],
    mastered: false
  },
  {
    id: "2026-10-26-06",
    date: "2026-10-26",
    category: "Grammar",
    whatISaid: "I can communicate remote using smartphone and PC.",
    correction: "I can communicate remotely using a smartphone and a PC.",
    japanese: "スマホやパソコンを使ってリモートで連絡が取れます。",
    explanation:
      "動詞の「communicate」を修飾するときは形容詞の「remote」ではなく副詞の「remotely」を使います。また、「smartphone」「PC」などの可算名詞を単数で使うときは冠詞「a」を付けます。",
    examples: [
      "Our team collaborates remotely from different cities.",
      "You can join the meeting using a smartphone or a laptop."
    ],
    tags: ["grammar", "adverb", "work"],
    mastered: false
  },
  {
    id: "2026-10-26-05",
    date: "2026-10-26",
    category: "Preposition",
    whatISaid: "Sometimes I go back my parents' house and I work from there.",
    correction: "Sometimes I go back to my parents' house and work from there.",
    japanese: "ときどき実家に帰ってそこから仕事をします。",
    explanation:
      "「go back」は自動詞なので、後ろに場所の名詞を置くときは前置詞「to」が必要です（「go back to + 場所」）。なお、「home」は副詞として使うため「go back home」のように「to」は不要になります。",
    examples: [
      "I'm planning to go back to my hometown next month.",
      "After finishing my errands, I went back to the office."
    ],
    tags: ["preposition", "daily", "conversation"],
    mastered: false
  },
  {
    id: "2026-10-26-04",
    date: "2026-10-26",
    category: "Vocabulary",
    whatISaid: "I like working from home because I can work from everywhere.",
    correction: "I like working from home because I can work from anywhere.",
    japanese: "どこからでも働けるので在宅勤務が好きです。",
    explanation:
      "「（場所に縛られず）どこからでも働ける」と言うときは、「everywhere（文字通りすべての場所）」ではなく「anywhere（どこでも好きな場所）」を使うのが自然です。",
    examples: [
      "With a laptop and Wi-Fi, you can work from anywhere.",
      "I tried to find my keys, and I looked everywhere."
    ],
    tags: ["vocabulary", "work", "remote"],
    mastered: false
  },
  {
    id: "2026-10-26-03",
    date: "2026-10-26",
    category: "Grammar",
    whatISaid: "My co-worker work from home too.",
    correction: "My coworkers work from home too.",
    japanese: "同僚たちも在宅勤務をしています。",
    explanation:
      "同僚たち全般を指すときは複数形の「coworkers」にします。特定の1人の同僚を指す場合は「My coworker works from home」のように動詞に三単現の「-s」が必要です。",
    examples: [
      "Most of my coworkers work from home.",
      "My coworker lives near the office."
    ],
    tags: ["grammar", "plural", "work"],
    mastered: false
  },
  {
    id: "2026-10-26-02",
    date: "2026-10-26",
    category: "Grammar",
    whatISaid: "I want to work at office, not in my house.",
    correction: "I want to work at the office rather than from home.",
    japanese: "自宅からではなくオフィスで働きたいです。",
    explanation:
      "「オフィスで働く」と言うときは冠詞「the」を付けて「at the office」または「in the office」とします。また、「自宅で働く」は「in my house」より「from home」と言うのが一般的です。",
    examples: [
      "I prefer working at the office rather than working from home.",
      "Is anyone at the office today?"
    ],
    tags: ["article", "work", "daily"],
    mastered: false
  },
  {
    id: "2026-10-26-01",
    date: "2026-10-26",
    category: "Vocabulary",
    whatISaid: "I think it is not healthy style because I have no to do exercise.",
    correction: "I don't think it's a healthy lifestyle because I don't exercise.",
    japanese: "運動をしていないので健康的な生活スタイルではないと思います。",
    explanation:
      "「生活スタイル」は「style」だけでなく「lifestyle（可算名詞）」を使います。また、「運動をする時間や習慣がない」と言うときは「have no to do exercise」ではなく、「I don't exercise」や「I don't have time to exercise」のように表現します。",
    examples: [
      "I want to adopt a healthier lifestyle by exercising regularly.",
      "I don't have enough time to exercise on weekdays."
    ],
    tags: ["vocabulary", "lifestyle", "health"],
    mastered: false
  },
  {
    id: "2026-10-23-10",
    date: "2026-10-23",
    category: "Grammar",
    whatISaid: "My biggest fail is failing studying abroad program.",
    correction: "My biggest failure was not getting into a study abroad program.",
    japanese: "最大の失敗は、留学プログラムに合格できなかったことです。",
    explanation:
      "名詞の「失敗」は動詞の「fail」ではなく「failure」を使います。また、「留学プログラム」は「studying abroad program」ではなく「a study abroad program」のように名詞の「study」を修飾語として使います。過去の出来事なので時制も過去形（was）にします。",
    examples: [
      "Not getting into the study abroad program was a turning point for me.",
      "Every failure teaches us an important lesson."
    ],
    tags: ["grammar", "vocabulary", "education"],
    mastered: false
  },
  {
    id: "2026-10-23-09",
    date: "2026-10-23",
    category: "Vocabulary",
    whatISaid: "I don't think that failure is pessimistic things.",
    correction: "I don't think failure is a negative thing.",
    japanese: "失敗は悪いことだとは思いません。",
    explanation:
      "「pessimistic（悲観的な）」は主に人や態度に対して使う形容詞です。物事に対して「悪いこと・ネガティブなこと」と言うときは「negative」を使います。また、主語が単数の「failure」なので、「things」ではなく「a negative thing」と単数で揃えます。",
    examples: [
      "Failure is not necessarily a negative thing if you learn from it.",
      "Try not to be too pessimistic about the future."
    ],
    tags: ["vocabulary", "grammar", "discussion"],
    mastered: false
  },
  {
    id: "2026-10-23-08",
    date: "2026-10-23",
    category: "Grammar",
    whatISaid: "Makes people happy makes me happy.",
    correction: "Making people happy makes me happy.",
    japanese: "人を幸せにすることが私を幸せにします。",
    explanation:
      "「〜すること」と動詞を文の主語にするときは、現在形（Makes）ではなく動名詞（Making）を使います。",
    examples: [
      "Making others smile makes me feel fulfilled.",
      "Cooking for my family makes me happy."
    ],
    tags: ["grammar", "gerund", "conversation"],
    mastered: false
  },
  {
    id: "2026-10-23-07",
    date: "2026-10-23",
    category: "Grammar",
    whatISaid: "My passion is makes people happy by making something.",
    correction: "My passion is making people happy by creating things.",
    japanese: "私の情熱は、ものを作って人を幸せにすることです。",
    explanation:
      "be動詞（is）の後ろに動詞の現在形（makes）を続けることはできません。「私の情熱は〜することです」と補語にするときは動名詞（making）または不定詞（to make）を使います。",
    examples: [
      "My passion is helping others learn new skills.",
      "Her passion is creating handmade accessories."
    ],
    tags: ["grammar", "gerund", "discussion"],
    mastered: false
  },
  {
    id: "2026-10-23-06",
    date: "2026-10-23",
    category: "Vocabulary",
    whatISaid: "I want to make my family happy by my cuisine.",
    correction: "I want to make my family happy with my cooking.",
    japanese: "自分の料理で家族を幸せにしたいです。",
    explanation:
      "家庭料理や手料理を指すときは、「cuisine（特定の国・地域の料理様式、例：Japanese cuisine）」ではなく「cooking」や「food」「dishes」を使うのが自然です。また、手段を表す前置詞は「with」が適しています。",
    examples: [
      "I love making my friends happy with my cooking.",
      "French cuisine is famous around the world."
    ],
    tags: ["vocabulary", "cooking", "preposition"],
    mastered: false
  },
  {
    id: "2026-10-23-05",
    date: "2026-10-23",
    category: "Grammar",
    whatISaid: "Cooking is taught by my mother.",
    correction: "My mother taught me how to cook.",
    japanese: "母が私に料理の仕方を教えてくれました。",
    explanation:
      "過去に母から教わったことなので、現在形の受動態（is taught）ではなく過去形を使います。また、「誰が誰に教えたか」を伝えるときは受動態より「My mother taught me how to cook.」と能動態にする方が自然です。",
    examples: [
      "My father taught me how to build plastic models.",
      "I learned how to knit from my mother when I was young."
    ],
    tags: ["grammar", "tense", "conversation"],
    mastered: false
  },
  {
    id: "2026-10-23-04",
    date: "2026-10-23",
    category: "Vocabulary",
    whatISaid: "Yes, I like handcraft.",
    correction: "Yes, I like arts and crafts.",
    japanese: "はい、手芸や工作が好きです。",
    explanation:
      "趣味としての「手芸・ハンドメイド・工作」の総称には、単数の「handcraft」より複数形の「crafts」や「arts and crafts」がよく使われます。",
    examples: [
      "I enjoy doing arts and crafts in my free time.",
      "She sells her handmade crafts online."
    ],
    tags: ["vocabulary", "hobby", "conversation"],
    mastered: false
  },
  {
    id: "2026-10-23-03",
    date: "2026-10-23",
    category: "Naturalness",
    whatISaid: "After looking at the art, I would hard working.",
    correction: "After looking at art, I feel motivated to work harder.",
    japanese: "美術作品を鑑賞したあとは、もっと仕事を頑張ろうという気持ちになります。",
    explanation:
      "「hard-working（勤勉な）」は形容詞なので「would」の後ろにそのまま置けません。「頑張ろうという気持ちになる」と言いたいときは「feel motivated to work harder」や「It motivates me to work harder.」と表現すると自然です。",
    examples: [
      "Visiting an art museum always motivates me to work harder.",
      "After taking a short break, I felt motivated to study again."
    ],
    tags: ["naturalness", "vocabulary", "hobby"],
    mastered: false
  },
  {
    id: "2026-10-23-02",
    date: "2026-10-23",
    category: "Vocabulary",
    whatISaid: "If the artist holds the exhibit, I want to go there.",
    correction: "If the artist holds an exhibition, I want to go.",
    japanese: "好きなアーティストが展覧会を開くときは行きたいです。",
    explanation:
      "「exhibit」は主に「展示品（個々の作品）」を指し、「展覧会・展示会（イベント全体）」を表すときは「exhibition」を使います。「go there」は文脈から場所が明らかな場合は「go」だけで自然です。",
    examples: [
      "My favorite artist is holding an exhibition in Tokyo next month.",
      "There were many rare exhibits at the museum."
    ],
    tags: ["vocabulary", "art", "hobby"],
    mastered: false
  },
  {
    id: "2026-10-23-01",
    date: "2026-10-23",
    category: "Vocabulary",
    whatISaid: "I like to go to the museum and watch the art.",
    correction: "I like to go to the museum and look at art.",
    japanese: "美術館に行ってアートを鑑賞するのが好きです。",
    explanation:
      "「watch」は映画やスポーツなど動きのあるものを注視するときに使い、絵画や彫刻など静止しているものを見るときは「look at」や「view」を使います。また、一般的な芸術・美術は不可算名詞なので「the art」ではなく「art」とします。",
    examples: [
      "I love spending my weekends looking at modern art.",
      "We went to the museum to view the new collection."
    ],
    tags: ["vocabulary", "art", "hobby"],
    mastered: false
  },
  {
    id: "2026-10-22-10",
    date: "2026-10-22",
    category: "Grammar",
    whatISaid: "Leave the food is a bad manner in Japan.",
    correction: "Leaving food on your plate is bad manners in Japan.",
    japanese: "お皿の食べ物を残すことは日本ではマナー違反です。",
    explanation:
      "動詞「leave」を主語にするときは動名詞「Leaving」にします。また、「礼儀作法・マナー」という意味では通常複数形の「bad manners」を使い、冠詞の「a」は付けません。",
    examples: [
      "It is considered bad manners to talk with your mouth full.",
      "Leaving food on your plate is frowned upon in many cultures."
    ],
    tags: ["grammar", "gerund", "culture"],
    mastered: false
  },
  {
    id: "2026-10-22-09",
    date: "2026-10-22",
    category: "Naturalness",
    whatISaid: "Explains feeling makes me relax.",
    correction: "Sharing my feelings makes me feel relaxed.",
    japanese: "自分の気持ちを共有するとリラックスできます。",
    explanation:
      "文の主語に動詞を置くときは動名詞（-ing）にします。また、気持ちを打ち明けるときは「explain（説明する）」より「share（共有する）」や「express（表現する）」が自然です。感情を表す「relaxed」と組み合わせて「makes me feel relaxed」または「helps me relax」と表現します。",
    examples: [
      "Sharing my feelings with a close friend always helps me relax.",
      "Expressing your emotions honestly can reduce stress."
    ],
    tags: ["naturalness", "gerund", "conversation"],
    mastered: false
  },
  {
    id: "2026-10-22-08",
    date: "2026-10-22",
    category: "Grammar",
    whatISaid: "When I annoyed, I talk to my friends or family.",
    correction: "When I get annoyed, I talk to my friends or family.",
    japanese: "イライラしたときは友達や家族と話します。",
    explanation:
      "「annoy」は「（人を）イライラさせる」という他動詞なので、「自分がイライラする」と言うときは「be annoyed」または「get annoyed」のように受動態（形容詞的用法）にします。「When I annoyed」だと「私が誰かをイライラさせたとき」という意味になってしまいます。",
    examples: [
      "When I get annoyed, I usually go for a walk to cool down.",
      "She was annoyed by the loud noise outside."
    ],
    tags: ["grammar", "emotion", "conversation"],
    mastered: false
  },
  {
    id: "2026-10-22-07",
    date: "2026-10-22",
    category: "Naturalness",
    whatISaid: "Waiting for the restaurant to eat.",
    correction: "Waiting for your food at a restaurant.",
    japanese: "レストランで料理を待つこと。",
    explanation:
      "「waiting for the restaurant」だと「レストランそのものを待っている」という意味になります。レストランで料理や順番を待つことを指す場合は、「waiting for your food at a restaurant」や「waiting for your order」と表現します。",
    examples: [
      "Waiting for your order when you are starving can be frustrating.",
      "People often get impatient while waiting for their food at a busy restaurant."
    ],
    tags: ["naturalness", "restaurant", "daily"],
    mastered: false
  },
  {
    id: "2026-10-22-06",
    date: "2026-10-22",
    category: "Preposition",
    whatISaid: "I usually listen Hatsune Miku Vocaloid.",
    correction: "I usually listen to Hatsune Miku and Vocaloid music.",
    japanese: "普段は初音ミクやボカロの音楽を聴きます。",
    explanation:
      "「listen」は自動詞なので、後ろに聴く対象を置くときは必ず前置詞「to」が必要です（「listen to + 名詞」）。",
    examples: [
      "I like to listen to music while commuting.",
      "What kind of music do you usually listen to?"
    ],
    tags: ["preposition", "music", "daily"],
    mastered: false
  },
  {
    id: "2026-10-22-05",
    date: "2026-10-22",
    category: "Grammar",
    whatISaid: "It tastes like Japanese, so I can enjoy to taste that food.",
    correction: "It tastes similar to Japanese food, so I really enjoy eating it.",
    japanese: "日本食に似た味がするので、とても美味しく食べられます。",
    explanation:
      "「enjoy」の後ろに動詞を続けるときは、不定詞（to 〜）ではなく動名詞（-ing）を使います。また、「tastes like Japanese」だけでは「日本語／日本人のような味がする」と聞こえるため、「similar to Japanese food（日本食に似ている）」のように「food」を補います。",
    examples: [
      "This dish tastes similar to Japanese curry.",
      "I really enjoy trying local food when I travel abroad."
    ],
    tags: ["grammar", "gerund", "food"],
    mastered: false
  },
  {
    id: "2026-10-22-04",
    date: "2026-10-22",
    category: "Grammar",
    whatISaid: "I enjoy and go travel with my friends.",
    correction: "I enjoy traveling with my friends.",
    japanese: "友達と旅行するのが好きです。",
    explanation:
      "「〜することを楽しむ」と言うときは「enjoy + 動名詞（-ing）」の形を使います。「enjoy and go travel」のように動詞を「and」で並べることはできません。",
    examples: [
      "I enjoy traveling to new countries with my friends.",
      "Do you enjoy traveling alone or in a group?"
    ],
    tags: ["grammar", "gerund", "travel"],
    mastered: false
  },
  {
    id: "2026-10-22-03",
    date: "2026-10-22",
    category: "Preposition",
    whatISaid: "Yes, so I do watch in a weekday.",
    correction: "Yes, I usually watch it on weekdays.",
    japanese: "はい、普段は平日に見ています。",
    explanation:
      "曜日や「平日（weekdays）」「週末（weekends）」など特定の日を表すときは、前置詞「in」ではなく「on」を使います。また、習慣として平日に見る場合は複数形の「on weekdays」が自然です。",
    examples: [
      "I'm too busy to cook on weekdays.",
      "She usually goes to the gym on weekdays after work."
    ],
    tags: ["preposition", "daily", "time"],
    mastered: false
  },
  {
    id: "2026-10-22-02",
    date: "2026-10-22",
    category: "Grammar",
    whatISaid: "Because it makes me fun to watch anime.",
    correction: "Because watching anime is fun.",
    japanese: "アニメを見るのが楽しいからです。",
    explanation:
      "「fun」は楽しいという性質を表す言葉であり、「happy」や「excited」のような人の感情を表す形容詞ではないため、「make me fun」という形にはできません。「〜するのは楽しい」と言うときは「Watching anime is fun.」や「It is fun to watch anime.」と表現します。",
    examples: [
      "It is fun to watch anime after work.",
      "Playing board games with friends is always fun."
    ],
    tags: ["grammar", "adjective", "conversation"],
    mastered: false
  },
  {
    id: "2026-10-22-01",
    date: "2026-10-22",
    category: "Vocabulary",
    whatISaid: "I don't know what to progress this material.",
    correction: "I don't know how to proceed with this material.",
    japanese: "この教材をどのように進めたらよいかわかりません。",
    explanation:
      "「どのように〜するか」は「what to」ではなく「how to」を使います。また、「progress」は「前進する・進歩する」という自動詞なので、「教材を進める」と言うときは「proceed with 〜」や「go through 〜」を使います。",
    examples: [
      "Could you tell me how to proceed with this task?",
      "Let's go through the material step by step."
    ],
    tags: ["vocabulary", "grammar", "lesson"],
    mastered: false
  }
];
