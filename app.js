'use strict';

// 日语示例均为虚构的口语练习素材，请在正式应聘时使用本人经历。
const stories = [
  {
    "id": "chrome",
    "title": "器材检索原型",
    "tag": "需求与设计",
    "fit": "虚构范例。适合练习如何发现需求、设定范围、请使用者试用原型。",
    "note": "选一次亲手做过的改动，解释改动前谁在哪里卡住，以及你怎么判断新方案有效。",
    "ja": "授業で、実習室の機材を探すための検索画面を作りました。初めて利用する人に試してもらうと、機材の正式名称が分からず、検索欄で手が止まりました。そこで「音を録る」「映像を映す」など、目的からも探せる画面を試作しました。もう一度同じ課題をお願いしたところ、機材名を入力せずに必要な品を見つけてもらえました。",
    "questions": [
      "最初に検索欄だけの画面を作ったのはなぜですか。",
      "用途を表す言葉はどのように選びましたか。",
      "一つの機材に複数の用途がある場合はどう表示しますか。"
    ]
  },
  {
    "id": "contest",
    "title": "校园休息地图",
    "tag": "项目推进",
    "fit": "虚构范例。适合回答如何管理范围、安排分工或调整交付内容。",
    "note": "把团队目标、个人职责和最后的成果分开讲，练习时换成自己真实做过的项目。",
    "ja": "学園祭の休憩マップを作るチームで、私は各会場の情報をまとめました。会場ごとに開く時間が違うので、当日の担当者に座席の有無と利用時間を確認しました。飲食店の情報も載せたいという声があり、二種類の地図を試しに印刷しました。皆で読みやすさを比べ、休憩場所を大きく示した地図と、飲食店の一覧を分けて配りました。",
    "questions": [
      "会場の担当者から返事がなかった場合、どう対応しますか。",
      "印刷した地図を見比べるとき、何を判断の基準にしましたか。",
      "当日、急に使えない会場が出たら、どう案内しますか。"
    ]
  },
  {
    "id": "research",
    "title": "导览图方向实验",
    "tag": "比较与验证",
    "fit": "虚构范例。适合介绍研究方法、观察指标以及样本局限。",
    "note": "交代比较时改变了什么、保持了什么以及记录了什么，尚未得出的结论要明确说明。",
    "ja": "建物の入口にある案内図の向きが、道の選び方にどう影響するかを調べています。表示の大きさと目印をそろえ、北を上にした地図と、入口から見て正面を上にした地図を用意しました。初めて建物を訪れた方にどちらか一方を見てもらい、最初の曲がり角で立ち止まったかを記録しています。今は結果を比べるためのデータを集めている段階です。",
    "questions": [
      "最初の曲がり角に注目した理由を教えていただけますか。",
      "立ち止まることと迷うことをどう区別しますか。",
      "予想とは逆の結果が出たら、次に何を調べますか。"
    ]
  },
  {
    "id": "service",
    "title": "借伞处的归还指引",
    "tag": "客户支持",
    "fit": "虚构范例。适合练习面对重复咨询时如何了解情况、改善现场说明。",
    "note": "从对方问的一句话开始，说明你如何定位障碍并检查说明是否真的有用。",
    "ja": "施設の受付で傘を貸し出していたとき、返却場所について何度も質問を受けました。利用者と一緒に出口まで歩いてみると、返却用の箱が柱の陰に隠れていました。責任者に相談して、出口の手前に矢印の付いた案内を置きました。その後は、案内を見て自分で返却場所まで進める方がいることを確認しました。",
    "questions": [
      "受付から出口まで歩いてみようと思ったきっかけは何ですか。",
      "箱を動かす方法と、案内を追加する方法をどう比較しますか。",
      "案内を置いても同じ質問が続いたら、次に何を試しますか。"
    ]
  },
  {
    "id": "dialogue",
    "title": "排练时间协调",
    "tag": "意见协调",
    "fit": "虚构范例。适合说明两个团队的优先事项不同时，怎样提出能落实的安排。",
    "note": "分别解释双方最在意的约束，并准备说明最终各自承担了什么。",
    "ja": "地域の発表会で、演奏の練習と照明の確認に同じ舞台が必要になりました。担当者に聞くと、演奏側は音の響きを確かめたい一方、照明側は出演者が立つ位置を知りたいとのことでした。そこで、最初に立ち位置を決めて印を付け、演奏中に照明担当者が客席から確認する流れを提案しました。両方の担当者の了解を得て、予定の時間内に確認を終えました。",
    "questions": [
      "それぞれの担当者に最初にどんな質問をしましたか。",
      "提案した手順に納得してもらうために、何を説明しましたか。",
      "両方の確認を同時に進められないときは、何を優先しますか。"
    ]
  }
];

const studyPrompts = [
  {
    "title": "求职标准",
    "hint": "想为谁解决哪类问题？写下一项不可缺少的工作内容，以及一个可从招聘资料中验证的条件。"
  },
  {
    "title": "公司与业务",
    "hint": "谁在使用，谁在付费？挑一个项目，记录客户原来的难点、企业承担的工作以及资料来源。"
  },
  {
    "title": "比较同业",
    "hint": "选择服务同类客户的另一家公司，比较产品、交付范围或支持方式，写下影响你选择的一个差异。"
  },
  {
    "title": "岗位与成长",
    "hint": "从岗位说明或员工访谈里找出新人最初交付什么、与谁合作、怎样获得反馈。未确认的内容留作面试问题。"
  },
  {
    "title": "个人证据",
    "hint": "选择一段自己做过的事，分别写下遇到的限制、你采取的行动、能证实的结果和可迁移的能力。"
  },
  {
    "title": "撰写 ES",
    "hint": "分别回答为什么选这家企业、入职后想做的第一项工作、希望逐步承担的职责。检查三个回答是否各有侧重。"
  },
  {
    "title": "近况与反问",
    "hint": "记录一条近期公告的日期和出处。说明它与目标岗位的关系，再准备一个公开材料尚未解答的问题。"
  }
];

const extraES = {};


// 本题库中的人物、回答和经历均为虚构示例。
const wordQA = [
  {
    "n": 1,
    "title": "自己紹介",
    "stamp": "范例",
    "prompt": "専攻と最近取り組んでいることを交えて、自己紹介をしていただけますか。",
    "answer": "本日はお時間をいただき、ありがとうございます。大学では情報デザインを学び、初めて訪れた人にも分かりやすい案内図について研究しています。学内の案内板を実際に使ってもらい、どこで道に迷うかを観察しています。本日はよろしくお願いいたします。"
  },
  {
    "n": 2,
    "title": "研究の進め方",
    "stamp": "范例",
    "prompt": "専門外の人にも伝わるように、研究の問いと調べ方を説明していただけますか。",
    "answer": "案内図の向きによって、進む方向の分かりやすさが変わるかを調べています。北を上にした地図と、見る人の正面を上にした地図を用意しました。今は、最初の曲がり角で立ち止まる人がどちらに多いかを記録しています。"
  },
  {
    "n": 3,
    "title": "強みと具体例",
    "stamp": "范例",
    "prompt": "周囲の役に立った経験から、ご自身の持ち味を一つ紹介してください。",
    "answer": "私の強みは、初めて作業をする人の視点で手順を見直せることです。実習室で機材の貸し出しを手伝ったとき、申込書にある機材名と棚の表示が違っていました。担当者に相談して同じ名前にそろえ、見本の写真も添えました。"
  },
  {
    "n": 4,
    "title": "改善したい習慣",
    "stamp": "范例",
    "prompt": "最近、ご自身の仕事の進め方で直そうとしている点はありますか。",
    "answer": "資料を作るとき、細かい配置が気になって全体の確認が遅れることがあります。今はまず紙に見出しだけを書き、伝えたいことが順番に並んでいるかを確認します。レイアウトを整えるのは、その後にしています。"
  },
  {
    "n": 5,
    "title": "学生時代のチーム活動",
    "stamp": "范例",
    "prompt": "学生生活で力を注いだ共同プロジェクトについて、ご自身の役割を中心にお話しください。",
    "answer": "学園祭で、来場者が使える休憩場所を紹介する地図を作りました。私は掲載内容の取りまとめ役でした。各会場を回って、座席の有無と利用できる時間を担当者に確認し、当日配る地図にまとめました。"
  },
  {
    "n": 6,
    "title": "意見が分かれた場面",
    "stamp": "范例",
    "prompt": "その地図に何を載せるか、チームで意見が分かれた場面はありましたか。",
    "answer": "飲食店の情報も入れたいという意見がありました。私は文字の小ささが気になり、情報量の違う地図を二種類印刷しました。実際に手に取って見比べた結果、地図には休憩場所を大きく示し、飲食店は別の一覧で案内することに決めました。"
  },
  {
    "n": 7,
    "title": "次に変えたい点",
    "stamp": "范例",
    "prompt": "来年も同じ企画を担当するなら、準備のどの部分から見直しますか。",
    "answer": "次は、印刷前に会場を知らない人に地図を渡して、休憩場所まで歩いてもらいたいです。今回は作り手だけで内容を確認しました。初めて来た人が迷う場所を見つけて、必要な目印を追加したいです。"
  },
  {
    "n": 8,
    "title": "協力して進めた工夫",
    "stamp": "范例",
    "prompt": "仲間と作業を引き継ぎながら、一つの目標を達成した例を聞かせてください。",
    "answer": "地域の花壇を仲間と交代で管理しました。雨の翌日に水やりが必要か分からなかったので、当番が土の状態を写真に撮り、次の人にひと言添えて送ることにしました。交代の日も様子が分かり、春の開花まで世話を続けられました。"
  },
  {
    "n": 9,
    "title": "壁を乗り越えた工夫",
    "stamp": "范例",
    "prompt": "当初のやり方が通用せず、ご自身の工夫で状況を変えた経験はありますか。",
    "answer": "初めて大勢の前で発表したとき、原稿の途中で読む場所を見失いました。次の発表では、写真ごとに伝えたいことを一言だけカードに書きました。カードを手掛かりに自分の言葉で話すと、聞き手の様子にも目を向けられました。"
  },
  {
    "n": 10,
    "title": "失敗と再発防止",
    "stamp": "范例",
    "prompt": "今でも覚えている失敗と、その後変えた行動を教えていただけますか。",
    "answer": "演奏会の練習室を予約した際、日付を一週間間違え、仲間に移動をお願いしたことがあります。それ以来、予約完了の画面を開いたまま、予定表と日付、曜日、場所を照らし合わせてから皆に連絡しています。"
  },
  {
    "n": 11,
    "title": "周囲から見た自分",
    "stamp": "范例",
    "prompt": "一緒に活動した人があなたを紹介するとしたら、どんな言葉を使うと思いますか。",
    "answer": "友人からは「準備を楽しむ人」と言われます。皆で遠足に行く前、雨が降った場合の過ごし方を調べ、駅の近くで立ち寄れる場所を地図に書き込みました。当日は雨でしたが、その地図を広げて行き先を選べました。"
  },
  {
    "n": 12,
    "title": "努力を続ける方法",
    "stamp": "范例",
    "prompt": "成果がなかなか見えない時期にも、練習を続けられた理由を教えてください。",
    "answer": "ギターで一曲通して弾けず、練習がつらくなったことがあります。そこで難しい部分を短く区切り、毎週同じ箇所を録音しました。先週止まったところを今週は弾けたと分かると、次の部分も練習しようと思えました。"
  },
  {
    "n": 13,
    "title": "異なる価値観との向き合い方",
    "stamp": "范例",
    "prompt": "大切にしていることが違う相手と、どのように折り合いをつけますか。",
    "answer": "お互いに譲れない点を一つずつ聞きます。旅行の計画で、友人はできるだけ多くの場所を回りたいと言い、私は一か所でゆっくりしたいと思っていました。そこで、午前中は一緒に観光し、午後は自由に過ごすことにしました。"
  },
  {
    "n": 14,
    "title": "先輩への相談",
    "stamp": "范例",
    "prompt": "経験の長い先輩に相談する際、どのような準備をしますか。",
    "answer": "先に自分で試したことと、判断に迷っている点を分けておきます。先輩の都合を確認してから、まず相談したいことを短く伝えます。最後に自分が次にすることをお話しして、認識が合っているかを確認します。"
  },
  {
    "n": 15,
    "title": "協働の難しさ",
    "stamp": "范例",
    "prompt": "どんな状況で相手とペースを合わせにくいと感じますか。",
    "answer": "予定の変更が口頭だけで伝わると、欠席した人と情報に差が出て、作業を合わせにくいと感じます。そういうときは、私から変更点を共有の予定表に書き込み、関係する人に見てもらうようにしています。"
  },
  {
    "n": 16,
    "title": "まとめ役としての行動",
    "stamp": "范例",
    "prompt": "初めて顔を合わせる人たちのまとめ役になったら、何から始めますか。",
    "answer": "まず全員に、今回挑戦したいことと、手助けが必要なことを一つずつ挙げてもらいます。その内容をもとに作業を分け、最初にどこまで進めて集まるかを決めます。作業が始まったら負担の偏りも確認したいです。"
  },
  {
    "n": 17,
    "title": "働く立場への変化",
    "stamp": "范例",
    "prompt": "学校での課題と、仕事として依頼を受ける場合の違いをどう捉えていますか。",
    "answer": "仕事では、成果物を受け取る人がそれを使って何をするかまで考える必要があると思います。例えば一覧表を作るなら、見る人が探したい項目や更新の頻度を先に聞き、渡した後も使いやすい形にします。"
  },
  {
    "n": 18,
    "title": "来日のきっかけ",
    "stamp": "范例",
    "prompt": "日本で学ぶという選択に至った経緯をお聞かせください。",
    "answer": "旅行中、駅の案内板を見て、色や番号だけでも乗り換え先を探せることに興味を持ちました。普段の生活でこうした表示がどう使われるのかを調べたくなり、日本で情報デザインを学ぶことにしました。"
  },
  {
    "n": 19,
    "title": "進学先を決めたポイント",
    "stamp": "范例",
    "prompt": "学校を選ぶとき、どのような学び方ができることを重視しましたか。",
    "answer": "教室で作ったものを実際の利用者に試してもらえることを重視しました。進学先を調べる中で、地域の施設と協力して案内表示を作り直す授業を知り、制作と検証の両方を経験できる点にひかれました。"
  },
  {
    "n": 20,
    "title": "日本を働く場所に選ぶ理由",
    "stamp": "范例",
    "prompt": "卒業後の仕事の場として、日本にどんな魅力を感じていますか。",
    "answer": "日本で学ぶ中で、同じ手続きでも、案内の言葉によって戸惑う人がいることに気づきました。日本語で利用者の話を直接聞き、暮らしに身近なサービスを、初めて使う人にも分かりやすくする仕事に取り組みたいです。"
  },
  {
    "n": 21,
    "title": "目指す社会人像",
    "stamp": "范例",
    "prompt": "仕事をするうえで、どのような人として信頼されたいですか。",
    "answer": "分からないことを安心して相談できる人になりたいです。実習で先輩が、私がどこまで試したかを聞いてから一緒に手順をたどってくれました。私も、相手が自分で次の一歩を選べるように支えたいです。"
  },
  {
    "n": 22,
    "title": "内定先を選ぶ基準",
    "stamp": "范例",
    "prompt": "魅力を感じる職場が二つあったら、最後に何を比べますか。",
    "answer": "若手のうちから、自分が携わった仕事への反応を利用者から聞けるかを比べます。作ったものが実際にどう役立ったかを知り、次の仕事で改善できる環境を選びたいからです。"
  },
  {
    "n": 23,
    "title": "いつか実現したいこと",
    "stamp": "范例",
    "prompt": "将来、ご自身の仕事を通じてどんな変化を生み出したいですか。",
    "answer": "初めて訪れた街でも、行きたい場所まで安心して移動できるようにしたいです。例えば、車いすを使う方やベビーカーを押す方が、出発前に段差の少ない経路を選べる案内づくりに関心があります。"
  },
  {
    "n": 24,
    "title": "就職活動で大切にすること",
    "stamp": "范例",
    "prompt": "応募先を探す段階で、外せない条件を教えていただけますか。",
    "answer": "私が重視するのは、利用者の行動を観察できることと、サービスを公開した後も改善に関われることです。案内図の研究を通じて、自分の予想と実際の使われ方が違うことに面白さを感じたからです。"
  },
  {
    "n": 25,
    "title": "ITに関心を持ったきっかけ",
    "stamp": "范例",
    "prompt": "数ある業界の中で、ITの仕事に関心を持ったきっかけは何ですか。",
    "answer": "授業で、貸し出し用の機材を探せる検索画面を試作したことがきっかけです。機材名を知らない人にも使えるように、用途から選べるようにしました。利用者の声を聞いて機能を変え、すぐに試せる点に魅力を感じました。"
  },
  {
    "n": 26,
    "title": "最初に挑戦したい仕事",
    "stamp": "范例",
    "prompt": "入社して最初に担当してみたい業務と、その理由をお聞かせください。",
    "answer": "まずは、利用者から寄せられる問い合わせの整理に携わりたいです。画面を作る側からは気づきにくい迷いどころを知りたいからです。どの画面で何に迷ったのかを確かめ、似た質問をまとめます。そのうえで、先輩に相談しながら案内文を一つ改善してみたいです。"
  },
  {
    "n": 27,
    "title": "これからの成長計画",
    "stamp": "范例",
    "prompt": "将来、任される仕事の幅をどのように広げたいですか。",
    "answer": "まずは一つの画面について、利用者の困りごとを調べ、改善案を試すところまで担当できるようになりたいです。次に、複数の画面を通した使いやすさを考え、将来は企画から公開後の検証までチームで進められるようになりたいです。"
  }
];


// 本题库中的人物、回答和经历均为虚构示例。
const oralMeta = [
  {
    "cue": [
      "情報デザイン",
      "初めて来た人の視点",
      "案内板の使い方を観察"
    ],
    "follow": "そのテーマに興味を持ったきっかけを教えていただけますか。",
    "tip": "这里和后续各题均为虚构范例，练习时用自己的专业和近期活动做简短开场。"
  },
  {
    "cue": [
      "案内図の向き",
      "北と正面の比較",
      "曲がり角での行動"
    ],
    "follow": "地図の向き以外の条件は、どのようにそろえていますか。",
    "tip": "用一句话交代研究问题，再说如何比较和记录，进行中的研究要保留时态。"
  },
  {
    "cue": [
      "初めて使う人の視点",
      "機材名と棚の表示",
      "名称の統一と写真"
    ],
    "follow": "表示を変えた後、分かりやすくなったかをどう確かめますか。",
    "tip": "先说能力，再给出一个可观察的问题和你亲手做的改动。"
  },
  {
    "cue": [
      "配置に時間をかけすぎる",
      "先に見出しを書く",
      "順序の確認後に整える"
    ],
    "follow": "急ぎの依頼だったら、どの段階で一度相手に見せますか。",
    "tip": "说明这个习惯造成的具体影响，并用当前的做事顺序展示改善办法。"
  },
  {
    "cue": [
      "学園祭の休憩マップ",
      "掲載内容の取りまとめ",
      "座席と利用時間の確認"
    ],
    "follow": "休憩場所を地図に載せようと思ったきっかけは何ですか。",
    "tip": "第 5 至 7 题沿用同一段虚构团队项目，先交代共同产出，再说个人负责的部分。"
  },
  {
    "cue": [
      "飲食店も載せたい",
      "二種類を印刷して比較",
      "飲食店は別の一覧へ"
    ],
    "follow": "飲食店の情報を入れたかった方は、どんな点を重視していましたか。",
    "tip": "延续上一题的角色，解释各方案的取舍以及团队依据什么作出决定。"
  },
  {
    "cue": [
      "今回は作り手だけで確認",
      "初めて来た人に試してもらう",
      "迷う場所に目印を追加"
    ],
    "follow": "印刷まで時間がない場合、どの経路から試してもらいますか。",
    "tip": "区分这次实际做过的检查和下次希望增加的验证，避免把设想说成成果。"
  },
  {
    "cue": [
      "花壇の当番",
      "土の状態を写真で共有",
      "春まで世話を続ける"
    ],
    "follow": "写真だけで判断しにくいときは、何を書き添えましたか。",
    "tip": "选一个交接容易出错的瞬间，说明双方各做了什么。"
  },
  {
    "cue": [
      "原稿の途中で迷う",
      "写真ごとに一言",
      "聞き手の様子を見る"
    ],
    "follow": "カードに残す言葉と省く言葉は、どんな基準で選びましたか。",
    "tip": "用改变前后可观察到的差异说明方法为何有用。"
  },
  {
    "cue": [
      "練習室の予約ミス",
      "仲間に移動を依頼",
      "完了画面と予定表を照合"
    ],
    "follow": "間違いに気づいた直後、最初に何をしましたか。",
    "tip": "承认具体失误及影响，结尾说出能执行的复查步骤。"
  },
  {
    "cue": [
      "準備を楽しむ人",
      "雨の日の候補",
      "地図から行き先を選ぶ"
    ],
    "follow": "予定を立てるとき、仲間の希望をどのように取り入れていますか。",
    "tip": "引用一句确实听过的评价，选一件能解释这句评价的小事。"
  },
  {
    "cue": [
      "難しい部分を区切る",
      "同じ箇所を毎週録音",
      "前の週と聴き比べる"
    ],
    "follow": "聴き比べても変化がなかった週には、何を試しますか。",
    "tip": "说明你如何发现小进步，以及它怎样影响下一步安排。"
  },
  {
    "cue": [
      "譲れない点を聞く",
      "訪問先の数と滞在時間",
      "一緒に過ごす時間と自由時間"
    ],
    "follow": "一緒に過ごす時間をどのように決めたのですか。",
    "tip": "先把双方各自重视的事情说清楚，再给出一个能实际执行的安排。"
  },
  {
    "cue": [
      "試したことと迷う点",
      "先輩の都合を確認",
      "次の行動を伝える"
    ],
    "follow": "先輩がお忙しそうなとき、最初にどのように声をかけますか。",
    "tip": "练一句具体的开场白，让对方知道想请教什么以及需要多少时间。"
  },
  {
    "cue": [
      "口頭だけの予定変更",
      "欠席者との情報の差",
      "共有の予定表に記入"
    ],
    "follow": "予定表を見ていない方がいたら、どんな方法で連絡しますか。",
    "tip": "聚焦合作受到影响的具体环节，补充自己可以主动做的动作。"
  },
  {
    "cue": [
      "挑戦したいこと",
      "必要な手助け",
      "最初の確認日を決める"
    ],
    "follow": "同じ役割を希望する人が複数いた場合はどうしますか。",
    "tip": "说清第一次分工和随后检查负担的时间点，保留假设语气。"
  },
  {
    "cue": [
      "受け取る人の目的",
      "探したい項目",
      "更新しやすい一覧表"
    ],
    "follow": "一覧表を渡した後、役に立っているかをどう確かめますか。",
    "tip": "用一项普通任务展示对交付责任的理解，避免把学生和职场绝对化。"
  },
  {
    "cue": [
      "駅での乗り換え",
      "色と番号の案内",
      "日常の表示を調べる"
    ],
    "follow": "日本で暮らし始めてから、新たに気になった表示はありますか。",
    "tip": "这一题讲求学地点的选择过程，把就业动机留给后面的题目。"
  },
  {
    "cue": [
      "利用者に試してもらう",
      "地域の施設と連携",
      "制作と検証の両方"
    ],
    "follow": "入学後、想像していた学び方と違った点はありましたか。",
    "tip": "用一门课或一项实践安排解释选择标准，学校资料和本人经历要分开。"
  },
  {
    "cue": [
      "手続きでの戸惑い",
      "日本語で直接聞く",
      "初めてでも使えるサービス"
    ],
    "follow": "特に関わりたい身近なサービスを一つ挙げていただけますか。",
    "tip": "说明在当地观察到的需求、想服务的人以及希望承担的工作。"
  },
  {
    "cue": [
      "安心して相談できる人",
      "試した手順をたどる",
      "相手の次の一歩を支える"
    ],
    "follow": "相手が質問しにくそうにしていたら、どう接しますか。",
    "tip": "用自己见过的一次具体行为解释理想形象。"
  },
  {
    "cue": [
      "若手の担当範囲",
      "利用者の反応",
      "次の仕事で改善する"
    ],
    "follow": "その機会があるか、社員の方にどのような質問をしますか。",
    "tip": "只选一个能影响最终选择的标准，再把它变成可向员工核实的问题。"
  },
  {
    "cue": [
      "初めて訪れる街",
      "移動の負担",
      "段差の少ない経路"
    ],
    "follow": "案内を作る前に、利用する方に何を聞いてみたいですか。",
    "tip": "从一个具体使用者的处境出发，区分未来愿景和已有成果。"
  },
  {
    "cue": [
      "利用者の行動を観察",
      "公開後も改善に関わる",
      "予想と使われ方の違い"
    ],
    "follow": "募集要項のどんな記述に、その条件が表れていると感じますか。",
    "tip": "用真实体验解释筛选岗位的条件，并准备对应的岗位证据。"
  },
  {
    "cue": [
      "機材の検索画面",
      "用途から選ぶ",
      "機能を変えて試す"
    ],
    "follow": "試作した画面を使ってもらったとき、どんな反応がありましたか。",
    "tip": "讲清促使自己选择这个行业的具体体验，区分原型和正式上线的产品。"
  },
  {
    "cue": [
      "問い合わせの整理",
      "迷った画面を確かめる",
      "案内文を一つ改善"
    ],
    "follow": "改善する案内文の優先順位をどう決めますか。",
    "tip": "选一个新人可能承担的具体任务，写清对象、步骤和预期产出。"
  },
  {
    "cue": [
      "一画面の改善を担当",
      "一連の操作を見直す",
      "企画から公開後の検証まで"
    ],
    "follow": "次の段階に進むために、今から身につけたい力は何ですか。",
    "tip": "用责任范围的变化说明成长顺序，给出下一阶段可观察的目标。"
  }
];


const stages=['企业研究','资格确认','ES 撰写','待提交','已投递','笔试中','面试中','内定','暂缓','已结束'];
const formatTitles=['当社を選ぶ理由・志望動機','入社してやりたいこと','キャリアプラン'];
const formES=()=>formatTitles.map((title,i)=>({title,min:0,max:[400,200,300][i],text:'',history:[]}));
const baseAxis='';
const keyID=()=>crypto.randomUUID();

// 仅用于首次体验。日期按创建手帖时的日本日历日推算。
const seeds=[
 {
  id:'demo-tech',name:'A社・予約システム（示例）',role:'システムエンジニア',stage:2,
  story:'chrome',group:'新卒採用',
  note:'虚构场景。为公共设施开发预约系统，负责从申请到取消的操作流程。',
  tip:'从预约变更说起。用户最担心什么？怎样让用户在改期后确认原来的预约已取消？',
  study:['','面向公共设施的预约系统。使用者需要及时看到变更结果，管理方需要准确的空位信息。','','新人先负责预约变更功能的测试，再参与需求讨论。','','志望动机写选择这项业务的原因，入社目标写一次具体的测试。',''],
  drafts:[
   '公共施設の予約をもっと手軽に変更できるようにしたいと考え、貴社を志望します。利用者向けの予約画面と施設側の管理画面を一緒に開発している点に魅力を感じました。利用者が予定を変更した際に、施設側の空き状況にもすぐに反映される仕組みをつくりたいです。',
   'まずは予約変更のテストを担当したいです。変更の途中で通信が切れた場合も、どの予約が有効かを利用者と施設の双方が確認できるか検証します。'
  ],
  dates:[['ES 提交',2,'14:00'],['第二轮 ES',9,'14:00',true]]
 },
 {
  id:'demo-sales',name:'B社・文具商社（示例）',role:'法人営業',stage:6,
  story:'dialogue',group:'新卒採用',
  note:'虚构场景。为企业提供办公用品采购服务。面试前准备一次客户访谈的开场提问。',
  tip:'想一想采购负责人和实际使用者分别在意什么，再用一个问题确认你的判断。',
  study:['','企业客户希望减少临时补货。先了解消耗量、订货频率和仓储限制。','','','','',''],
  drafts:[
   '文具を必要なときにすぐ使える職場を増やしたいです。貴社では商品の販売に加え、お客様と一緒に補充の方法まで考えられる点に魅力を感じています。',
   '発注を担当する方と、実際に文具を使う方の両方に話を伺いたいです。よく不足する商品から補充の頻度を見直し、急な発注が減ったかを確かめます。',
   'まずは先輩の商談に同行し、お客様の困りごとを聞き出す質問の仕方を学びます。将来は複数の拠点を持つお客様に対し、拠点ごとの使用量に合った納品計画を提案できる営業担当者を目指します。'
  ],
  dates:[['一次面试',5,'10:30']]
 },
 {
  id:'demo-design',name:'C社・デザイン（示例）',role:'UI/UXデザイナー',stage:0,
  story:'research',group:'会社説明会',
  note:'虚构场景。设计团队为博物馆制作数字导览。准备在说明会上了解新人如何参与访客调研。',
  tip:'选一项参观任务，例如找到下一件展品。说明如何观察访客在哪里迷路，以及会试验哪种指引。',
  study:['','','','','','',''],drafts:[],
  dates:[['说明会报名',8,'17:00']]
 }
];

function fresh(){
 const start=Date.now()+9*3600000;
 const day=offset=>new Date(start+offset*86400000).toISOString().slice(0,10);
 const jobs=seeds.map(({study,drafts,dates,...company})=>({
  ...company,url:'',links:[],ask:'',study:[...study],
  es:formES().map((q,i)=>({...q,text:drafts[i]||''})),
  dates:dates.map(([title,offset,time,alt=false])=>({
   id:keyID(),title,at:day(offset)+'T'+time,source:'虚构示例',url:'',alt,done:false
  }))
 }));
 const tasks=[
  ['补写职业规划，检查 ES 字数','demo-tech','es',0],
  ['练习用日语说明如何了解客户需求','demo-sales','oral',0],
  ['整理说明会上想问的问题','demo-design','study',1]
 ].map(([title,job,action,offset])=>({id:keyID(),title,job,action,done:false,due:day(offset),planKey:''}));
 return {version:2,speaking:{},lastOral:1,profile:{name:'同学',axis:baseAxis,bio:''},jobs,tasks,notes:{}};
}


// Only a validated subset of the file is used. Imported data stays in browser storage.
const sampleStories=stories.slice(), sampleQuestions=wordQA.slice(), sampleHints=oralMeta.slice();
const KEY='shukatsu.public.notebook.v1';
let temporary=false;
const storeDB=()=>temporary?sessionStorage:localStorage;
function checkLibrary(lib){
 const ensure=ok=>{if(!ok)throw Error('资料包的题库或经历格式有误，请从本机版重新导出。')};
 function group(items,n,parse){ensure(Array.isArray(items)&&items.length===n);return items.map(parse)}
 function pick(o,keys){
  ensure(o&&typeof o==='object'&&!Array.isArray(o));
  return Object.fromEntries(keys.split(' ').map(k=>{ensure(typeof o[k]==='string');return [k,o[k]]}))
 }
 const three=items=>group(items,3,v=>{ensure(typeof v==='string');return v});
 const ids=new Set();
 const experience=group(lib.stories,5,r=>{
  const s=pick(r,'id title tag fit note ja');
  ensure(/^[a-z][a-z0-9-]{0,30}$/.test(s.id)&&!ids.has(s.id));ids.add(s.id);
  return {...s,questions:three(r.questions)}
 });
 ensure(ids.has('chrome'));
 const answers=group(lib.wordQA,27,(q,i)=>{
  const text=pick(q,'title stamp prompt answer');ensure(q.n===i+1);
  return {n:q.n,...text}
 });
 const tips=group(lib.oralMeta,27,q=>({...pick(q,'tip follow'),cue:three(q.cue)}));
 return {stories:experience,wordQA:answers,oralMeta:tips}
}
function setLibrary(lib){
 stories.splice(0,stories.length,...(lib?.stories||sampleStories));
 wordQA.splice(0,wordQA.length,...(lib?.wordQA||sampleQuestions));
 oralMeta.splice(0,oralMeta.length,...(lib?.oralMeta||sampleHints));
}
function portableBar(){
 const demo=db.jobs.some(j=>seeds.some(s=>s.id===j.id));
 const label=temporary?'临时手帖':demo?'示例手帖':'我的手帖';
 const tip=temporary?'仅本标签页使用，关闭前请导出备份。':demo?'示例企业、日程和面试回答均为虚构。':db.library?'个人题库已导入，资料保存在当前浏览器。':'投递记录保存在当前浏览器，题库内含虚构示例。';
 return `<section class="portableBar" aria-label="本机资料"><div><b>${label}</b><span>${tip}</span></div><div class="row">
 ${temporary?btn('backup',ic('download',16)+'导出备份','text')+btn('exitTemporary','退出临时手帖','sub compact'):btn('import',ic('upload',16)+'导入本机资料','text')+(demo?btn('blank','从空白开始','sub compact'):btn('backup','导出备份','sub compact'))}</div></section>`
}
function privateControls(){
 return `<small>${temporary?'当前仅在本标签页临时使用，退出或关闭前请导出备份。':'内容保存在当前浏览器。可导入手帖备份或本机版导出的网页版资料包。'} 备份为明文 JSON，请妥善保管。请自行核对最新选考日期。</small>
 <div class="row">${temporary?btn('exitTemporary','退出临时手帖','text'):btn('blank','清空此浏览器中的手帖','text')}</div>`
}
function exitTemporary(){
 ask('退出临时手帖？','请先导出需要保留的修改。退出将清除此标签页的临时记录，并返回原手帖。',()=>{
  try{sessionStorage.removeItem(KEY);sessionStorage.removeItem(deepBank.key);location.reload()}catch{toast('无法清理临时记录，请检查浏览器设置。')}
 },'确认退出')
}
function startBlank(){
 ask('从空白开始？','当前浏览器中的手帖将被清空，包括资料、企业、待办、练习记录与深挖题库。请先导出手帖和独立的深挖题库。空白手帖仍可使用 27 道虚构示例题。',()=>{
   try{
    if(temporary||localStorage.getItem(KEY)!==saved||conflict)return toast('当前手帖已更新，请刷新后重试。');
    localStorage.setItem(KEY,JSON.stringify({...fresh(),jobs:[],tasks:[]}));localStorage.removeItem(deepBank.key);location.reload()
   }catch{toast('未能写入，请检查浏览器设置。')}
 },'清空并开始')
}
async function restoreFile(file){
 if(!file)return;
 try{
  if(file.size>5*1024*1024)throw Error('文件超过 5 MB，请选择手帖导出的 JSON 文件。');
  const next=checkBackup(JSON.parse(await file.text()));
  const prior=localStorage.getItem(KEY),priorTab=sessionStorage.getItem(KEY);
  const describe=()=>`将载入 ${next.jobs.length} 条投递记录、${next.jobs.filter(j=>j.persona).length} 份企业人物像（${next.jobs.reduce((n,j)=>n+(j.persona?.samples?.length||0),0)} 个品质示例）、${next.tasks.length} 条待办、${next.jobs.reduce((sum,j)=>sum+j.es.length,0)} 道 ES 题，以及${next.library?'资料包中的 27 道口语题和 5 组经历':'手帖自带的示例题库'}。`;
  const label=next.library?'个人资料包':'手帖备份';
  dialog('导入本机资料',`<div class="importPreview"><b>${label}</b><p>${describe()}</p><p>文件在浏览器内读取，不会随导入上传到 GitHub。默认仅在此标签页使用，退出前请导出修改。${temporary?'当前临时手帖会被替换并下载备份。':'已有长期记录将保留。'}</p>
  <label><input type="checkbox" name="remember"> 长期保存在此浏览器</label>
  <small>勾选后将替换此浏览器中的原手帖，原记录会先下载为备份。同一网站域名下的其他页面可能访问浏览器存储，请只在自己的设备和可信网站使用。</small></div>`,form=>{
   try{
    if(prior!==localStorage.getItem(KEY)||priorTab!==sessionStorage.getItem(KEY)||conflict)return toast('记录已变化或暂不可用，请备份并刷新后重试。');
    const keep=!!form.remember;
    const text=JSON.stringify(next);
    if(priorTab)dl('临时手帖-'+today()+'.json',priorTab,'application/json');
    if(keep&&prior)dl('原手帖-'+today()+'.json',prior,'application/json');
    (keep?localStorage:sessionStorage).setItem(KEY,text);
    sessionStorage.removeItem(deepBank.key);
    if(keep)sessionStorage.removeItem(KEY);
    location.reload()
   }catch{toast('浏览器存储不可用或空间不足，请检查浏览器设置。')}
  },'确认导入')
 }catch(e){toast(e instanceof SyntaxError?'文件无法解析，请选择手帖导出的 JSON。':e.message)}
}


// Project an imported JSON backup onto the local schema before replacing any live data.
function checkBackup(input) {
  function expect(test, field) {
    if (!test) throw new Error('备份中的' + field + '格式有误，请检查文件。');
  }
  function record(x, field) {
    expect(x !== null && typeof x === 'object' && !Array.isArray(x), field);
    return x;
  }
  function list(x, field) {
    expect(Array.isArray(x), field);
    return x;
  }
  function str(x, field) {
    expect(typeof x === 'string', field);
    return x;
  }
  function flag(x) {
    expect(typeof x === 'boolean', '勾选状态');
    return x;
  }
  function url(x, httpsOnly = false) {
    if (x === '' && !httpsOnly) return x;
    const s = str(x, '链接').trim();
    let parsed;
    try { parsed = new URL(s); } catch {}
    expect(/^https?:\/\//i.test(s) && parsed && !parsed.username && !parsed.password &&
      (!httpsOnly || parsed.protocol === 'https:') && !/[\u0000-\u001F\u007F]/.test(s), '链接');
    return s;
  }
  const jobIDs = new Set(), eventIDs = new Set(), taskIDs = new Set();
  const library=input?.library==null?null:checkLibrary(input.library);
  const storyIDs=(library?.stories||sampleStories).map(s=>s.id);
  function unique(x, seen) {
    const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
    expect(typeof x === 'string' && (uuid.test(x) || (seen === jobIDs && /^[a-z][a-z0-9-]*$/.test(x))) &&
      !seen.has(x), '记录编号');
    seen.add(x);
    return x;
  }
  function readPersona(p) {
    record(p, '人物像');
    expect(Object.hasOwn(personaKinds, p.kind) && typeof p.kind==='string', '人物像依据');
    expect(typeof p.date==='string' && isJSTMinute(p.date+'T12:00'), '人物像日期');
    const traits=list(p.traits,'品质关键词').map(t=>str(t,'品质关键词').trim());
    expect(traits.length>0 && traits.length<=8 && traits.every(Boolean), '品质关键词');
    const sources=list(p.sources,'人物像出处').map(s=>{
      record(s, '人物像出处');
      return {title:str(s.title,'来源名称'),url:url(s.url,true),evidence:str(s.evidence,'原文摘录')};
    });
    expect(sources.length || ['unknown','manual'].includes(p.kind), '人物像出处');
    const examples={};
    if(p.samples!=null){
      const used=new Set();
      examples.samples=list(p.samples,'日语示例').map(s=>{
        record(s,'示例');
        expect(traits.includes(s.trait)&&!used.has(s.trait)&&typeof s.ja==='string'&&s.ja.trim(),'品质示例');
        used.add(s.trait);return {trait:s.trait,ja:s.ja};
      });
    }
    return {...examples,date:p.date,kind:p.kind,traits,summary:str(p.summary,'人物像解读'),
      example:str(p.example,'面试建议'),question:str(p.question,'模拟追问'),sources};
  }
  function readDate(d) {
    record(d, '日程');
    expect(isEventAt(d.at), '日本日期或时间');
    return {
      id: unique(d.id, eventIDs), title: str(d.title, '日程标题'), at: d.at,
      source: str(d.source, '日程来源'), url: url(d.url), alt: flag(d.alt), done: flag(d.done)
    };
  }
  function readES(q) {
    record(q, 'ES 题目');
    expect(Number.isSafeInteger(q.min) && Number.isSafeInteger(q.max) &&
      q.min >= 0 && q.max >= q.min && q.max > 0, 'ES 字数范围');
    return {
      title: str(q.title, 'ES 题目'), min: q.min, max: q.max, text: str(q.text, 'ES 正文'),
      history: list(q.history, 'ES 版本').map(h => {
        record(h, 'ES 版本');
        return {label: str(h.label, '版本名'), text: str(h.text, '历史正文')};
      })
    };
  }
  record(input, '文件');
  if (![1,2].includes(input.version)) throw new Error('不支持此备份版本，请选择本手帖导出的 JSON 文件。');
  const p = record(input.profile, '个人资料');
  const profile = {name: str(p.name, '姓名'), axis: str(p.axis, '求职方向'), bio: str(p.bio, '个人简介')};
  const plan={};
  const validDate=s=>typeof s==='string'&&isJSTMinute(s+'T12:00');
  if(input.weekly!=null){
    const {start,min,stretch,base}=record(input.weekly,'周目标');
    expect(validDate(start)&&weekMonday(start)===start,'周目标起始日');
    expect([min,stretch,base].every(v=>Number.isInteger(v)&&v>=1&&v<=999)&&stretch>=min,'周目标');
    plan.weekly={start,min,stretch,base};
  }
  const jobs = list(input.jobs, '企业列表').map(j => {
    record(j, '企业');
    const log={};
    if(j.appliedOn!=null){
      expect(validDate(j.appliedOn),'正式投递日期');log.appliedOn=j.appliedOn;
    }
    if(j.weeklyPick!=null){
      const {rank,action,verify}=record(j.weeklyPick,'候选计划');
      expect(Number.isSafeInteger(rank)&&rank>=1,'候选顺位');
      log.weeklyPick={rank,action:str(action,'候选行动'),verify:flag(verify,'须核实')};
    }
    expect(Number.isInteger(j.stage) && j.stage >= 0 && j.stage < stages.length, '选考阶段');
    if(!storyIDs.includes(j.story))throw Error('此备份未包含对应的经历素材，请在本机版「资料与备份」中选择「导出网页版资料包」。');
    return {
      ...log,id: unique(j.id, jobIDs), name: str(j.name, '企业名称'), role: str(j.role, '岗位'),
      stage: j.stage, story: j.story, group: str(j.group, '招聘渠道'), url: url(j.url),
      links: list(j.links, '参考链接').map(pair => {
        expect(Array.isArray(pair) && pair.length === 2, '参考链接');
        return [str(pair[0], '链接名称'), url(pair[1], true)];
      }),
      note: str(j.note, '备注'), tip: str(j.tip, '建议'), ask: str(j.ask ?? '', '问询内容'),
      study: list(j.study, '企业研究').map(t => t === null ? null : str(t, '企业研究')),
      es: list(j.es, 'ES 列表').map(readES),
      dates: list(j.dates, '日程列表').map(readDate),
      ...(j.persona==null ? {} : {persona:readPersona(j.persona)})
    };
  });
  const day=value=>{expect(typeof value==='string'&&(!value||isJSTMinute(value+'T12:00')),'日期');return value};
  const tasks = list(input.tasks, '待办列表').map(t => {
    record(t, '待办');
    expect(t.job === '' || jobIDs.has(t.job), '待办企业关联');
    expect(['es', 'detail', 'study', 'oral'].includes(t.action), '待办操作');
    return {id: unique(t.id, taskIDs), title: str(t.title, '待办标题'), job: t.job,
      action: t.action, done: flag(t.done),due:day(t.due??''),planKey:str(t.planKey??'','任务来源')};
  });
  const notes = {};
  for (const [key, value] of Object.entries(record(input.notes, '练习笔记'))) {
    expect(storyIDs.some(id => key === id || (key.startsWith(id) && /^_?\d+$/.test(key.slice(id.length)))), '笔记编号');
    notes[key] = str(value, '练习笔记');
  }
  const speaking={};
  const int=(n,limit=1e8)=>{expect(Number.isSafeInteger(n)&&n>=0&&n<=limit,'口语进度');return n};
  if(input.version===2){
    for(const [key,value] of Object.entries(record(input.speaking,'口语记录'))){
      const r=record(value,'口语记录');
      expect(/^q([1-9]|1[0-9]|2[0-7])$/.test(key)||(key.startsWith('firm-')&&/^firm-[a-z0-9-]+(?::(?:fit|q(?:[1-9]|1[0-9]|2[0-7])))?$/.test(key)&&jobIDs.has(key.slice(5).split(':')[0])),'口语题号');
      speaking[key]={level:int(r.level,3),times:int(r.times),streak:int(r.streak),due:day(r.due),last:day(r.last),seconds:int(r.seconds),star:flag(r.star),memo:str(r.memo,'练习笔记'),draft:str(r.draft,'口语改写')};
    }
  }
  return {version:2,library,profile,jobs,tasks,notes,speaking,...plan,lastOral:int(input.lastOral??1,27)||1};
}

function isJSTMinute(at) {
  if (typeof at !== 'string' || !/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(at)) return false;
  // Round-trip the wall-clock fields independently of the host computer's time zone.
  const probe = new Date(at + ':00Z');
  return Number.isFinite(probe.getTime()) && probe.toISOString().slice(0, 16) === at;
}

// A date-only deadline has no known wall-clock time. Keep it that way on export.
function isEventAt(at) {
  return typeof at === 'string' && isJSTMinute(at.length === 10 ? at + 'T00:00' : at);
}

function eventStamp(at) {
  return at.length === 10 ? at + ' 时刻未定' : at.replace('T', ' ');
}

function makeICS(items) {
  const escapeText = s => String(s).replace(/[\u0000-\u0009\u000B\u000C\u000E-\u001F\u007F]/g, ' ')
    .replace(/[\\,;]/g, ch => '\\' + ch).replace(/\r\n?|\n/g, '\\n');
  const encoder = new TextEncoder();
  function fold(line) {
    let bytes = 0, out = '';
    for (const ch of line) {
      const length = encoder.encode(ch).length;
      if (bytes + length > 75) {
        out += '\r\n ';
        bytes = 1;
      }
      out += ch;
      bytes += length;
    }
    return out;
  }
  const stamp = new Date().toISOString().slice(0, 19).replace(/[-:]/g, '') + 'Z';
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Shukatsu//Deadlines 1.0//ZH', 'CALSCALE:GREGORIAN',
    'BEGIN:VTIMEZONE', 'TZID:Asia/Tokyo', 'BEGIN:STANDARD', 'DTSTART:19700101T000000',
    'TZOFFSETFROM:+0900', 'TZOFFSETTO:+0900', 'TZNAME:JST', 'END:STANDARD', 'END:VTIMEZONE'
  ];
  for (const d of items) {
    if (!isEventAt(d.at)) throw new Error('日程时间有误，请先检查截止日期。');
    const allDay = d.at.length === 10;
    const summary = escapeText(d.job.name + ' · ' + d.title + (allDay ? ' 截止（时刻未定）' : ' 截止'));
    const uid = encodeURIComponent(d.job.id) + '.' + encodeURIComponent(d.id) + '@shukatsu.local';
    lines.push('BEGIN:VEVENT', 'UID:' + uid, 'DTSTAMP:' + stamp,
      allDay ? 'DTSTART;VALUE=DATE:' + d.at.replaceAll('-', '') : 'DTSTART;TZID=Asia/Tokyo:' + d.at.replace(/[-:]/g, '') + '00',
      allDay ? 'DURATION:P1D' : 'DURATION:PT1M', 'TRANSP:TRANSPARENT', 'CLASS:PRIVATE', 'SUMMARY:' + summary);
    // Only include the source page, without login information, query parameters or fragments.
    let href = '';
    try {
      const u = new URL(d.url || d.job.url);
      if (u.protocol === 'https:' || u.protocol === 'http:') href = u.origin + u.pathname;
    } catch {}
    if (href) lines.push('URL:' + href);
    lines.push('DESCRIPTION:' + escapeText('日本时间（JST） ' + eventStamp(d.at) + (href ? '\n' + href : '')));
    for (const offset of allDay ? ['-P1D'] : ['-P1D', '-PT1H']) {
      lines.push('BEGIN:VALARM', 'TRIGGER:' + offset, 'ACTION:DISPLAY', 'DESCRIPTION:' + summary, 'END:VALARM');
    }
    lines.push('END:VEVENT');
  }
  lines.push('END:VCALENDAR');
  return lines.map(fold).join('\r\n') + '\r\n';
}


const evening=`<svg width="35" height="35" viewBox="0 0 40 40" aria-hidden="true"><path d="M22 4A16 16 0 1 0 36 24C23 29 13 15 22 4Z" fill="#ffba3a"/><path d="M31 3q.5 7 6 7-5.5.5-6 7-.5-6.5-6-7 5.5 0 6-7" fill="#2464de"/></svg>`;
const paths={
 dots:'<path stroke-width="3.6" d="M5 12h.1m6.9 0h.1m6.9 0h.1"/>',
 board:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16m6-16v16"/>',
 rows:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5"/>',
 asc:'<path d="M12 20V4L6 10m6-6 6 6"/>',desc:'<path d="M12 4v16l-6-6m6 6 6-6"/>',
grid:'<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
case:'<rect x="2" y="7" width="20" height="14" rx="2.7"/><path d="M8 7V5q0-2 2-2h4q2 0 2 2v2M2 12q10 4 20 0M12 13v3"/>',
cal:'<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M7.7 3v4m8.6-4v4M3 10h18M8 14h.2m3.8 0h.2m3.8 0h.2M8 17.3h.2m3.8 0h.2"/>',
es:'<path d="M12 3H6a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3v-6M17.9 3.1a2.2 2.2 0 0 1 3 3L12 15l-4 1 1-4zM16 5l3 3"/>',
mic:'<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2m-7 9v3m-3 0h6"/>',
search:'<circle cx="10.6" cy="10.6" r="7.5"/><path d="m16.3 16.3 5 5"/>',
bell:'<path d="M5 9a7 7 0 0 1 14 0c0 5 2 6 2 8H3c0-2 2-3 2-8m5 11q2 3.3 4 0"/>',
down:'<path d="m6 9 6 6 6-6"/>',right:'<path d="m9 6 6 6-6 6"/>',left:'<path d="m15 6-6 6 6 6"/>',arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',plus:'<path d="M5 12h14m-7-7v14"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',
sliders:'<path d="M3 7h4m5 0h9M3 17h9m5 0h4"/><circle cx="9.5" cy="7" r="2.5"/><circle cx="14.5" cy="17" r="2.5"/>',
ext:'<path d="M14 3h7v7m0-7L10 14M10 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/>',clock:'<circle cx="12" cy="12" r="9.4"/><path d="M12 6v6l4 2"/>',
list:'<rect x="3" y="4" width="18" height="17" rx="3"/><path d="m7 12 3 3 7-7"/>',check:'<path d="m5 12 4.5 5L20 6"/>',
sort:'<path d="M8 20V4L4 8m12-4v16l4-4"/>',download:'<path d="M3 16v3a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3M12 3v13m-5-5 5 5 5-5"/>',upload:'<path d="M3 16v3a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3M12 16V3m-5 5 5-5 5 5"/>',
copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M4 16H3V5a2 2 0 0 1 2-2h11v1"/>',
trash:'<path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/>',book:'<path d="M12 6Q8 3 2 5v14q5-2 10 1 5-3 10-1V5q-6-2-10 1v14"/>',
info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 11v5m0-9v.25"/>',
play:'<path d="M6 4v16l14-8z"/>',pause:'<path d="M8 4v16m8-16v16" stroke-width="3"/>',refresh:'<path d="M3 4v6h6m-6 0a9 9 0 1 1 2.5 8"/>',
spark:'<path d="M10 4c1 7 2 8 8 9-6 1-7 2-8 9-1-7-2-8-8-9 6-1 7-2 8-9zM19 2v6m-3-3h6"/>',
history:'<path d="M3 4v6h6m-6 0a9 9 0 1 1 2 8M12 7v5l3 2"/>',
building:'<path d="M5 21V4q0-2 2-2h10q2 0 2 2v17M3 21h18M9 6h1m4 0h1m-6 4h1m4 0h1m-6 4h1m4 0h1M10 21v-3h4v3"/>'
};
function ic(name,w=18){return `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`}
const brand=`<svg width="39" height="39" viewBox="0 0 42 42" aria-hidden="true"><path d="M3 11Q11 9 20 15V36Q13 30 3 31Z" fill="#77afff"/><path d="M39 9Q28 10 22 15V36Q30 31 39 31Z" fill="#174dd6"/><path d="M7 5Q15 6 20 13V35Q14 28 7 26Z" fill="#235fe5"/><circle cx="26" cy="7" r="5.5" fill="#ff6a4b"/></svg>`;
const portrait=`<svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true"><circle cx="20" cy="20" r="20" fill="#dbeafe"/><clipPath id="face"><circle cx="20" cy="20" r="20"/></clipPath><g clip-path="url(#face)"><path fill="#1a345b" d="M3 41q2-12 17-12t17 12"/><path fill="#fff" d="m13 30 7 11 7-11-7-3Z"/><path fill="#f2bd94" d="M16 24h8v7l-4 3-4-3Z"/><path fill="#ffd9b5" d="M10 20Q6 16 9 22l3 2q8 13 16 0l3-2q3-6-1-2Q30 7 20 8T10 20Z"/><path fill="#172339" d="M10 21 9 17Q6 7 14 6 19 0 26 6q8 1 4 15l-2-5-2-5q-5 5-14 4z"/><path stroke="#222c42" stroke-width="1" fill="none" d="M12 18h6q1 5-3 5t-3-5m10 0h6q1 5-3 5t-3-5m-4 1h4m-4 6q2 1.7 4 0"/><circle cx="15" cy="20" r=".8"/><circle cx="25" cy="20" r=".8"/></g></svg>`;
const sun=`<svg width="37" height="37" viewBox="0 0 40 40" aria-hidden="true"><g stroke="#f5a826" stroke-linecap="round" stroke-width="2.8" transform="rotate(10 20 20)"><path d="M20 2v4m0 28v4M2 20h4m28 0h4M7 7l3 3m20 20 3 3M7 33l3-3m20-20 3-3"/></g><circle cx="20" cy="20" r="10.1" fill="#ffb837"/></svg>`;
function logo(j){
 const original=String(j.name||'').trim();
 const name=original.normalize('NFKC').replace(/^(?:(?:株式会社|合同会社|有限会社|一般社団法人|\(株\))\s*)+/,'')||original;
 const letter=Array.from(name)[0]||'社';
 const palette=['#2658b8','#087068','#7046a4','#a14a2d','#426796','#855079'];
 const tone=palette[letter.codePointAt(0)%palette.length];
 return '<span class="logo" aria-hidden="true" style="color:'+tone+'">'+esc(letter.toUpperCase())+'</span>'
}


/* Employer research travels with an individual job in the user's backup. */
const personaKinds={explicit:'招聘方明示',values:'企业价值观',role:'岗位与访谈',video:'官方视频',manual:'个人整理',unknown:'资料待核实'};
const personaIcon=(w=16)=>`<svg width="${w}" height="${w}" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.7"/><path d="M2.5 20v-1.4A5.5 5.5 0 0 1 8 13.1h2a5.5 5.5 0 0 1 5.5 5.5V20M15.5 9.5l2.4 2.4 4-4.7"/></svg>`;
function personaEntry(j,mode='row'){
 const p=j.persona;
 const text=p?p.traits.join(' · '):'添加人物像';
 const lead=mode==='board'?'人物像':p?.traits[0]||'添加';
 return btn('persona:'+j.id,personaIcon()+`<span lang="ja">${esc(lead)}</span>`,'plain fitEntry fit-'+mode+(p?'':' fitAdd'),j.name+' · 人物像 · '+text)
}
function personaStrip(j){
 const p=j.persona;
 return btn('persona:'+j.id,`<b>${personaIcon(18)}人物像</b><span lang="ja">${esc(p?p.traits.join('　·　'):'添加企业看重的品质和资料出处')}</span>${ic('right',15)}`,'plain fitStrip',j.name+' · 人物像')
}
function personaSource(s){
 const u=new URL(s.url),video=/(\.|^)(youtube\.com|youtu\.be|youtube-nocookie\.com)$/.test(u.hostname);
 return `<div class="fitSource"><div>${link(s.title,s.url,'text')}<small>${esc(u.hostname.replace(/^www\./,''))}</small></div>${s.evidence?`<p lang="ja">${esc(s.evidence)}</p>`:''}${video?'<small>视频为延伸资料，章节标题仅供定位。</small>':''}</div>`
}
function personaExamples(j){
 const items=j.persona.samples;
 if(!items?.length)return '';
 return '<section class="traitExamples"><div class="fitMeta"><h4>用什么例子来说明</h4><small>日语口述示例 · '+items.length+' 条</small></div><small>按品质展开。请核对真实经历，假设场景仅说明你会怎么做。</small>'+
 items.map(({trait,ja},i)=>'<details '+(i?'':'open')+'><summary lang="ja"><span>'+esc(trait)+'</span></summary><div><p lang="ja">'+esc(ja)+'</p>'+btn('copyTrait:'+j.id+':'+i,ic('copy',14)+'复制例句','text compact')+'</div></details>').join('')+'</section>'
}
function showPersona(id){
 const j=job(id),p=j?.persona;
 if(!j)return;
 if(!p)return editPersona(id);
 const people=view==='jobs'?filteredList().filter(c=>c.persona):[],index=people.indexOf(j);
 const step=(off,label,dir)=>index<0||!people[index+off]?`<button type="button" class="btn icon" disabled aria-label="${label}">${ic(dir,16)}</button>`:icon('persona:'+people[index+off].id,dir,label,16);
 const nav=index>=0&&people.length>1?`<div class="fitStep">${step(-1,'上一家','left')}<span>${index+1} / ${people.length}</span>${step(1,'下一家','right')}</div>`:'';
 const details=p.kind==='explicit'?'招聘方看重什么':p.kind==='values'?'从企业价值观看':p.kind==='role'?'从岗位与访谈看':p.kind==='video'?'从官方视频看':'人物像笔记';
 const practice=p.question?btn('fitRound:'+id,ic('mic',16)+'练习这题','primary compact'):'';
 dialog('企业人物像',`<div class="fitSheet">
  <div class="fitTop"><div class="identity">${logo(j)}<div><h3>${esc(j.name)}</h3><small lang="ja">${esc(j.role)}</small></div></div>${nav}</div>
  <section class="fitLead"><div class="fitMeta"><b>${details}</b><span class="fitKind" data-proof="${p.kind}">${personaKinds[p.kind]}</span></div>
    <div class="fitTags">${p.traits.map(t=>`<span lang="ja">${esc(t)}</span>`).join('')}</div>
    <p>${esc(p.summary)}</p>
    ${['role','values','video'].includes(p.kind)?'<small>以上品质依据公开资料归纳，具体筛选标准以对应岗位为准。</small>':''}
  </section>
  ${p.example?`<section><h4>面试中怎么体现</h4><p>${esc(p.example)}</p></section>`:''}
  ${personaExamples(j)}
  ${p.question?`<section class="fitQuestion"><div class="fitMeta"><h4>日语模拟追问</h4><small>练习题</small></div><p lang="ja">${esc(p.question)}</p></section>`:''}
  <section class="fitSources"><div class="fitMeta"><h4>资料依据</h4><small>${esc(p.date)} 整理</small></div>${p.sources.length?p.sources.map(personaSource).join(''):'<small>尚未添加出处</small>'}</section>
 </div><div class="fitFoot">${btn('editFit:'+id,ic('es',15)+'编辑','text')}<div>${btn('copyFit:'+id,ic('copy',15)+'复制要点','sub compact')}${practice}</div></div>`);
 box.classList.add('fitModal');
 box.querySelector('.dbody').scrollTop=0;
 box.querySelector('[data-act="close"]')?.focus({preventScroll:true});
}
function copyPersona(id){
 const j=job(id),p=j.persona;
 copy([j.name+' · '+j.role,personaKinds[p.kind]+' · '+p.traits.join(' / '),p.summary,...(p.samples||[]).map(s=>s.trait+'　'+s.ja),p.example&&'面试准备　'+p.example,p.question&&'模拟追问　'+p.question,...p.sources.map(s=>s.title+'　'+s.url)].filter(Boolean).join('\n\n'))
}
function practicePersona(id){
 const j=job(id),p=j?.persona;if(!p?.question)return;
 const card={n:0,key:'firm-'+id+':fit',title:'人物像 · '+p.traits[0],prompt:p.question,cue:p.traits,answer:(p.samples||[]).map(s=>s.ja).join('\n\n'),tip:p.example||p.summary,follow:'その経験から学んだことを、当社の仕事でどのように生かしたいですか。'};
 launchRound([card],j,60,false)
}
function editPersona(id){
 const j=job(id),p=j.persona,links=[...(p?.sources||[])];
 if(links.length<6)links.push({});
 const area=(name,label,rows=2,required=false)=>fld(label,`<textarea name="${name}" rows="${rows}" ${required?'required':''}>${esc(p?.[name]||'')}</textarea>`);
 const fields=links.map((s,i)=>`<details class="fitRef" ${!i?'open':''}><summary>出处 ${i+1}${s.url?' · '+esc(s.title):' · 可补充'}</summary>
 ${fld('页面或视频标题',input('title'+i,s.title))}
 ${fld('链接',input('url'+i,s.url,'type="url" placeholder="https://"'))}
 ${fld('日语原文关键词或视频章节',input('evidence'+i,s.evidence))}</details>`).join('');
 dialog(p?'编辑人物像':'添加人物像',`<div class="fitEditor"><strong>${esc(j.name)}</strong>
 ${!p?`<p>参考招聘页中的「求める人物像」、岗位介绍或官方视频，记录企业看重的品质。${link('查看招聘页',j.url,'text')}</p>`:''}
 ${fld('品质关键词（用逗号分隔）',input('traits',p?.traits.join('，'),'required placeholder="例如  主体性，対話力，探究心"'))}
 ${fld('判断依据',`<select name="kind">${opts(Object.entries(personaKinds),p?.kind||'manual')}</select>`)}
 ${area('summary','品质与具体行为',3,true)}${area('example','面试中怎么体现')}${area('question','日语模拟追问')}
 <details class="fitRef"><summary>日语口述示例 · 按关键词顺序填写</summary>
 <small>每个关键词对应一条示例。更改顺序时请一起核对示例。</small>
 <div class="sampleFields"></div></details>${fields}</div>`,f=>{
  const traits=[...new Set(f.traits.split(/[，,、\n]/).map(t=>t.trim()).filter(Boolean))];
  if(!traits.length||traits.length>8||!f.summary.trim())return toast('请填写 1 至 8 个关键词和具体行为。');
  const sources=links.map((_,i)=>({title:f['title'+i].trim(),url:f['url'+i].trim(),evidence:f['evidence'+i].trim()})).filter(s=>s.url||s.title||s.evidence);
  if(sources.some(s=>!s.title||!safeURL(s.url)||!/^https:\/\//i.test(s.url)||new URL(s.url).username||new URL(s.url).password))return toast('出处须同时填写标题和有效的 HTTPS 链接。');
  if(!sources.length&&!['manual','unknown'].includes(f.kind))return toast('请补充官方出处，或将依据改为个人整理。');
  const samples=traits.map((trait,i)=>({trait,ja:(f['sample'+i]||'').trim()})).filter(s=>s.ja);
  if(Object.entries(f).some(([k,v])=>/^sample\d+$/.test(k)&&+k.slice(6)>=traits.length&&v.trim()))return toast('还有没有对应关键词的口述示例，请先核对。');
  j.persona={...(samples.length?{samples}:{}),date:today(),kind:f.kind,traits,summary:f.summary.trim(),example:f.example.trim(),question:f.question.trim(),sources};
  const ok=save();box.close();render();showPersona(id);toast(ok?'人物像已保存':'仅在本页生效，请备份')
 },'保存人物像');
 const keyword=box.querySelector('input[name="traits"]'),fieldsBox=box.querySelector('.sampleFields');
 function syncExampleFields(){
  const vals=[...new Set(keyword.value.split(/[，,、\n]/).map(t=>t.trim()).filter(Boolean))].slice(0,8);
  const prev=Array.from(fieldsBox.querySelectorAll('textarea'),x=>x.value);
  const count=Math.max(1,vals.length,prev.reduce((n,x,i)=>x.trim()?i+1:n,0));
  fieldsBox.innerHTML=Array.from({length:count},(_,i)=>fld('示例 '+(i+1)+'　'+esc(vals[i]||'请补充关键词'),'<textarea rows="3" lang="ja" name="sample'+i+'">'+esc(prev[i]??p?.samples?.find(s=>s.trait===vals[i])?.ja??'')+'</textarea>')).join('');
 }
 syncExampleFields();keyword.addEventListener('input',syncExampleFields);
}


/* Dated formal submissions. A stage transition can add a date, later progress keeps it. */
const shiftJstDay=(iso,n)=>dateStr(new Date(Date.parse(iso+'T00:00:00Z')+86400000*n));
const weekMonday=iso=>shiftJstDay(iso,-((new Date(iso+'T00:00:00Z').getUTCDay()+6)%7));
function orgKey(j){
 const name=j.name.normalize('NFKC').toLowerCase().replace(/\s+/g,'').replace(/\(原[^)]*\)$/,'').replace(/^(株式会社|\(株\))|(?:株式会社|\(株\))$/g,'');
 return name||j.id
}
function markStage(j,stage){
 const logged=stage===4&&j.stage!==4&&!j.appliedOn;
 if(logged)j.appliedOn=today();
 j.stage=stage;
 return logged
}
function weeklyStats(date=today(),clock=japan()){
 const config=db.weekly,mon=weekMonday(date),sun=shiftJstDay(mon,6),now=clock.slice(0,10);
 const live=mon<=now&&now<=sun,first=mon===config?.start;
 const base=!config||mon<config.start?0:first?config.min:config.base,stretch=first?config.stretch:base;
 const keyset=new Set(),byDay=Array(7).fill(0);
 const rows=db.jobs.filter(j=>j.appliedOn>=mon&&j.appliedOn<=sun&&j.appliedOn<=now)
 .sort((a,b)=>a.appliedOn.localeCompare(b.appliedOn)).map(j=>{
   const k=orgKey(j),duplicate=keyset.has(k);
   if(!duplicate)byDay[Math.round((Date.parse(j.appliedOn)-Date.parse(mon))/86400000)]++;
   keyset.add(k);return {j,duplicate}
 });
 const count=keyset.size,left=Math.max(0,base-count),extra=Math.max(0,stretch-count);
 const start=!live?(mon>now?mon:''):clock.slice(11,13)>='21'&&now<sun?shiftJstDay(now,1):now;
 const slots=start?Math.round((Date.parse(sun)-Date.parse(start))/86400000)+1:0;
 const spread=(total,i)=>!slots||i<7-slots?0:Math.floor(total/slots)+Number(i-(7-slots)<total%slots);
 const days=byDay.map((actual,i)=>({date:shiftJstDay(mon,i),actual,min:spread(left,i),max:spread(extra,i)}));
 const nextDay=days.find(d=>d.max>0),label=nextDay?nextDay.date===now?'今天':nextDay.date===shiftJstDay(now,1)?'明天':md(nextDay.date):'';
 return {mon,sun,live,first,base,stretch,count,left,extra,rows,days,nextDay,label,now}
}
const weekRange=(min,max)=>min+(max>min?'–'+max:'')+' 社';
function weekHint(w){
 if(!w.base)return '未设目标';
 if(!w.extra)return w.stretch>w.base?'已达到冲刺目标':'本周已达标';
 if(!w.left)return '已达标，冲刺还差 '+w.extra+' 社';
 return '还差 '+w.left+' 社'+(w.extra>w.left?' · 冲刺还差 '+w.extra+' 社':'')
}
function paceHint(w){
 const d=w.nextDay;
 return d?w.label+'建议再投 '+(d.min?weekRange(d.min,d.max):'最多 '+d.max+' 社'):'本周目标已完成'
}
function weekMeter(w){
 if(!w.base)return '';
 return `<div class="wkMeter${!w.left?' achieved':''}" role="progressbar" aria-label="本周正式投递" aria-valuemin="0" aria-valuemax="${w.stretch}" aria-valuenow="${Math.min(w.count,w.stretch)}" aria-valuetext="已投 ${w.count} 社，目标 ${weekRange(w.base,w.stretch)}"><i style="width:${Math.min(100,w.count/w.stretch*100)}%"></i>${w.stretch>w.base?`<b style="left:${100*w.base/w.stretch}%"></b>`:''}</div>`
}
function weeklyBanner(){
 const w=weeklyStats();
 if(!w.base)return view==='jobs'?`<div class="wkSetup">${btn('weekConfig',ic('cal',16)+'设置每周投递目标','text')}</div>`:'';
 return `<section class="card wkBanner" aria-label="本周投递目标">
  <div class="wkHead"><span class="wkCal">${ic('cal',21)}</span><div><h3>本周投递</h3><small>${md(w.mon)} – ${md(w.sun)} · 日本时间</small></div></div>
  <div class="wkProgress"><div><strong>${w.count}<em> / ${w.base} 社</em></strong>${w.stretch>w.base?`<span>冲刺 ${w.stretch} 社</span>`:''}</div>${weekMeter(w)}</div>
  <div class="wkHint"><b>${weekHint(w)}</b><small>${w.extra?paceHint(w):'下周目标 '+db.weekly.base+' 社'}</small></div>
  <div class="wkActions">${btn('week', '每周计划'+ic('right',15),'text compact')}${btn('logApply',ic('plus',15)+'记录投递','sub compact')}</div></section>`
}
function weekTask(){
 if(!db.weekly||taskScope!=='today')return '';
 const w=weeklyStats();if(!w.left)return '';
 return btn('weekPool',ic('case',16)+`<span>${paceHint(w)}<small>查看候选企业与下一步</small></span>`+ic('right',15),'plain wkTask')
}
function weeklyDetail(j){
 return `<div class="wkStamp"><span>${ic('cal',16)} 正式投递日　<b>${j.appliedOn?j.appliedOn.replaceAll('-','/'):'未记录'}</b></span>${btn('logApply:'+j.id,j.appliedOn?'修改日期':'记录投递','text')}</div>`
}
function weekConfig(){
 const c=db.weekly||{start:weekMonday(today()),base:10,min:10,stretch:10};
 const num=(name,v)=>input(name,v,'type="number" min="1" max="999" required');
 dialog('每周投递目标',`<p>按日本时间从周一到周日统计。首周可以另外设定补投目标，之后每周自动恢复常规目标。</p>
 ${fld('首周周一',input('start',c.start,'type="date" min="1900-01-01" max="'+today()+'" required'))}
 <div class="two">${fld('首周保底（社）',num('min',c.min))}${fld('首周冲刺（社）',num('stretch',c.stretch))}</div>
 ${fld('之后每周（社）',num('base',c.base))}
 <small>修改目标会重新计算对应周的达标情况，保留所有提交日期。</small>`,f=>{
   if(weekMonday(f.start)!==f.start)return toast('请选择周一作为起始日');
   if(+f.stretch<+f.min)return toast('冲刺目标应大于或等于保底目标');
   db.weekly={start:f.start,min:+f.min,stretch:+f.stretch,base:+f.base};
   finish('每周目标已保存')
 },'保存目标')
}
function logApply(id,fromWeek){
 const fixed=job(id),list=db.jobs.slice().sort((a,b)=>Number(!!a.appliedOn)-Number(!!b.appliedOn)||a.name.localeCompare(b.name,'ja'));
 if(!list.length)return editJob();
 const period=fromWeek?weeklyStats(fromWeek):null;
 const date=fixed?.appliedOn||(period&&period.sun<today()?period.sun:today());
 const remove=fixed?.appliedOn?btn('unlog:'+id,'撤销记录','text'):'';
 dialog(fixed?.appliedOn?'修改正式投递日':'记录正式投递',`
 ${fixed?`<b>${esc(fixed.name)}</b><small>${esc(fixed.role)}</small>`:fld('选择企业',`<select name="company" required><option value="">请选择已提交的企业</option>${opts(list.map(j=>[j.id,j.name+' · '+j.role+(j.appliedOn?'（已记 '+j.appliedOn+'）':'')]),'')}</select>`)}
 ${fld('实际提交日期（日本时间）',input('sent',date,'type="date" min="1900-01-01" max="'+today()+'" required'))}
 <p>只记录正式申请或本选考 ES。预登记、说明会预约和练习不计入。每条职位记录保留一次投递日，同一企业同一周只计 1 社。</p>
 <small>保存会将准备阶段更新为「已投递」，保留后续选考阶段。这里只记进度，不会向企业发送材料。</small>`,f=>{
   const j=fixed||job(f.company);
   if(!j||!f.sent||f.sent>today()||!isJSTMinute(f.sent+'T12:00'))return toast('请核对企业和已提交日期');
   if(!fixed&&j.appliedOn)return logApply(j.id,fromWeek);
   j.appliedOn=f.sent;if(j.stage<4)j.stage=4;
   const duplicate=weeklyStats(f.sent).rows.some(r=>r.duplicate&&orgKey(r.j)===orgKey(j));
   finish(duplicate?'已保存，同一公司本周计 1 社':'已记录正式投递 · '+f.sent);
   if(fromWeek)showWeek(f.sent)
 },'保存记录',remove)
}
function unlog(id){
 const j=job(id);if(!j?.appliedOn)return;
 ask('撤销投递记录？',j.name+' 的 '+j.appliedOn+' 将从周统计中移除。'+(j.stage===4?'阶段将改为「待提交」。':'当前选考阶段保持不变。'),()=>{
   delete j.appliedOn;if(j.stage===4)j.stage=3;finish('已撤销该投递日期')
 },'撤销记录')
}
function weekQueue(){
 const seen=new Set(db.jobs.filter(j=>j.appliedOn||j.stage>=4).map(orgKey));
 return db.jobs.filter(j=>j.weeklyPick&&j.stage<4&&!j.appliedOn).sort((a,b)=>a.weeklyPick.rank-b.weeklyPick.rank)
 .filter(j=>{const key=orgKey(j);if(seen.has(key))return false;seen.add(key);return true})
}
function showPool(){
 const list=weekQueue(),w=weeklyStats(),n=list.filter(j=>!j.weeklyPick.verify).length;
 dialog('投递候选清单',`<div class="wkPool">
  <div class="wkPoolTop">${btn('week',ic('left',15)+'每周计划','text')}<small>${weekHint(w)}</small></div>
  <p>按手帖中的入社偏好与招聘记录整理。先核对最新募集情况和个人资格，正式提交后再计入。已投、暂缓或结束的企业会自动移出。</p>
  <div class="wkCounts"><b>优先跟进 ${n} 社</b><b>先核实 ${list.length-n} 社</b></div>
  ${w.left>n?`<small>即使优先组全部提交，距离保底仍差 ${w.left-n} 社。请同步确认备选资格或补充新企业。</small>`:''}
  ${[false,true].map(verify=>{
    const subset=list.filter(j=>j.weeklyPick.verify===verify);
    return !subset.length?'':`<h3>${verify?'先核实资格或入口':'优先跟进'}</h3>`+subset.map(j=>`<div class="wkCandidate"><div>${btn('detail:'+j.id,esc(j.name)+ic('right',14),'text')}<p>${esc(j.weeklyPick.action)}</p></div><div>${link('入口',j.url,'text')}${btn('logApply:'+j.id+':'+w.mon,'记录投递','sub compact')}</div></div>`).join('')
  }).join('')||'<p>清单中已无待跟进企业。</p>'}
  ${btn('jobs','查看全部投递','sub compact')} ${btn('newJob','添加企业','sub compact')}
 </div>`);box.classList.add('weekModal');box.querySelector('.dbody').scrollTop=0
}
function showWeek(date=today()){
 const w=weeklyStats(date);
 if(!db.weekly)return weekConfig();
 const regular=weeklyStats(shiftJstDay(w.mon,7)).base;
 dialog('每周投递计划',`<div class="wkSheet">
  <div class="wkNav"><div>${icon('week:'+shiftJstDay(w.mon,-7),'left','上一周',16)}<b>${w.mon.replaceAll('-','/')} – ${w.sun.slice(0,4)!==w.mon.slice(0,4)?w.sun.replaceAll('-','/'):md(w.sun)}</b>${icon('week:'+shiftJstDay(w.mon,7),'right','下一周',16)}</div>${w.live?btn('weekConfig','调整目标','text'):btn('week','回到本周','text')}</div>
  <div class="wkSummary"><div><strong>${w.count} 社</strong>${w.base?'目标 '+weekRange(w.base,w.stretch):'目标设置前'}<b>${weekHint(w)}</b></div>${weekMeter(w)}
  <small>${w.first?'首周补投 · ':''}${regular?'下周目标 '+regular+' 社 · ':''}日本时间，周一至周日</small></div>
  <div class="wkGrid">${w.days.map(d=>`<div class="${d.date===w.now?'isToday':''}"><small>周${dow(d.date)}</small><b>${md(d.date)}</b><strong>${d.actual}</strong><em>${d.max?'+'+(d.min===d.max?d.min:d.min+'–'+d.max):'—'}</em></div>`).join('')}</div>
  <small>上行为已投社数，＋为建议追加量。按剩余天数分配，周一至周六 21 点后从次日排起。</small>
  <div class="wkControls">${w.live&&db.jobs.some(j=>j.weeklyPick)?btn('weekPool',ic('case',16)+'候选清单 · '+weekQueue().length+' 社','primary compact'):''}${w.mon<=w.now?btn('logApply::'+w.mon,ic('plus',16)+'补记投递','sub compact'):''}</div>
  <div class="wkLog"><h3>正式投递记录</h3><small>按企业去重。切换到「已投递」时自动记录首次提交日期，进入笔试、面试或结束后保留。预登记和预约请留在准备阶段。</small>
  ${w.rows.map(({j,duplicate})=>`<div><span><b>${esc(j.name)}</b><small>${md(j.appliedOn)} · ${stages[j.stage]}${duplicate?' · 同社已计':''}</small></span>${btn('logApply:'+j.id+':'+w.mon,'修改日期','text')}</div>`).join('')||'<p>本周暂无正式投递记录。</p>'}</div></div>`);
 box.classList.add('weekModal');box.querySelector('.dbody').scrollTop=0
}


'use strict';
const $=s=>document.querySelector(s), main=$('main'), box=$('dialog');
const esc=(s='')=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeURL=s=>/^https?:\/\/[^\s]+$/i.test(s)&&URL.canParse(s);
const link=(name,url,cl='sub')=>safeURL(url)?`<a class="btn ${cl}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(name)} ${ic('ext',15)}</a>`:'';
const btn=(act,html,cl='sub',label='')=>`<button type="button" data-act="${esc(act)}" class="btn ${cl}" ${label?'aria-label="'+esc(label)+'" title="'+esc(label)+'"':''}>${html}</button>`;
const icon=(act,pic,label,w=18,cl='')=>btn(act,ic(pic,w),'icon '+cl,label);
const opts=(list,idx)=>list.map(([v,s])=>`<option value="${esc(v)}" ${String(v)===String(idx)?'selected':''}>${esc(s)}</option>`).join('');
const fld=(label,content,cl='')=>`<label class="field ${cl}"><span>${label}</span>${content}</label>`;
const input=(name,val='',attrs='')=>`<input name="${name}" value="${esc(val)}" ${attrs}>`;
const pad=x=>String(x).padStart(2,'0'), dateStr=d=>d.toISOString().slice(0,10), japan=()=>new Date(Date.now()+32400000).toISOString().slice(0,16),today=()=>japan().slice(0,10),dow=d=>'日一二三四五六'[new Date(d.slice(0,10)+'T00:00:00Z').getUTCDay()], stamp=()=>japan().replace('T',' ');
const dayGap=d=>Math.round((Date.parse(d.slice(0,10))-Date.parse(today()))/86400000);
const md=d=>d.slice(5,10).replace('-','/'), hm=d=>d.slice(11,16)||'时刻未定';
const dd=d=>d.slice(0,4)+' 年 '+Number(d.slice(5,7))+' 月 '+Number(d.slice(8,10))+' 日';
const overdue=e=>e.at.length===10?e.at<today():e.at<=japan(), soon=e=>!overdue(e)&&dayGap(e.at)<=3;
// Keep timed appointments visible before untimed items on the same day.
const eventOrder=(a,b)=>a.at.slice(0,10).localeCompare(b.at.slice(0,10))||b.at.length-a.at.length||a.at.localeCompare(b.at);
const isActive=j=>j.stage<7;
const when=e=>overdue(e)?'已过期':['今天','明天','后天'][dayGap(e.at)]||dayGap(e.at)+' 天后';
let toastTimer;
function toast(msg){let e=box.open?$('#dtoast'):$('#toast');$('#toast').hidden=true;if($('#dtoast'))$('#dtoast').hidden=true;e.textContent=msg;e.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>e.hidden=true,3000)}
let submitCB;
function dialog(title,body,submit,ok='保存',left='',wide=false){
 if(view==='practice'&&speechMode==='ai')coachUI.interrupt();
 submitCB=submit;
 box.className=wide?'wide':'';
 box.innerHTML=`<form><div class="panelhead"><h2 id="dialogTitle">${esc(title)}</h2>${icon('close','close','关闭',21)}</div><div class="dbody">${body}</div>${submit?`<footer>${left}<div class="push row">${btn('close','取消')}<button class="btn primary" type="submit">${esc(ok)}</button></div></footer>`:''}<div id="dtoast" role="status" hidden></div></form>`;
 if(!box.open)box.showModal();box.scrollTop=0;box.querySelector('[autofocus]')?.focus()
}
box.addEventListener('submit',e=>{e.preventDefault();if(submitCB)submitCB(Object.fromEntries(new FormData(e.target)),e.target)});
box.addEventListener('click',e=>{if(e.target===box){const r=box.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)box.close()}});
function ask(title,msg,fn,ok='确定'){dialog(title,`<p>${esc(msg)}</p>`,()=>{box.close();fn()},ok)}

let db=fresh(),saved=null,conflict=false;
function status(s){$('#warning').innerHTML=esc(s)+' '+btn('backup','备份当前内容','text');$('#warning').hidden=false}
try{temporary=sessionStorage.getItem(KEY)!==null;saved=storeDB().getItem(KEY);if(saved)db=checkBackup(JSON.parse(saved))}catch{conflict=true;status('无法读取历史数据，已暂停写入。请先备份，检查浏览器权限或恢复已有备份。')}
setLibrary(db.library);
function save(){
 if(conflict)return false;
 try{if(storeDB().getItem(KEY)!==saved){conflict=true;status('其他标签页更改了手帖。已暂停保存，请先备份本页再刷新。');return false}
 let txt=JSON.stringify(db);storeDB().setItem(KEY,txt);saved=txt;$('#warning').hidden=true;return true}
 catch{status('浏览器未能保存，请立即导出备份。');return false}
}
window.addEventListener('storage',e=>{if(e.storageArea===storeDB()&&(e.key===KEY||e.key===null)){conflict=true;status('存储发生变化。请先备份本页，再刷新查看最新内容。')}});
function finish(msg='已保存'){box.close();let ok=save();render();toast(ok?msg:'仅在本页生效，请备份')}
function dl(file,text,type){let ref=URL.createObjectURL(new Blob([text],{type})),a=document.createElement('a');a.href=ref;a.download=file;a.click();setTimeout(()=>URL.revokeObjectURL(ref),5000)}
async function copy(txt){
 if(!txt.trim())return toast('内容为空');
 try{await navigator.clipboard.writeText(txt);toast('已复制到剪贴板')}
 catch{dialog('请手动复制',`<textarea rows="9" autofocus>${esc(txt)}</textarea>`);$('dialog textarea').select()}
}
const job=id=>db.jobs.find(j=>j.id===id),task=id=>db.tasks.find(t=>t.id===id);
const next=j=>isActive(j)?j.dates.filter(d=>!d.alt&&!d.done).sort((a,b)=>Number(overdue(a))-Number(overdue(b))||eventOrder(a,b))[0]:null;
function events(all=false){return db.jobs.flatMap(job=>job.dates.map(d=>({...d,job}))).filter(d=>all||isActive(d.job)&&!d.done&&!d.alt).sort(eventOrder)}
const badge=j=>`<span class="badge st${j.stage}">${stages[j.stage]}</span>`;
const tabs=[['home','grid','今日概览'],['jobs','case','投递管理'],['calendar','cal','选考日历'],['es','es','ES 工坊'],['practice','mic','面试练习']];
let view='home',backView='home',backJob=null,backQ=0,selected=db.jobs[0]?.id,filter=-1,query='',desc=false,month=today().slice(0,7),focusDate=today(),showAll=false,qIndex=0,storyId='chrome',question=0,side='tip';
const cur=()=>job(selected)||db.jobs[0],currentQ=()=>cur()?.es[qIndex];
let returnScroll=0,returnFilters=null;
function go(v,id,idx){
 if(view==='practice'&&speechMode==='ai')coachUI.leave();
 if(box.open)box.close();
 if(view==='practice'||v==='practice'){resetOral();if(v==='practice'&&id){mock=null;speechMode='stories'}}
 if(v==='detail'&&view!=='detail'){backView=view;backJob=selected;backQ=qIndex;returnScroll=window.scrollY;returnFilters={query,filter,desc,section}}
 if(id){if(selected!==id)qIndex=0;selected=id}
 if(v==='es'&&(id||idx!==undefined)){qIndex=Number(idx||0);side='tip'}
 if(v==='practice'&&id){storyId=cur()?.story||'chrome';question=0}
 if(v==='jobs'||v==='home'){filter=-1;query='';desc=false;section='all'}
 if(v==='calendar'&&id){focusDate=id;month=id.slice(0,7);selected=cur()?.id}
 view=v;render();window.scrollTo(0,0);
}
function header(){
 const active=view==='detail'?'jobs':view;
 $('header').innerHTML=`<div class="wrap bar"><button class="brand" data-act="home">${brand}就活手帖</button>
 <nav aria-label="主导航">${tabs.map(([v,i,s])=>`<button data-act="${v}" class="${v===active?'on':''}" ${v===active?'aria-current="page"':''}>${ic(i,18)}${s}</button>`).join('')}</nav>
 <div class="tools row">${btn('search',ic('search',18)+'<span>搜索企业</span><kbd>Ctrl K</kbd>','quickfind plain','搜索企业或岗位 (Ctrl + K)')}${icon('alerts','bell','日程提醒',21,events().some(e=>soon(e)||overdue(e))?'unread':'')}<i></i>${btn('settings',portrait+ic('down',15),'avatar plain','个人资料和备份')}</div></div>`
}
function render(){
 hideMenu();stopTimer();document.body.dataset.page=view;header();
 if(!job(selected))selected=db.jobs[0]?.id;
 if(!currentQ())qIndex=0;
 if(!cur()&&['es','detail'].includes(view)){view='jobs';document.body.dataset.page=view;header()}
 main.innerHTML=({home,jobs:jobsPage,calendar:calendarPage,detail:detailPage,es:esPage,practice:oralPage})[view]();
 if(view==='es')counts();
 if(view==='practice') {
  afterOral();if(speechMode==='ai'&&!mock)coachUI.after();
  const list=$('.storyList'),highlight=list?.querySelector('.active');
  if(highlight&&list.scrollWidth>list.clientWidth)list.scrollLeft=highlight.getBoundingClientRect().left-list.getBoundingClientRect().left-14;
 }
}
function hero(){
 let h=Number(japan().slice(11,13)),greet=h<5?'夜深了':h<12?'早上好':h<18?'下午好':'晚上好',e=events().find(d=>!overdue(d)),n=pendingToday().length;
 let summary=n?`今天有 <b>${n}</b> 项待办`:'今天的待办已清空';
 let short=e?.job.name;
 if(short?.length>18)short=Array.from(short).slice(0,15).join('')+'…';
 let title=e?.title.length>14?e.title.slice(0,12)+'…':e?.title, diff=e&&dayGap(e.at);
 let target=e?'detail:'+e.job.id:'jobs',label=e?'查看投递详情':'查看投递进度';
 if(e&&/ES/i.test(title)&&e.job.es.length){target='editES:'+e.job.id+':'+Math.max(0,e.job.es.findIndex(q=>!q.text.trim()));label=e.job.es.some(q=>q.text)?'继续写 ES':'开始写 ES'}
 if(e)summary+=`，${esc(short)} ${esc(title)}${e.at.length===10?' <b>'+when(e)+'</b> 截止，时刻未定':diff<2?' 将于 <b>'+when(e)+' '+hm(e.at)+'</b> 截止':' 还有 <b>'+diff+'</b> 天截止'}`;
 else if(events().length)summary+=`，有 ${events().length} 项过期日程待核对`;
 return `<section class="hero"><div class="intro"><div class="date">${ic('cal',17)} ${dd(today())}<i></i>星期${dow(today())}</div>
 <h1>${greet}，${esc(db.profile.name)}<span class="sun">${h<5||h>=18?evening:sun}</span></h1>
 <p>${summary}。</p><div class="row heroActions">${btn(target,(target.startsWith('editES')?ic('es',17):'')+label+ic('arrow',17),'primary go')}${e&&e.job.url?link('申请入口',e.job.url,'heroLink'):''}</div></div></section>`
}
function lateNotice(){
 const late=events().filter(overdue);
 if(!late.length)return '';
 const alt=late.find(e=>e.job.dates.some(d=>d.alt&&!d.done&&!overdue(d)));
 return `<div class="late">${ic('clock')}<span>${late.length} 项日程已过期，请核对提交记录。${alt?esc(alt.job.name)+' 还有备选批次，可在选考节点中切换。':''}</span>${btn(alt?'detail:'+alt.job.id:'alerts','去核对 '+ic('right',15),'text')}</div>`
}
function home(){return hero()+portableBar()+lateNotice()+weeklyBanner()+`<div class="layout"><div id="jobs">${jobPanel()}</div><aside>${dailyPanel()}${oralTeaser()}${miniCalendar()}</aside></div>`}
function searchField(v='',popup=false){return `<label class="finder">${ic('search',19)}<input type="search" id="${popup?'searchPop':'keyword'}" placeholder="搜索企业、职位、批次或人物像" value="${esc(v)}" ${popup?'autofocus':''}></label>`}
const filterControl=()=>`<div class="selectBtn">${ic('sliders',16)}${filter<0?'筛选':stages[filter]}${ic('down',14)}<select id="filter" aria-label="按投递阶段筛选">${opts([[-1,'全部阶段'],...stages.map((s,i)=>[i,s])],filter)}</select></div>`;
function jobPanel(){return `<section class="card"><div class="panelhead"><h2>投递追踪 <span class="number">${db.jobs.length}</span></h2><div class="row">${filterControl()}${btn('newJob',ic('plus',17)+'添加企业','primary compact')}</div></div><div id="rows">${rows()}</div></section>`}
const match=(j,q)=>[j.name,j.role,j.group,...(j.persona?.traits||[]),j.persona?.summary].join(' ').toLowerCase().includes(q.trim().toLowerCase());
function identity(j){return `<span class="identity">${logo(j)}<span><strong>${esc(j.name)}</strong><small lang="ja">${esc(j.role||j.group||'未设职位')}</small></span></span>`}
function dayChip(d){
 const short=d.job.name;
 const color=d.alt||d.done||!isActive(d.job)?'inactive':soon(d)||overdue(d)?'hot':'';
 return `<small class="${color}"><span>${esc(short)}</span><time>${hm(d.at)}</time></small>`
}
function grid(big=false){
 let [y,m]=month.split('-').map(Number),start=new Date(Date.UTC(y,m-1,1)),offset=(start.getUTCDay()+6)%7,n=new Date(Date.UTC(y,m,0)).getUTCDate(),days=Math.ceil((offset+n)/7)*7;
 let active=events(showAll&&big);
 return `<div class="monthgrid ${big?'big':''}">${Array.from('一二三四五六日').map(d=>'<div class="weekday">'+d+'</div>').join('')}${Array.from({length:days},(_,i)=>{
 let iso=dateStr(new Date(Date.UTC(y,m-1,1+i-offset))),ev=active.filter(e=>e.at.startsWith(iso));
 return `<button title="${esc(ev.map(d=>hm(d.at)+' '+d.job.name+' · '+d.title).join(' / '))}" class="day ${iso===today()?'now':''} ${iso.slice(0,7)!==month?'dim':''} ${big&&iso===focusDate?'chosen':''}" data-act="day:${iso}" aria-label="${iso}，${ev.length} 项日程 ${esc(ev.map(d=>hm(d.at)+' '+d.job.name+' '+d.title).join(' / '))}"><span>${Number(iso.slice(-2))}</span>${big?ev.slice(0,2).map(dayChip).join('')+(ev.length>2?'<small>+'+(ev.length-2)+'</small>':''):''}${ev.length?'<i class="'+(ev.some(d=>!d.done&&!d.alt&&isActive(d.job)&&(soon(d)||overdue(d)))?'hot':ev.every(d=>d.done||d.alt||!isActive(d.job))?'inactive':'')+'"></i>':''}</button>`}).join('')}</div>`
}
const monthNav=(big=false)=>`<div class="row months">${icon('prev','left','上个月',17)}<strong>${month.slice(0,4)}年 ${Number(month.slice(5))}月</strong>${icon('next','right','下个月',17)}${big?btn('today','今天','sub compact'):''}</div>`;
function miniCalendar(){
 return `<section class="card mini"><div class="panelhead"><h2>选考日历</h2>${monthNav()}</div>${grid()}<div class="calkey"><span><i></i>截止日</span><span><i class="hot"></i>3 天内截止</span>${btn('allcal','展开'+ic('right',14),'text')}</div></section>`
}


let section='all',displayMode='rows';
const categories=[['all','全部'],['prepare','准备中'],['process','选考中'],['offer','内定'],['archive','暂缓与结束']];
const groupOf=j=>j.stage<4?'prepare':j.stage<7?'process':j.stage===7?'offer':'archive';
const onList=()=>db.jobs.filter(j=>match(j,query)&&(filter<0||j.stage===filter));
function filteredList(){
 return onList().filter(j=>section==='all'||groupOf(j)===section).sort((a,b)=>{
  let x=next(a),y=next(b);
  if(x&&y)return Number(overdue(x))-Number(overdue(y))||eventOrder(x,y)*(desc?-1:1);
  return !x-!y
 })
}
function buckets(){
 let found=onList();
 return categories.map(([key,text])=>`<button class="groupTab ${section===key?'selected':''}" aria-pressed="${section===key}" data-act="category:${key}">${text} <span>${key==='all'?found.length:found.filter(j=>groupOf(j)===key).length}</span></button>`).join('')
}
function jobsPage(){
 return `<div class="heading"><div><h1>投递管理</h1><p>${db.jobs.length} 家企业 · ${db.jobs.filter(isActive).length} 家跟进中 · ${events().filter(d=>!overdue(d)&&dayGap(d.at)<=7).length} 项日程在 7 天内截止</p></div><div class="row">${btn('posting',ic('search',16)+'核对募集要项')}${btn('newJob',ic('plus')+'添加企业','primary')}</div></div>
 ${weeklyBanner()}<div class="card pipeline"><div class="controls">${searchField(query)}<div class="row">${filterControl()}<div class="modes">${icon('mode:rows','rows','列表视图',17,displayMode==='rows'?'selected':'')}${icon('mode:board','board','看板视图',17,displayMode==='board'?'selected':'')}</div></div></div>
 <div class="groupTabs">${buckets()}</div><div id="rows">${rows()}</div></div>`
}
function stageButton(j){
 return `<label class="stagePick" title="修改投递阶段"><span class="badge st${j.stage}">${stages[j.stage]} ${ic('down',13)}</span><select data-stage="${j.id}" aria-label="${esc(j.name)} · 更改投递阶段">${opts(stages.map((s,i)=>[i,s]),j.stage)}</select></label>`
}
function deadline(j,e){
 if(!e)return `<span class="deadline muted">—</span>`;
 const date=`<time datetime="${e.at}${e.at.length===10?'':'+09:00'}">${e.at.slice(0,4)!==today().slice(0,4)&&view==='jobs'?'<span class="deadlineYear">'+e.at.slice(0,4)+'/</span>':''}${md(e.at)} <span>${hm(e.at)}</span></time>`;
 return `<span class="deadline ${soon(e)||overdue(e)?'urgent':''}" title="${esc(e.title)} · ${eventStamp(e.at)} JST">${date}<small>${soon(e)?ic('clock',12):''}${e.source==='虚构示例'?when(e)+' · 示例':e.source==='平台'?'<span class="dependent">'+when(e)+' · </span>待核实':when(e)}</small></span>`
}
const popupTrigger=j=>`<button type="button" class="btn icon menuButton" data-act="quick:${j.id}" aria-label="${esc(j.name)} · 快捷操作" title="快捷操作" aria-expanded="false">${ic('dots',18)}</button>`;
function companyRow(j){
 const e=next(j),hint=j.group?.match(/【节点·([^】\r\n]+)】/)?.[1].trim()||'';
 const milestone=e?.title||Array.from(hint).slice(0,24).join('')||(j.stage===8?'已暂缓':isActive(j)?'待确认':'—');
 return `<div class="tr entry" data-id="${j.id}"><button class="nameHit" data-act="detail:${j.id}" title="${esc(j.name+' · '+j.role)}">${identity(j)}</button>${stageButton(j)}
 <span class="milestone">${esc(milestone)}</span>${deadline(j,e)}${view==='jobs'?`${personaEntry(j)}<div class="lineActions">${icon('editES:'+j.id,'es','编辑 ES',17)}${icon('newDate:'+j.id,'cal','添加日程',17)}</div>`:''}${popupTrigger(j)}</div>`
}
function board(list){
 const ids=Array.from(new Set(list.map(j=>j.stage))).sort((a,b)=>a-b);
 if(ids.length===1)return `<div class="singleLane">${list.map(boardTicket).join('')}</div>`;
 return `<div class="lanes" style="--cols:${Math.min(4,ids.length)}">${ids.map(k=>{
  let group=list.filter(j=>j.stage===k);
  return `<section class="lane lane${k}"><div class="laneName">${stages[k]} <span>${group.length}</span></div>${group.map(boardTicket).join('')}</section>`
 }).join('')}</div>`
}
function boardTicket(j){
 let e=next(j);
 return `<article class="ticket"><div class="between">${stageButton(j)}${personaEntry(j,'board')}${popupTrigger(j)}</div><button class="nameHit" data-act="detail:${j.id}">${identity(j)}</button>
 <div class="ticketTime">${e?`<span>${esc(e.title)}</span>${deadline(j,e)}`:isActive(j)?btn('newDate:'+j.id,ic('plus',14)+'添加选考节点','text'):'<small>提醒已暂停</small>'}</div></article>`
}
function rows(){
 const list=filteredList(),full=view==='jobs';
 if(!list.length)return `<div class="empty"><h3>${db.jobs.length?'没有符合条件的企业':'从第一家企业开始'}</h3>${db.jobs.length?btn('reset','查看全部企业','text'):btn('newJob','添加企业','text')}</div>`;
 if(full&&displayMode==='board')return board(list);
 return `<div class="tr th"><span>企业 / 职位</span><span>当前阶段</span><span class="milestone">下一节点</span>${btn('sort','截止日期'+ic(desc?'desc':'asc',14),'plain'+(desc?' blue':''),'按截止日期排序，当前'+(desc?'从晚到早':'从早到晚'))}${full?'<span class="fitHeading">人物像</span><span class="lineActions">快速操作</span>':''}<span></span></div>`+
 list.slice(0,full?undefined:6).map(companyRow).join('')+(full?'':btn('jobs','查看全部投递 '+ic('arrow',16),'plain more'))
}
const quick=document.createElement('div');
quick.className='popover';
quick.hidden=true;quick.id='quickList';
document.body.appendChild(quick);
let menuAnchor;
function hideMenu(restore=false){
 if(!menuAnchor)return;
 quick.hidden=true;quick.innerHTML='';
 menuAnchor.setAttribute('aria-expanded','false');if(restore)menuAnchor.focus({preventScroll:true});menuAnchor=null;
}
function quickMenu(id){
 let el=$('[data-act="quick:'+id+'"]'),j=job(id);
 if(menuAnchor===el)return hideMenu(true);
 hideMenu();menuAnchor=el;el.setAttribute('aria-expanded','true');
 quick.innerHTML=`<strong>${esc(j.name)}</strong>${btn('detail:'+id,ic('book',16)+'企业详情','plain')}${btn('persona:'+id,personaIcon()+'人物像','plain')}${btn('logApply:'+id,ic('cal',16)+(j.appliedOn?'修改投递日':'记录投递'),'plain')}${btn('editES:'+id,ic('es',16)+'撰写 ES','plain')}${btn('mockSetup:'+id,ic('mic',16)+'企业模拟','plain')}${btn('planWork:'+id,ic('clock',16)+'倒排计划','plain')}${btn('newDate:'+id,ic('cal',16)+'添加日程','plain')}${btn('newTask:'+id,ic('list',16)+'加入今日待办','plain')}${btn('editJob:'+id,ic('case',16)+'编辑企业','plain')}${link('申请入口',j.url,'plain')}`;
 quick.hidden=false;
 const b=el.getBoundingClientRect(),h=quick.offsetHeight,w=quick.offsetWidth;
 quick.style.left=Math.max(10,Math.min(b.right-w,innerWidth-w-14))+'px';
 const anchorSpace=innerHeight-b.bottom-(innerWidth<=860?81:18);
 quick.style.top=Math.max(8,Math.min(innerHeight-h-8,anchorSpace>=h?b.bottom+5:b.top-h-5))+'px';
 quick.querySelector('button').focus({preventScroll:true})
}
document.addEventListener('click',e=>{if(menuAnchor&&!e.target.closest('.menuButton'))hideMenu()});
window.addEventListener('resize',()=>hideMenu());
window.addEventListener('scroll',()=>hideMenu(),{passive:true});
document.addEventListener('keydown',e=>{
 if(!menuAnchor)return;
 if(e.key==='Escape'){e.preventDefault();hideMenu(true);return}
 const items=Array.from(quick.querySelectorAll('button,a')),n=items.indexOf(document.activeElement);
 if(e.key==='ArrowDown'||e.key==='ArrowUp'||e.key==='Tab'){
  e.preventDefault();items[(n+(e.key==='ArrowUp'||e.shiftKey?-1:1)+items.length)%items.length].focus()
 }
})
function changeStage(el){
 let id=el.dataset.stage,record=job(id);
 const logged=markStage(record,Number(el.value));let ok=save();
 render();
 const focus=$('[data-stage="'+id+'"]')||$('#filter');
 focus?.focus({preventScroll:true});
 toast(ok?record.name+' · 已更新为「'+stages[record.stage]+'」'+(logged?' · 已记录今日投递':''):'仅在本页生效，请备份');
}
function detailBack(){
 if(backJob&&job(backJob))selected=backJob;
 qIndex=backQ;
 if(returnFilters){({section,filter,desc,query}=returnFilters)}
 view=backView;render();window.scrollTo(0,returnScroll)
}


const info=(msg)=>`<div class="info">${ic('info',18)}<div>${esc(msg)}</div></div>`;
function eventRow(e,withJob=false){
 let j=e.job||cur();
 return `<div class="event"><div class="eventdate ${(soon(e)||overdue(e))&&isActive(j)&&!e.alt&&!e.done?'urgent':''}"><b>${md(e.at)}</b><small>${hm(e.at)}</small></div><div class="eventtxt">
 ${btn(withJob?'detail:'+j.id:'event:'+j.id+':'+e.id,esc((withJob?j.name+' · ':'')+e.title),'plain')}
 <small>${e.at.slice(0,4)} · ${e.done?'已完成':e.alt?'备选':!isActive(j)?'已暂停':when(e)} · ${safeURL(e.url)?link(e.source,e.url,'text'):esc(e.source)}${e.source==='平台'?' · 待核对':''}${withJob&&!e.done&&!e.alt&&isActive(j)&&!overdue(e)?btn('planWork:'+j.id+':'+e.id,'倒排','text eventPlan'):''}</small></div>
 ${icon('event:'+j.id+':'+e.id,'es','编辑日程')}${icon('toggleDate:'+j.id+':'+e.id,'check',e.done?'恢复日程':'完成日程',17,e.done?'ticked':'tick')}</div>`
}
function researchPlan(j){
 const story=stories.find(t=>t.id===j.story);
 const related=[story].filter(Boolean);
 const text=`请用日语官方资料研究 ${j.name} 的 ${j.role||'招聘岗位'}${j.group?'（'+j.group+'）':''}，中文说明，ES 与面试用日语。以今天的公开信息为准，列出可点击的原文和日期。公开资料无法确认的地方请保留为问题，区分官方、招聘平台和推测。
${j.url?'参考入口 '+j.url.split(/[?#]/)[0]:''}
${j.links.map(pair=>pair.join(' ')).join('\n')}

我的背景
${db.profile.bio}

我的就活轴
${db.profile.axis}

可选的参考素材（可能含虚构范例，请确认真实经历后使用）
${related.map(s=>s.title+'\n'+s.ja).join('\n')}
${j.tip?'初步思路\n'+j.tip:''}

先核对既卒资格、工作经验的定义和计算基准日、毕业窗口、入社月份、兼报限制、ES 与适性检查各自的截止时间（JST）。若有疑问，先拟一封日语询问邮件。不要代我申请或发送。

按以下顺序整理企业研究
${studyPrompts.map((p,i)=>(i+1)+'. '+p.title+'　'+p.hint).join('\n')}

按以下题目给出可修改的日语草稿，每题列出含换行和不含换行的字数。以真实项目解释为什么选这家公司。只选择能自然支持岗位的一段经历，缺少细节时先提问，不要虚构成果、人名或数字。
${j.es.map((q,i)=>(i+1)+'. '+q.title+'（'+(q.min?q.min+'～':'')+q.max+'字'+(q.min?'':'以内')+'）').join('\n')}
最后给出 3 个针对我的日语面试追问。`;
 dialog('企业研究提问',`<small>这段提问由本机整理。复制给 ChatGPT 之前，可以删去不想分享的信息。不会自动发送。</small><textarea rows="15" id="planText" aria-label="企业研究提问">${esc(text)}</textarea>${btn('copyPlan',ic('copy',16)+'复制提问','primary')}`,null,null,null,true)
}
function calendarPage(){
 const list=events(showAll),onDay=list.filter(e=>e.at.startsWith(focusDate));
 const nextDay=list.find(e=>e.at.slice(0,10)>focusDate&&!e.done&&!e.alt&&isActive(e.job));
 const others=list.filter(e=>!e.at.startsWith(focusDate)).sort((a,b)=>Number(overdue(a))-Number(overdue(b))||eventOrder(a,b));
 const sub=nextDay?btn('day:'+nextDay.at.slice(0,10),'下一项 '+md(nextDay.at)+ic('right',15),'text'):'';
 return `<div class="heading"><div><h1>选考日历</h1><p>日本时间（JST） · ${list.filter(e=>e.at.startsWith(month)).length} 项日程在 ${+month.slice(5)} 月</p></div><div class="row">${btn('ics',ic('download')+'导出日历') }${btn('newDate',ic('plus')+'添加日程','primary')}</div></div>
 <div class="layout agenda">
 <section class="card monthView">
 <div class="panelhead">${monthNav(true)}<label class="checkrow"><input type="checkbox" id="allDates" ${showAll?'checked':''}>显示全部<span>批次与状态</span></label></div>${grid(true)}
 <div class="calkey"><span><i></i>跟进中</span><span><i class="hot"></i>3 天内截止</span>${showAll?'<span><i class="inactive"></i>备选或已停用</span>':''}</div>
 </section>
 <aside>
 <div class="card chosenDay"><div class="panelhead"><h2>${Number(focusDate.slice(5,7))} 月 ${Number(focusDate.slice(8))} 日 <small>周${dow(focusDate)}</small></h2>${icon('newDate','plus','当日新增日程')}</div><div class="inset">${onDay.map(e=>eventRow(e,true)).join('')||`<div class="between"><span class="muted">当天暂无日程</span>${sub}</div>`}</div></div>
 <section class="card agendaList"><div class="panelhead"><h2>${onDay.length?'其他日程':showAll?'全部日程':'跟进日程'} <span class="number">${others.length}</span></h2></div><div class="inset">${others.map(e=>eventRow(e,true)).join('')||'<p class="muted">暂无其他日程</p>'}</div></section>
 </aside></div>`
}
function detailPage(){
 const j=cur();
 const rank=d=>d.done?3:d.alt?2:overdue(d)?1:0;
 const dates=[...j.dates].sort((a,b)=>rank(a)-rank(b)||eventOrder(a,b));
 const stepNames=['方向','业务','比较','岗位','贡献','ES','反问'];
 const filled=studyPrompts.map((p,i)=>!!j.study[i]?.trim());
 const steps=studyPrompts.map((p,i)=>`<button type="button" class="studyStop ${filled[i]?'hasNote':''}" data-study-jump="${i}" aria-controls="studyNote${i}" aria-label="${p.title}${filled[i]?'，有笔记':''}" title="${p.title}">
   <span aria-hidden="true"><i>${i+1}</i>${ic('check',14)}</span>${stepNames[i]}</button>`).join('');
 const fields=studyPrompts.map((p,i)=>`<label class="field studyField"><b><span>${pad(i+1)}</span>${p.title}</b><small>${p.hint}</small>
   <textarea id="studyNote${i}" data-study="${i}" rows="2" placeholder="${['我希望解决…','主要客户和实际案例…','与同业相比…','新人的第一项工作…','我亲自做过…','提炼三题的核心句…','公告日期、来源和想问的问题…'][i]}">${esc(j.study[i])}</textarea></label>`).join('');
 return `<article class="dossier">
 <div class="between dossierBar">
   ${btn('back',ic('left',17)+'返回','plain muted')}
   <div class="row">${btn('editJob:'+j.id,ic('es',16)+'<span>编辑企业</span>','sub amend','编辑企业')}${link('申请入口',j.url)}${btn('editES:'+j.id,'ES 工坊'+ic('arrow',16),'primary','打开 ES 工坊')}</div>
 </div>
 <section class="card pad summary">
  <div class="between">
   <div class="identity">${logo(j)}<div><h1>${esc(j.name)}</h1><small lang="ja">${esc(j.role||'未设职位')}</small></div></div>
   <div class="selectBtn">${badge(j)}${ic('down',15)}<select id="stage" aria-label="更改阶段">${opts(stages.map((s,i)=>[i,s]),j.stage)}</select></div>
  </div>
  ${j.group||j.links.length?`<div class="dossierSources">${j.group?'<span>'+esc(j.group)+'</span>':''}${j.links.map(([t,u])=>link(t,u,'text')).join('')}</div>`:''}
  ${weeklyDetail(j)}${personaStrip(j)}
  ${j.note?info(j.note):''}
  ${j.ask?`<details><summary>向招聘方确认资格 · 日文询问稿</summary><p lang="ja">${esc(j.ask)}</p>${btn('copyAsk',ic('copy',16)+'复制询问稿','sub compact')}</details>`:''}
 </section>
 <div class="layout dossierLayout">
  <section class="card" id="study">
   <div class="panelhead"><h2>企业研究 <span class="fraction" id="studyCount">${filled.filter(Boolean).length} / ${studyPrompts.length}</span></h2>
    <div class="row">${btn('plan',ic('spark',16)+'生成提问','sub compact','结合岗位、个人经历和 ES 题目生成研究提问')}${btn('studyExport',ic('download',16)+'<span>导出笔记</span>','text notesDownload','导出研究笔记')}</div>
   </div>
   <div class="studyIntro"><p>${esc(j.tip||db.profile.axis)}</p></div>
   <div class="studyStops" role="group" aria-label="跳转到研究笔记，打勾表示已填写">${steps}</div>
   <div class="inset research">${fields}
    <div class="between studyEnd"><small>笔记在本机自动保存</small>${btn('detailTop','返回企业资料 '+ic('left',14),'text')}</div>
   </div>
  </section>
  <aside>
   <section class="card dossierDates">
    <div class="panelhead"><h2>选考节点 <span class="fraction">JST</span></h2>${btn('newDate:'+j.id,ic('plus',16)+'添加','text','添加日程')}</div>
    <div class="inset">
     ${dates.length?eventRow(dates[0]):'<p class="muted">暂未记录截止日期。</p>'}
     ${dates.length>1?`<button type="button" class="btn text otherRounds" aria-controls="dossierMore" aria-expanded="false" data-act="detailRounds"><span>其余 ${dates.length-1} 项</span>${ic('down',15)}</button><div id="dossierMore">${dates.slice(1).map(d=>eventRow(d)).join('')}</div>`:''}
     ${!isActive(j)?'<small class="dateCaption">当前阶段已暂停提醒。</small>':dates.some(d=>d.alt)?'<small class="dateCaption">备选不提醒，点铅笔可切换批次。</small>':''}
    </div>
    <div class="dossierTools">${btn('posting:'+j.id,ic('search',17)+'核对募集要项','plain')}${btn('mockSetup:'+j.id,ic('mic',17)+'企业模拟','plain')}${btn('newTask:'+j.id,ic('plus',17)+'添加待办','plain')}</div>
   <div class="companyPlan">${btn('coach:company:'+j.id,ic('spark',16)+'AI 面试','text')}${btn('planWork:'+j.id,ic('cal',16)+'倒排准备计划','text')}${btn('rehearse:'+j.id,ic('mic',16)+'经历追问','text')}</div>
   </section>
  </aside>
 </div></article>`
}
document.addEventListener('click',e=>{
 const el=e.target.closest('.dossier button');
 if(!el)return;
 if(el.hasAttribute('data-study-jump')){
  const field=document.getElementById(el.getAttribute('aria-controls'));
  field.focus({preventScroll:true});
  field.closest('label').scrollIntoView({block:'start'});
 }
 if(el.dataset.act==='detailRounds'){
  el.setAttribute('aria-expanded',String(el.getAttribute('aria-expanded')!=='true'));
 }
 if(el.dataset.act==='detailTop'){
  $('.dossier [data-act="back"]').focus({preventScroll:true});
  window.scrollTo(0,0)
 }
});
document.addEventListener('focusin',e=>{
 if(!e.target.matches('#study [data-study]'))return;
 for(const stop of document.querySelectorAll('#study [data-study-jump]')){
  if(stop.dataset.studyJump===e.target.dataset.study)stop.setAttribute('aria-current','step');
  else stop.removeAttribute('aria-current');
 }
});
document.addEventListener('input',e=>{
 const field=e.target;
 if(!field.matches('#study [data-study]'))return;
 const i=field.dataset.study,stop=$(`[data-study-jump="${i}"]`),filled=!!field.value.trim();
 stop.classList.toggle('hasNote',filled);
 stop.setAttribute('aria-label',studyPrompts[i].title+(filled?'，有笔记':''));
});
const storyOpts=id=>opts(stories.map(s=>[s.id,s.title]),id);
const jobOpts=id=>opts(db.jobs.map(j=>[j.id,j.name+(j.role?' · '+j.role:'')]),id);
const delBtn=act=>btn(act,ic('trash',16)+'删除','text danger');
const urlField=(label,val)=>fld(label,input('url',val,'type="url" placeholder="https://"'));
function validUrl(s){if(!s)return true;if(safeURL(s)&&!new URL(s).username&&!new URL(s).password)return true;toast('请填写不含登录信息的 http 或 https 网址');return false}
const dateField=at=>`<div class="two">
 ${fld('截止日期（JST）',input('at',at.slice(0,10),'type="date" min="1900-01-01" max="9999-12-31" '+(at?'required':'')))}
 ${fld('时刻（可选）',input('clock',at.slice(11),'type="time" step="60"'))}
 </div><div class="row"><small>时刻未定时请留空。</small><button type="button" class="btn text" data-clear-clock>清除时刻</button></div>`;
box.addEventListener('click',e=>{
 if(!e.target.closest('[data-clear-clock]'))return;
 const clock=box.querySelector('input[name=clock]');
 clock.value='';clock.focus()
});
function readEventAt(form){
 const {at,clock}=form;
 delete form.clock;
 return clock ? at+'T'+clock : at;
}
const titleField=title=>fld('节点名称',input('title',title,'maxlength="60" placeholder="例如 ES 提交" '+(title?'required':'')));
function editJob(id){
 let orig=job(id),j=orig||{id:keyID(),stage:0,story:'chrome',links:[],study:[],es:formES(),dates:[],ask:''};
 dialog(orig?'编辑企业':'添加企业',`<div class="two">${fld('企业名称',input('name',j.name,'autofocus required maxlength="80"'))}${fld('职位',input('role',j.role,'maxlength="100"'))}
 ${fld('批次或渠道',input('group',j.group,'placeholder="例如 新卒採用"'))}${fld('当前阶段',`<select name="stage">${opts(stages.map((s,i)=>[i,s]),j.stage)}</select>`)}</div>
 ${urlField('申请入口',j.url)}
 ${!orig?titleField('')+dateField(''):''}
 ${fld('申请资格与注意事项',`<textarea name="note" rows="3">${esc(j.note)}</textarea>`)}
 ${fld('关联经历',`<select name="story">${storyOpts(j.story)}</select>`)}
 ${fld('ES 切入点',`<textarea name="tip" rows="2">${esc(j.tip)}</textarea>`)}`,f=>{
 f.name=f.name.trim();if(!f.name)return toast('请填写企业名称');
 if(!validUrl(f.url))return;
 if(!orig)f.at=readEventAt(f);
 if(!orig&&(!!f.at!==!!f.title?.trim()||f.at&&!isEventAt(f.at)))return toast('请同时填写节点名称和截止日期，或同时留空');
 if(!orig&&f.at)j.dates.push({id:keyID(),title:f.title.trim(),at:f.at,source:'个人记录',url:f.url,done:false,alt:false});
 delete f.title;delete f.at;markStage(j,Number(f.stage));delete f.stage;Object.assign(j,f);
 if(!orig){db.jobs.unshift(j);query='';filter=-1}
 finish(orig?'企业信息已更新':'已添加企业');
 if(!orig)go('detail',j.id)
 },'保存',orig?delBtn('deleteJob:'+id):'',true)
}
function editDate(id,did){
 if(!db.jobs.length)return editJob();
 let orig=job(id)?.dates.find(d=>d.id===did),d=orig||{id:keyID(),title:'',at:id?today():focusDate,url:'',source:'个人记录',done:false,alt:false};
 dialog(orig?'编辑日程':'添加日程',`${orig?'<h3>'+esc(job(id).name)+'</h3>':fld('关联企业',`<select name="job">${jobOpts(id||selected)}</select>`)}
 ${titleField(d.title)}${dateField(d.at)}${urlField('来源链接（可选）',d.url)}
 <label class="checkrow"><input name="alt" type="checkbox" ${d.alt?'checked':''}>备选批次，不加入提醒和导出</label>
 <label class="checkrow"><input name="done" type="checkbox" ${d.done?'checked':''}>已完成</label>`,f=>{
 f.at=readEventAt(f);
 if(!f.title.trim()||!isEventAt(f.at))return toast('请填好名称和日期');
 if(!validUrl(f.url))return;
 if(d.at!==f.at||d.url!==f.url||d.title!==f.title)d.source='个人记录';
 Object.assign(d,{title:f.title.trim(),at:f.at,url:f.url,alt:!!f.alt,done:!!f.done});
 let j=job(id||f.job);if(!orig){j=job(f.job);j.dates.push(d)}
 focusDate=f.at.slice(0,10);month=focusDate.slice(0,7);
 if(view==='calendar'&&(d.alt||d.done||!isActive(j)))showAll=true;
 finish('日程已保存')
 },'保存',orig?delBtn('deleteDate:'+id+':'+did):'')
}
function editTask(tid,id){
 let t=task(tid);
 dialog(t?'编辑待办':'添加待办',`${fld('任务',input('title',t?.title,'autofocus required maxlength="150"'))}${fld('关联企业',`<select name="job"><option value="">不关联</option>${jobOpts(t?.job||id)}</select>`)}${fld('计划日期（日本时间，留空表示今天）',input('due',t?.due,'type="date" min="1900-01-01" max="9999-12-31"'))}${fld('点击任务时打开',`<select name="action">${opts([['detail','企业详情'],['es','ES 工坊'],['study','企业研究'],['oral','口语模拟']],t?.action)}</select>`)}`,f=>{
 if(!f.title.trim())return toast('请填写待办内容');
 if(!f.job&&f.action==='oral')return toast('请为企业模拟选择一家企业');
 if(t)Object.assign(t,f);else db.tasks.push({...f,id:keyID(),done:false});
 taskScope=taskBucket(t||db.tasks.at(-1));
 finish(t?'已更新待办':'已添加到今日待办')
 },'保存',t?delBtn('deleteTask:'+tid):'')
}
function alerts(){let es=events();dialog('日程提醒',`<small>日本时间 · 待核实的时间请以 MyPage 为准。</small><div>${es.map(e=>eventRow(e,true)).join('')||'<p>当前没有待办日程。</p>'}</div>${btn('calendar','进入选考日历 '+ic('arrow'),'primary')}`)}
function ics(){
 let es=events().filter(d=>!overdue(d));if(!es.length)return toast('没有可导出的未来日程');
 dialog('导出日历',`<p>导出 ${es.length} 项跟进中的日程，文件含企业和节点名称。时刻未定的日程按全天导出，提前 1 天提醒。已定时刻的日程还会提前 1 小时提醒。实际提醒取决于日历客户端。</p><div>${es.map(e=>`<div class="exportline">${esc(e.job.name+' · '+e.title)}<small>${eventStamp(e.at)} JST ${e.source==='平台'?'· 待核对':''}</small></div>`).join('')}</div><small>日后更改手帖不会同步到已导入的日历。</small>`,()=>{box.close();dl('就活日程-'+today()+'.ics',makeICS(es),'text/calendar;charset=utf-8')},'下载 .ics')
}


const hiringRules=[
 ['毕业时间与既卒资格',/既卒|新卒|卒業|修了|卒見込|[2２][0-9０-９]卒|学位|大学院|短大|修士|学士|第二新卒/,'核对学历、学位与毕业时间的要求。若写的是「卒業後〇年以内」，确认计算到申请日还是入社日。'],
 ['工作经历',/正社員|職[務歴]|就業|勤務経験|就職経験|アルバイト|インターン|社会人経験|実務経験|就労/,'核对起算时间、累计月数，以及兼职和实习是否计入。'],
 ['海外渠道与语言要求',/留学|海外[大小在居経]|海外に|海外の大学|帰国子女|[語国]籍|日本語|英語|TOEIC|TOEFL|JLPT|ビジネスレベル/i,'分开确认留学时长、居住地、语言等级和现场参加要求。'],
 ['入社、截止与兼报',/入社|締[め切]|〆|期限|期日|必着|応募期間|併願|重複|再応募|選考歴|応募歴|エントリー期間|[0-9０-９]{1,2}[月／/][0-9０-９]{1,2}/,'区分预报名、正式 ES、测评与入社。核对年份、时区和其他渠道的报名限制。']
];
const examples=[
 ['chrome',/開発|プログラミング|実装|設計|エンジニア|UX|アプリ|プロダクト|デジタル|システム|ツール/i],
 ['service',/小売|店舗|接客|サービス|顧客対応|サポート|カスタマー|導入支援|利用者/],
 ['contest',/リーダー|チーム|プロジェクト|マネジメント|協力|協働|主体性/],
 ['research',/調査|研究|検証|分析|仮説|論理|リサーチ/],
 ['dialogue',/対立|合意形成|交渉|利害調整|意見の調整|部門間調整|対話|折衝/]
];
function posting(id){
 const target=job(id);
 dialog('核对募集要项',`<small>粘贴招聘页的日文原文。手帖在本机分组摘录含关键词的句子，方便你核对上下文。不会自动判定资格。</small>
 ${db.profile.bio?'<div class="guide preserve">'+esc(db.profile.bio)+'</div>':''}
 <textarea id="jd" aria-label="日文募集要项" autofocus rows="6" maxlength="60000" placeholder="応募資格、対象者、入社時期、選考フロー、仕事内容…"></textarea>
 <div class="row">${btn('scan',ic('search',16)+'提取要点','primary')}${btn('clearScan','清空','sub')}</div><div id="scanOut" class="stack"></div>`,null,null,null,true)
 const el=$('#jd'),out=$('#scanOut');
 let excerpt='',chosen=null;
 el.oninput=()=>{out.innerHTML=''};
 box.querySelector('[data-act="clearScan"]').onclick=()=>{el.value='';el.oninput();el.focus()};
 box.querySelector('[data-act="scan"]').onclick=()=>{
  out.innerHTML='';excerpt='';chosen=null;
  const lines=[...new Set(el.value.split(/\n+|(?<=。)/u).map(s=>s.trim()).filter(Boolean))];
  if(!lines.length){toast('请粘贴一段日文募集要项');return}
  let kept=new Set(),summary=[];
  const groups=hiringRules.map(([title,pattern,note])=>{
   const found=lines.filter(s=>pattern.test(s)),list=found.slice(0,10);
   list.forEach(s=>kept.add(s));
   return `<section class="scanGroup"><h3>${title} <span class="number">${found.length}</span></h3>
   ${found.length?`<small>${note}</small><ul>${list.map(t=>'<li lang="ja">'+esc(t)+'</li>').join('')}</ul>${found.length>10?'<small>仅摘录前 10 条，请核对其余原文。</small>':''}`:'<small>没有匹配到关键词，仍需核对原文。</small>'}</section>`
  }).join('');
  const picks=examples.map(([story,pattern])=>{
   const line=lines.find(t=>pattern.test(t));
   const matched=stories.find(s=>s.id===story)||stories[sampleStories.findIndex(s=>s.id===story)];
   return line&&[matched,line.match(pattern)[0]]
  }).filter(hit=>hit?.[0]).slice(0,3);
  const advice=picks.map(([s,kw])=>{
   summary.push('「'+kw+'」可参考经历「'+s.title+'」。'+s.fit);
   return `<p><b>${esc(kw)} → ${esc(s.title)}</b><br>${esc(s.fit)}</p>`
  }).join('');
  chosen=picks[0]?.[0];
  excerpt=[...kept,...summary].join('\n');
  out.innerHTML=groups+(advice?`<div class="scanGroup"><h3>可参考的经历示例</h3>${advice}</div>`:'')+
   `<small>摘录可能省略前提和例外。报名时请回看完整公告与个人 MyPage。</small>${excerpt?btn('keepScan',target?'追加到「岗位与新人培养」笔记':'用摘录新建企业','primary'):''}`;
  const saveBtn=out.querySelector('button');
  if(saveBtn)saveBtn.onclick=()=>{
   if(target){target.study[3]=[target.study[3],'募集要项摘录 · '+today(),excerpt].filter(Boolean).join('\n\n');finish('已追加到研究笔记')}
   else {editJob();let tip=box.querySelector('[name=tip]');box.querySelector('[name=note]').value=excerpt;if(chosen){box.querySelector('[name=story]').value=chosen.id;tip.value=chosen.fit}}
  };
  box.scrollTo({top:out.offsetTop-88,behavior:'smooth'});
 }
}


/* Keep the company, the question and the answer in view while drafting. */
function writingTopic(q) {
 const title=q?.title||'';
 if(/志望|選ぶ理由|志願|応募理由/.test(title))return ['志望動機','从一项业务说起，写清你被什么吸引，再用一段经历说明能贡献什么。'];
 if(/キャリア|将来|年後|目指す/.test(title))return ['职业规划','从第一年要交付的工作写起，再讲你想独立负责哪一环、为什么。'];
 if(/入社|やりたい|実現したい/.test(title))return ['入社目标','选一个工作场景，先说用户哪一步有困难，再写你会和谁一起验证改善。'];
 if(/成果|成し遂げ|力を入れ|ガクチカ/.test(title))return ['成果经历','交代发生了什么变化、你做了什么决定，以及这个决定怎样影响了结果。'];
 if(/自己[ＰP][ＲR]|強み|長所/.test(title))return ['自我优势','用一件真实的小事讲清你的优势，结尾说明入社后会在哪项工作中用到它。'];
 return ['','先用一句话正面回答，再用具体行动和结果支撑你的判断。'];
}
function writingAdvice(j,q,s){
 const [label,hint]=writingTopic(q);
 const note=j.tip;
 return `<section class="writingBrief">
   <h3>${ic('spark',18)}${label?label+'的写法':'这道题怎么写'}</h3>
   <p>${hint}</p>${note?`<p class="writingHint">${esc(note)}</p>`:''}
 </section>
 <section class="writingStory">
   <h3>${ic('book',18)}${esc(s.title)}</h3>
   <small>日语示例 · ${esc(s.fit)}</small>
   <p lang="ja">${esc(s.ja)}</p>
   ${btn('story:'+s.id,ic('mic',17)+'练习这段经历的追问','text')}
 </section>`;
}
function writingReference(j){
 const notes=studyPrompts.map((p,i)=>j.study[i]?.trim()?`<section><h3>${esc(p.title)}</h3><p>${esc(j.study[i])}</p></section>`:'').join('');
 return `<div class="writingReference"><section><h3>我的就活轴</h3><p>${esc(db.profile.axis||'在个人资料里写下你看重的工作内容。')}</p></section>
 ${notes||'<small>这家企业还没有研究笔记。先从一个感兴趣的项目开始。</small>'}
 ${btn('study:'+j.id,'补充企业研究 '+ic('arrow'))}</div>`
}
function writingFocusLabel(on){
 const path=on?'M9 3v6H3m12-6v6h6M9 21v-6H3m12 6v-6h6':'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6';
 return `<svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>${on?'退出专注':'专注写作'}`;
}
function esPage(){
 const j=cur(),q=currentQ();
 const s=stories.find(t=>t.id===j.story)||stories[0];
 const focused=!!(q&&$('.eslayout.writingFocused'));
 return `<div class="heading writingHeading"><div><h1>ES 工坊</h1><p>提交前，请核实个人经历和 MyPage 的字数规则。</p></div>
 <div class="row writingLinks">${btn('detail:'+j.id,ic('book',17)+'企业研究')}${j.url?link('申请入口',j.url,'sub'):''}</div></div>
 <div class="layout eslayout${focused?' writingFocused':''}">
 <section class="card editor">
   <div class="panelhead">
     <label class="writingTarget">${identity(j)}${ic('down',17)}
      <select id="esJob" aria-label="选择企业与职位">${jobOpts(j.id)}</select>
     </label>
     <div class="row">
     ${q?`<button type="button" data-act="writingFocus" class="btn sub compact" aria-pressed="${focused}" title="按 Esc 退出专注写作">${writingFocusLabel(focused)}</button>`:''}
     ${icon('exportText','download','导出全部回答',19)}</div>
   </div>
   <div class="qbar" aria-label="ES 题目">
     ${j.es.map((q,i)=>{const [label]=writingTopic(q);return `<button type="button" class="btn plain ${i===qIndex?'chosen':''}" data-act="question:${i}" ${i===qIndex?'aria-current="true"':''} title="${esc(q.title)}">${label?`<span>${pad(i+1)}</span>${label}`:'第 '+(i+1)+' 题'}</button>`}).join('')}
     ${btn('addQ',ic('plus',15)+'添加题目','plain')}
   </div>
   ${q?`<div class="inset stack">
    <div class="between writingQuestion"><h3 lang="ja" id="writingQuestion">${esc(q.title)}</h3>${icon('editQ','es','修改题目与字数要求')}</div>
    <div class="writingBox">
     <textarea id="answer" aria-label="日语回答" aria-describedby="writingQuestion counter checked" lang="ja" spellcheck="false" placeholder="在这里用日语开始写作…">${esc(q.text)}</textarea>
     <div class="writingMeter">
      <div class="between limit"><span>${q.min?q.min+'–':''}${q.max} 字${q.min?'':'以内'}</span><span id="counter"></span></div>
      <div class="writingTrack" aria-hidden="true"><div></div>${q.min&&q.min<q.max?`<i style="left:${q.min*100/q.max}%"></i>`:''}</div>
      <div class="between limit"><span id="checked"></span><span id="saved">${conflict?'保存已暂停':'本机自动保存'}</span></div>
     </div>
    </div>
    <div class="row wraprow bottomBtns">
     ${btn('versions',ic('history',16)+'历史版本 ('+q.history.length+')','text')}
     ${btn('preflight',ic('list',16)+'提交前检查','sub push')}
     ${btn('keep','保存版本','sub')}
     ${btn('copyES',ic('copy',16)+'复制回答','primary')}
    </div>
    </div>`:'<div class="empty">添加题目后开始写作</div>'}
 </section>
 <aside><section class="card pad stack writingSupport">
   <div class="seg">${btn('tip','写作思路','plain '+(side==='tip'?'on':''))}${btn('reference','研究笔记','plain '+(side==='reference'?'on':''))}</div>
   ${side==='tip'?writingAdvice(j,q,s):writingReference(j)}
 </section></aside></div>`;
}
function counts(){
 const q=currentQ();if(!q)return;
 const n=Array.from(q.text).length,non=Array.from(q.text.replace(/[\r\n]/g,'')).length;
 const tooLong=n>q.max,tooShort=non<q.min,empty=!q.text.trim();
 const status=tooLong?'over':empty?'empty':tooShort?'short':'good';
 const meter=$('.writingMeter');
 if(!meter.dataset.status){const bar=$('.eslayout .qbar'),tab=bar.querySelector('.chosen');if(tab)bar.scrollLeft=tab.offsetLeft+tab.offsetWidth+12-bar.clientWidth}
 meter.dataset.status=status;
 meter.style.setProperty('--filled',Math.min(n*100/q.max,100)+'%');
 $('#counter').innerHTML=`<strong>${n} 字</strong><span>不含换行 ${non} 字</span>`;
 const msg=tooLong?'含换行超出 '+(n-q.max)+' 字':empty?'尚未作答':tooShort?'不含换行还差 '+(q.min-non)+' 字':'还可写 '+(q.max-n)+' 字';
 $('#checked').innerHTML=(status==='good'?ic('check',15):status==='over'?ic('info',15):'')+msg;
}
function toggleWritingFocus(){
 const layout=$('.eslayout'),el=$('[data-act="writingFocus"]');
 if(!layout||!el)return;
 const on=layout.classList.toggle('writingFocused');
 el.setAttribute('aria-pressed',String(on));el.innerHTML=writingFocusLabel(on);
 if(on){$('#answer').focus({preventScroll:true});window.scrollTo(0,0)}
 else {el.focus({preventScroll:true});el.scrollIntoView({block:'nearest'})}
}
function editQ(isNew){
 let q=isNew?{text:'',title:'',min:0,max:400,history:[]}:currentQ();
 dialog(isNew?'添加题目':'编辑题目',fld('题目',`<textarea name="title" autofocus rows="3" required>${esc(q.title)}</textarea>`)+`<div class="two">${fld('最少字数',input('min',q.min,'type="number" required min="0" max="999999"'))}${fld('最多字数',input('max',q.max,'type="number" required min="1" max="999999"'))}</div>`,f=>{
 if(!f.title.trim()||Number(f.min)>Number(f.max))return toast('请检查题目和字数范围');
 Object.assign(q,{title:f.title.trim(),min:Number(f.min),max:Number(f.max)});if(isNew){cur().es.push(q);qIndex=cur().es.length-1}
 finish()
 },'保存',isNew?'':delBtn('deleteQ'))
}
function versions(){
 let q=currentQ();dialog('历史版本',q.history.length?`<p>恢复前会保留当前稿。</p>${q.history.map((h,i)=>`<details><summary>${esc(h.label)} · ${Array.from(h.text).length} 字</summary><p lang="ja" class="preserve">${esc(h.text)}</p>${btn('restoreQ:'+i,'恢复此版本','primary compact')}</details>`).join('')}`:'<p>编辑时会自动保存当前稿。改写前可用「保存版本」留下副本。</p>',null,null,null,true)
}
/* Questions and timer controls stay independent of stored notes. */
let interviewLimit=60,tick=null,seconds=interviewLimit,until;
function practicePage(){
 const s=stories.find(t=>t.id===storyId)||stories[0];
 requestAnimationFrame(()=>{
  const rail=$('.storyRail .storyList'),item=$('.storyRail .active');
  if(rail&&item&&rail.scrollWidth>rail.clientWidth)rail.scrollLeft=item.offsetLeft-(rail.clientWidth-item.offsetWidth)/2;
 });
 const noteKey=s.id+'_'+question;
 const marked=t=>t.questions.filter((_,i)=>db.notes[t.id+'_'+i]?.trim()).length;
 const total=stories.reduce((sum,t)=>sum+t.questions.length,0);
 const savedNotes=stories.reduce((sum,t)=>sum+marked(t),0);
 const number=question+1;
 return `<div class="heading interviewHeading"><div><h1>面试练习</h1><p>用日语回答追问。计时器不录音，回答要点保存在本机。</p></div>${btn('random',ic('refresh',16)+'随机一题')}</div>
 <div class="layout practice">
  <section class="card storyRail">
   <div class="panelhead"><h2>经历素材 <span class="number">${stories.length}</span></h2></div>
   <div class="storyList">
   ${stories.map((t,i)=>`<button type="button" data-act="story:${t.id}" aria-pressed="${s.id===t.id}" class="btn plain ${s.id===t.id?'active':''}">
    <span class="storyStamp" aria-hidden="true">${ic(['es','case','book','building','grid'][i]||'list',18)}</span>
    <span class="storyName"><b>${esc(t.title)}</b><small>${esc(t.tag)}</small></span>
    ${ic('right',16)}</button>`).join('')}
   </div>
   <div class="interviewTotal"><div class="between"><small>已写要点</small><b id="interviewCount">${savedNotes} / ${total}</b></div>
   <progress value="${savedNotes}" max="${total}" aria-label="已写要点的追问数"></progress></div>
  </section>
  <div class="stack interviewMain">
   <section class="card pad stack interviewCard">
    <div class="between">
     <h2>${esc(s.title)}</h2>
     <div class="questionSet"><span>追问</span>${s.questions.map((_,i)=>`<button type="button" data-act="interviewQuestion:${i}" aria-label="第 ${i+1} 道追问" aria-pressed="${number===i+1}">${i+1}</button>`).join('')}</div>
    </div>
    <div class="prompt">
     <h2 lang="ja">${esc(s.questions[question])}</h2>
     <div class="row timer">
      <div class="interviewClock"><span class="timeRing" aria-hidden="true"></span><strong id="clock" role="timer">${formatInterviewTime()}</strong></div>
      <select aria-label="每题限时" id="interviewLimit">${opts([30,60,90,120].map(n=>[n,n+' 秒']),interviewLimit)}</select>
      ${btn('timer',ic('play',16)+'开始练习','primary compact')}
      ${icon('restart','refresh','重置计时')}
      ${btn('nextPrompt','下一题 '+ic('arrow',16),'text push')}
     </div>
    </div>
    <div class="interviewGuide"><div>${ic('spark',18)}<b>回答提示</b></div><p>${esc(s.note)}</p></div>
    <label class="field">
     <span class="between">我的回答要点<small id="noteStatus">${conflict?'保存已暂停':'每题分别保存'}</small></span>
     <textarea id="practiceNote" placeholder="当时发生了什么？我做了什么判断，结果如何？" rows="4">${esc(db.notes[noteKey])}</textarea>
    </label>
   </section>
   <details class="card pad interviewExample"><summary>查看日语经历示例</summary><small>${esc(s.fit)}</small><p lang="ja">${esc(s.ja)}</p>${btn('copyStory',ic('copy',15)+'复制示例','sub compact')}</details>
  </div>
 </div>`;
}
function formatInterviewTime(){return pad(Math.floor(seconds/60))+':'+pad(seconds%60)}
function showClock(){
 const clock=$('#clock');if(!clock)return;
 clock.textContent=formatInterviewTime();
 const container=clock.parentElement;
 container.style.setProperty('--left',seconds/interviewLimit*100+'%');
 container.classList.toggle('ending',seconds<=10);
 $('#interviewLimit').disabled=!!tick;
 $('[data-act="timer"]').innerHTML=tick?ic('pause',16)+'暂停':seconds===interviewLimit?ic('play',16)+'开始练习':seconds?ic('play',16)+'继续':'重新开始';
}
function stopTimer(){clearInterval(tick);tick=null;seconds=interviewLimit}
function updateInterviewTime(){
 const n=Math.max(0,Math.ceil((until-Date.now())/1000));
 if(n===seconds)return;
 seconds=n;
 if(!seconds){clearInterval(tick);tick=null;toast('时间到，试着用一句话收尾。')}
 showClock();
}
function timer(){
 if(tick){updateInterviewTime();clearInterval(tick);tick=null}
 else{if(!seconds)seconds=interviewLimit;until=Date.now()+1000*seconds;tick=setInterval(updateInterviewTime,125)}
 showClock();
}
document.addEventListener('click',e=>{
 const act=e.target.closest('[data-act]')?.dataset.act;
 if(!act)return;
 if(act==='writingFocus')toggleWritingFocus();
 if(act.startsWith('interviewQuestion:')){
  const i=Number(act.split(':')[1]);
  if(i!==question){question=i;render();$('[data-act="'+act+'"]')?.focus({preventScroll:true})}
 }
 if(['tip','reference','keep'].includes(act)&&$('#answer')){
  const input=$('#answer'),start=input.selectionStart,end=input.selectionEnd,top=input.scrollTop;
  requestAnimationFrame(()=>{const next=$('#answer');if(next&&next!==input&&next.value===input.value){next.setSelectionRange(start,end);next.scrollTop=top}});
 }
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!e.isComposing&&!box.open&&$('.writingFocused'))toggleWritingFocus()
});
document.addEventListener('change',e=>{
 if(e.target.id==='interviewLimit'){interviewLimit=Number(e.target.value);stopTimer();showClock()}
});
document.addEventListener('input',e=>{
 if(e.target.id!=='practiceNote')return;
 requestAnimationFrame(()=>{
  if(!$('#interviewCount'))return;
  const n=stories.reduce((sum,t)=>sum+t.questions.filter((_,i)=>db.notes[t.id+'_'+i]?.trim()).length,0);
  const progress=$('.interviewTotal progress');
  progress.value=n;
  $('#interviewCount').textContent=n+' / '+progress.max;
  $('#noteStatus').textContent=$('#warning').hidden?'已保存到本机':'保存已暂停';
 });
});


// 同一道题共享复习进度，每家企业的改写和复盘分开记录。
function writingKey(q,j=mock?.job){
 return j&&q.n?'firm-'+j.id+':q'+q.n:q.key
}
function writingFor(q,j=mock?.job){
 return db.speaking[writingKey(q,j)]||blankOral()
}
function touchWriting(q){
 return db.speaking[writingKey(q)]??=blankOral()
}

// 仅依据当前岗位名称选择练习方向。岗位名称不明时使用通用问题。
const practiceByRole=[
 [/デザイ|设计|設計職|\b(?:ui|ux|designer|design)\b/i,
  '从用户观察中找到设计问题','观察一次用户操作，画出两个方案，再请用户完成同一个任务',
  '若手のデザイナーが利用者の声を聞き、デザインを見直した例を教えていただけますか。'],
 [/データ|数据|數據|統計|分析|機械学習|机器学习|\b(?:data|analytics|ml)\b/i,
  '用数据支持业务判断','先明确要做的决定，再选取指标，核对数据能否支持结论',
  '分析の結果を現場の方に伝える際、どのような工夫をされていますか。'],
 [/コンサル|咨询|諮詢|consult/i,
  '把模糊的问题拆成可以验证的假设','访谈一位业务负责人，找出影响判断的关键事实',
  'お客様への聞き取りを通じて、当初の仮説が変わった事例を伺えますか。'],
 [/営業|销售|銷售|セールス|sales|account executive/i,
  '听懂客户的顾虑并提出合适的方案','先问客户现在如何做，再确认最希望改善的环节',
  '新人が商談に同行した後、先輩からどのようなフィードバックを受けられますか。'],
 [/カスタマー|サポート|顧客支援|客服|客户成功|customer|support/i,
  '把客户的困惑转成可操作的解决步骤','复现一个常见问题，写下处理步骤，再请客户确认是否解决',
  'お客様から寄せられたご意見を、製品やサービスの改善につなげた例を教えていただけますか。'],
 [/マーケ|広報|宣传|营销|市場調査|marketing|\bpr\b/i,
  '判断哪类人需要什么信息','选定一个受众，比较两种表达方式带来的行动差异',
  '施策の効果を振り返るとき、数字とお客様の声をどのように組み合わせていますか。'],
 [/企画|プロダクト|プロジェクト|产品|產品|项目管理|策划|product|project|\bpm\b/i,
  '在多项需求中安排优先级','找出最影响用户的一步，和团队商量如何用小范围试验验证效果',
  '複数の部署から異なる要望が出たとき、優先順位をどのように決めていますか。'],
 [/研究|研发|品質|生産|制造|製造|research|quality|manufactur/i,
  '通过试验查明原因并验证改进效果','定义合格标准，固定其他条件，比较调整前后的差异',
  '試験の結果が予想と異なったとき、チームでどのように原因を調べていますか。'],
 [/エンジニア|システム|プログラマ|開発|技術職|工程师|開發|开发|运维|engineer|developer|software|\b(?:se|it|sre)\b/i,
  '把需求转成可测试的功能','选一个具体操作，说明正常时的预期结果，再补充一项异常测试',
  '入社一年目のエンジニアが設計や実装についてレビューを受ける機会を教えていただけますか。'],
 [/接客|販売|店舗|ホテル|サービス|餐饮|零售|服务|service|retail/i,
  '根据顾客反应调整沟通方式','观察顾客在哪一步犹豫，用一个问题确认需要哪种帮助',
  '接客の中で気づいた改善点を、現場の皆さんで共有する機会はありますか。'],
 [/人事|経理|総務|事務|財务|行政|人力|会計|accounting|finance|\bhr\b/i,
  '准确处理信息并协调交付时间','梳理一次交接，说明谁负责核对资料以及发现遗漏后如何处理',
  '入社後に業務の流れを覚える際、どのような確認や相談の機会がありますか。']
];
function practiceGuide(j){
 const role=(j.role||'').normalize('NFKC');
 const [,skill,step,ask]=practiceByRole.find(([pattern])=>pattern.test(role))||
  [null,'把一项任务做完并验证结果','从岗位说明中选一项职责，说明会向谁请教、先做什么、怎样确认效果',
   '入社一年目に任される仕事と、その仕事で特に期待されることを教えていただけますか。'];
 return {skill,step,ask}
}
function interviewQuestionFor(j){
 return j.study[6]?.trim()||practiceGuide(j).ask
}
function roleTip(j,q){
 const {skill,step}=practiceGuide(j);
 const topic=[q.title,q.prompt].join(' ');
 if(!q.n)return '口头用「御社」。先说这家企业的哪项业务吸引你，再举一个入社后想尝试的做法，例如'+step+'。';
 if(q.n===1||/自己紹介/.test(topic))return '结尾用一句话说明你怎样'+skill+'，把具体过程留给追问。';
 if(/志望|軸|企業選び|業界|仕事選び/.test(topic))return '这家企业的哪项工作需要你'+skill+'？解释这项工作为什么吸引你。';
 if(/キャリア|入社後|将来|挑戦|実現|目標/.test(topic))return '说一个入社后想尝试的具体做法，例如'+step+'。';
 if(/チーム|協力|協働|意見|リーダー|対立/.test(topic))return '要和同事一起'+skill+'，你会如何分工？选一次实际合作来说明。';
 if(/失敗|弱み|課題|挫折|苦手|困難/.test(topic))return '先说当时忽略了什么。如果下一次要'+skill+'，你会如何避免重犯？';
 return '选一个真实行动，说明你如何'+skill+'。用对方的反馈或一个前后变化收尾。'
}
function briefButton(j){
 return btn('brief:'+j.id,ic('download',15)+'导出面试速记','text')
}
function exportBrief(j){
 const cards=mockCards('company',j),guide=practiceGuide(j),date=today();
 const lines=[j.name+(j.role?'　｜　'+j.role:''),'面试速记　'+date+'　JST','',
  '岗位重点　'+guide.skill,'练习场景　'+guide.step];
 if(j.tip?.trim())lines.push('岗位提醒　'+j.tip);
 ['我的就活轴','公司与业务','同业比较','岗位与新人培养','我的经历与贡献','ES 要点'].forEach((label,i)=>{
  if(j.study[i]?.trim())lines.push(label+'　'+j.study[i])
 });
 cards.forEach((q,i)=>{
  const local=writingFor(q,j),shared=recordFor(q);
  lines.push('',pad(i+1)+'　'+q.prompt,'提示　'+q.cue.join(' → '),roleTip(j,q));
  if(local.draft.trim())lines.push('企业版　'+local.draft);
  else if(shared.draft.trim())lines.push('通用改写　'+shared.draft);
  else if(!q.n&&q.answer){
   const text=Array.from(q.answer);
   lines.push('ES 摘录　'+text.slice(0,160).join('')+(text.length>160?'…':''))
  }
  lines.push('追问练习　'+q.follow);
  if(local.memo.trim())lines.push('本企业复盘　'+local.memo);
  else if(shared.memo.trim())lines.push('通用复盘　'+shared.memo)
 });
 lines.push('','逆質問　｜　'+(j.study[6]?.trim()?'我的近况与反问':'建议问法，按现场情况调整'),interviewQuestionFor(j));
 dl(j.name.replace(/[\\/:*?"<>|]/g,'-')+'-面试速记-'+date+'.txt','\uFEFF'+lines.join('\n'),'text/plain;charset=utf-8')
}
function companyPracticeControls(j,cards){
 const choices=[['all','全部 '+cards.length+' 题'],...cards.map((q,i)=>[i,(q.n?pad(q.n)+' ':'')+q.title+(writingFor(q,j).draft?' · 已写企业版':'')])];
 return `<div class="firmTools"><div class="between"><b>练习范围</b>${briefButton(j)}</div>
 <select aria-label="练习范围" name="single" id="firmRange">${opts(choices,'all')}</select>
 <small>可以单练一题。企业版改写和复盘按公司分开保存。</small></div>`
}
function firmNotes(j){
 return `<div class="firmReview"><div class="between"><b>${j.study[6]?.trim()?'近况与反问':'逆質問 · 建议问法'}</b>${briefButton(j)}</div><p lang="ja">${esc(interviewQuestionFor(j))}</p></div>`
}


/* Attached manuscript, practice notes and role-specific mock rounds. */
const themes=['全部主题','自我介绍与研究','学生经历与成长','沟通与团队','来日与升学','求职动机与规划'];
const groups=[1,1,1,1,2,2,2,2,2,2,2,2,3,3,3,3,3,4,4,4,5,5,5,5,5,5,5];
const zh=wordQA.map(q=>q.title);
paths.star='<path d="m12 3 2.78 5.6L21 9.5l-4.5 4.4 1.05 6.2L12 17.2l-5.55 2.9 1.05-6.2L3 9.5l6.22-.9Z"/>';
paths.listen='<path d="M3 9h4l5-5v16l-5-5H3zM15.5 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>';
paths.eye='<path d="M2 12q10-16 20 0-10 16-20 0Z"/><circle cx="12" cy="12" r="3"/>';
paths.stop='<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor"/>';
let speechMode='bank',oralId=db.lastOral,oralFilter='all',theme=0,oralQuery='',mock=null,hintOn=false,scriptOn=false,oralTab='source',extraOpen=false,oralLimit=60;
let talkHandle=null,talkBase=0,talkSince=0,voiceToken=0,voiceOwner=null;
const rating=['未练','卡住了','需巩固','顺畅'];
const bank=wordQA.map((r,i)=>({...r,...oralMeta[i],theme:groups[i],zh:zh[i],key:'q'+r.n}));
const blankOral=()=>({level:0,times:0,streak:0,due:'',last:'',seconds:0,star:false,memo:'',draft:''});
const recordFor=q=>db.speaking[q.key]||blankOral();
const touchRecord=q=>db.speaking[q.key]??=blankOral();
const isDue=q=>!!recordFor(q).due&&recordFor(q).due<=today();
const todaySet=()=>[...bank.filter(isDue).sort((a,b)=>recordFor(a).level-recordFor(b).level||recordFor(a).due.localeCompare(recordFor(b).due)),...bank.filter(q=>!recordFor(q).times),...bank.filter(q=>recordFor(q).times&&!isDue(q)).sort((a,b)=>recordFor(a).due.localeCompare(recordFor(b).due))].slice(0,5);
const qFor=()=>mock?mock.cards[mock.index]:bank[oralId-1];
const period=sec=>pad(Math.floor(sec/60))+':'+pad(sec%60);
const plusDays=n=>dateStr(new Date(Date.parse(today())+n*86400000));
const spokenCount=()=>bank.filter(q=>recordFor(q).times>0).length;
const practiceToday=()=>bank.filter(q=>recordFor(q).last===today()).length;
function practiceSwitch(){
 return `<div class="practiceSwitch" role="group" aria-label="面试练习类型">${[['bank','口语题库','27'],['stories','经历追问','15']].map(([k,s,n])=>btn('oralMode:'+k,s+' <span>'+n+'</span>','plain '+(speechMode===k?'sel':''))).join('')}${btn('coach:open',ic('spark',15)+'AI 模拟面试','plain aiTab '+(speechMode==='ai'?'sel':''))}</div>`
}
function oralTop(){
 return `<div class="heading oralTop"><div><h1>面试练习</h1>${practiceSwitch()}</div><div class="row">
 ${speechMode==='bank'?btn('exportOral',ic('download',16)+'导出练习稿','sub'):btn('random',ic('refresh',16)+'随机追问')}
 ${btn('mockSetup',ic('mic',17)+'模拟面试','primary')}</div></div>`
}
function matchesOral(){
 const text=oralQuery.toLowerCase().trim();
 return bank.filter(q=>(!theme||q.theme===theme)&&
  (!text||[pad(q.n),q.title,q.zh,q.prompt,q.answer,...q.cue,recordFor(q).memo,recordFor(q).draft].join(' ').toLowerCase().includes(text))&&
  (oralFilter==='all'||oralFilter==='stars'&&recordFor(q).star||oralFilter==='due'&&isDue(q)||oralFilter==='new'&&!recordFor(q).times))
}
function oralItems(){
 const list=matchesOral();
 return list.map(q=>{let r=recordFor(q);return `<button type="button" data-act="oralPick:${q.n}" class="oralItem ${q.n===oralId?'active':''}" title="${esc(q.title)} · ${rating[r.level]}" ${q.n===oralId?'aria-current="true"':''}>
 <span class="ordinal">${pad(q.n)}</span><span lang="ja">${esc(q.title)}</span>${r.star?'<i class="savedStar">'+ic('star',14)+'</i>':''}<span aria-label="${rating[r.level]}" class="rankDot rank${r.level}">${r.level===3?ic('check',13):''}</span></button>`}).join('')||`<div class="empty">${oralFilter==='due'?'当前没有符合条件的复习题':'没有匹配的题目'}${btn('oralReset','显示全部','text')}</div>`
}
function oralRail(){
 let done=spokenCount();
 return `<section class="card oralRail"><div class="railTop"><div class="between"><h2>${db.library?'我的口语稿':'示例口语题库'}</h2><span class="muted">已练 <b>${done}</b> / 27</span></div>
 <progress max="27" value="${done}" aria-label="已练口语题"></progress>
 <div class="railControls"><label class="finder">${ic('search',16)}<input id="oralSearch" type="search" aria-label="检索口语题" placeholder="搜题号、关键词、原文" value="${esc(oralQuery)}"></label>
 <select id="oralTheme" aria-label="题目分类">${opts(themes.map((v,i)=>[i,v]),theme)}</select></div>
 <div class="oralFilter">${[['all','全部'],['new','未练'],['due','待复习 '+bank.filter(isDue).length],['stars','收藏']].map(([k,s])=>btn('ofilter:'+k,s,oralFilter===k?'plain sel':'plain')).join('')}</div></div>
 <div id="oralItems">${oralItems()}</div></section>`
}
function localReader(){
 return 'speechSynthesis' in window&&typeof SpeechSynthesisUtterance!=='undefined'?speechSynthesis.getVoices().find(v=>v.localService&&/^ja([-_]|$)/i.test(v.lang)):null
}
let audioPlayer=null,readRate=1;
function stopSpeak(){
 voiceToken++;
 if(audioPlayer){audioPlayer.onended=audioPlayer.onerror=null;audioPlayer.pause();audioPlayer=null}
 else if(voiceOwner&&'speechSynthesis' in window)speechSynthesis.cancel();
 voiceOwner=null;
 document.querySelectorAll('[data-act^="say:"].speaking').forEach(b=>{
  b.classList.remove('speaking');b.removeAttribute('aria-pressed');
  b.innerHTML=ic('listen',b.dataset.act==='say:prompt'?21:17);b.title=b.getAttribute('aria-label');
 })
}
function readJapanese(kind){
 const last=voiceOwner;stopSpeak();if(last===kind)return;
 const q=qFor(),r=writingFor(q),custom=kind==='answer'&&oralTab==='mine';
 const txt=kind==='prompt'?q.prompt:kind==='follow'?q.follow:custom?r.draft:q.answer;
 if(!txt?.trim())return toast('这部分还没有内容');
 const voice=localReader();
 if(!voice)return toast('没有找到本机日语语音。请安装日语语音或自行朗读。');
 const id=voiceToken,b=$('[data-act="say:'+kind+'"]');
 if(b){b.classList.add('speaking');b.setAttribute('aria-pressed','true');b.innerHTML=ic('stop',18);b.title='停止播放'}
 voiceOwner=kind;
 const finish=failed=>{if(voiceToken!==id)return;stopSpeak();if(failed)toast('未能播放，请再点一次朗读或检查浏览器语音设置。')};
 try{
  {
   const u=new SpeechSynthesisUtterance(txt);u.lang=voice.lang;u.voice=voice;u.rate=readRate;
   u.onend=()=>finish(false);u.onerror=()=>finish(true);speechSynthesis.speak(u)
  }
 }catch{finish(true)}
}
if('speechSynthesis' in window)speechSynthesis.getVoices();
function talkTime(){return Math.min(5999,Math.floor((talkBase+(talkHandle===null?0:Date.now()-talkSince))/1000))}
function pauseTalk(reset=false){
 if(talkHandle!==null){talkBase+=Date.now()-talkSince;clearInterval(talkHandle);talkHandle=null}
 if(reset)talkBase=0
}
function tickTalk(){
 const clock=$('#talkTime');if(!clock)return pauseTalk(true);
 let v=talkTime();clock.textContent=period(v);clock.parentElement.classList.toggle('slow',v>=oralLimit);
 $('#talkLine').style.width=Math.min(v*100/oralLimit,100)+'%';
 $('#talkLeft').textContent=v>oralLimit?'超时 '+(v-oralLimit)+' 秒':v===oralLimit?'到时':'剩余 '+(oralLimit-v)+' 秒';
 if(v===5999)pauseTalk();
 const b=$('[data-act="talkStart"]'),label=talkHandle===null?talkBase?'继续':'开始作答':'暂停';
 if(b.textContent.trim()!==label)b.innerHTML=ic(talkHandle===null?'play':'pause',15)+label
}
function resetOral(){stopSpeak();pauseTalk(true);hintOn=false;scriptOn=false;oralTab='source';extraOpen=false}
function oralReveal(q){
 const r=writingFor(q),inCompany=!!mock?.job;
 return `<div class="spokenBody">
 <div class="between"><div class="scriptTabs">${btn('otab:source',q.n?'原稿':'企业材料','plain '+(oralTab==='source'?'sel':''))}${btn('otab:mine',inCompany?'企业版':'我的改写','plain '+(oralTab==='mine'?'sel':''))}</div><div class="row">${icon('say:answer','listen','朗读当前稿（日语本机语音）',17)}${icon('copyOral','copy','复制当前稿',17)}</div></div>
 ${oralTab==='source'?`<p lang="ja" class="oralAnswer">${esc(q.answer||(q.key.endsWith(':fit')?'按照下方建议回想一个真实片段，在「企业版」写下你的回答。':'尚无志望理由稿。可在「企业版」写下你的回答。'))}</p>${q.n?`<small>${esc(q.stamp)}　·　${Array.from(q.answer).length} 字　·　朗读需本机日语语音</small>`:q.answer?q.key?.endsWith(':fit')?'<small>以上是分项示例。请选用符合自身经历的部分，假设情境请保留假设语气。</small>':'<small>取自企业已有材料，口述时请用「御社」。</small>':''}`:
 `<textarea lang="ja" rows="6" data-oral-field="draft" placeholder="把这道题改写成你说起来更顺口的版本…" aria-label="我的日语改写">${esc(r.draft)}</textarea><div class="between"><small>${inCompany?'仅用于当前企业':'保留原稿，改写单独保存'}</small>${q.answer?btn('takeSource',q.n?'带入原稿':'带入企业材料','text'):''}</div>`}
 ${inCompany&&q.n&&recordFor(q).draft?`<details class="oldDraft"><summary>对照我的通用改写</summary><p lang="ja">${esc(recordFor(q).draft)}</p>${btn('takeSource:general','带入通用改写','text')}</details>`:''}
 <div class="oralTip">${ic('spark',16)}<span>${esc(q.tip)}</span></div>
 </div>`
}
function oralCard(q){
 const r=recordFor(q),canStep=!mock&&matchesOral().length>0;
 const label=mock?'第 '+(mock.index+1)+' / '+mock.cards.length+' 题':q.n?themes[q.theme]:'企业专项';
 return `<section class="card speakCard"><div class="between speakHead">
 <div><div class="muted">${esc(label)}${q.n&&mock?'　·　原稿 '+pad(q.n):''}</div>
 <h2>${q.n?'<span>'+pad(q.n)+'</span>':''}${esc(q.title)}</h2></div>
 <div class="row voiceTools"><select id="voiceRate" title="日语朗读语速" aria-label="日语朗读语速">${opts([[.75,'0.75×'],[.9,'0.9×'],[1,'1.0×'],[1.15,'1.15×'],[1.3,'1.3×']],readRate)}</select>${q.n?icon('ostar','star',r.star?'取消收藏':'收藏这道题',20,r.star?'savedStar':''):''}</div>
 </div>
 <div class="talkBox">
 <div class="talkPrompt"><h2 lang="ja">${esc(q.prompt)}</h2>${icon('say:prompt','listen','朗读面试问题（日语本机语音）',21)}</div>
 <div class="speakTimer"><div class="timeBlock"><strong id="talkTime">${period(talkTime())}</strong><small id="talkLeft">剩余 ${oralLimit} 秒</small></div>
 <select id="speakLimit" aria-label="作答目标时长">${opts([30,45,60,90,120].map(n=>[n,n+' 秒']),oralLimit)}</select>
 ${btn('talkStart',ic('play',15)+'开始作答','primary compact')}${icon('talkReset','refresh','重置计时',17)}
 <small>仅计时，不录音</small></div>
 <div class="progressTrack"><div id="talkLine"></div></div></div>
 ${mock&&mock.job&&q.n?`<div class="angle">${ic('case',16)}<span>${esc(mock.job.name+'　'+mockHint(mock.job,q))}</span></div>`:''}
 <div class="revealActions">${btn('toggleHints',ic('spark',16)+(hintOn?'收起提示':'看关键词'),'sub compact')}${btn('toggleScript',ic('book',16)+(scriptOn?'收起回答':q.n?'查看原稿':'查看企业材料'),'sub compact')}${btn('toggleFollow',ic('mic',16)+(extraOpen?'收起追问':'加一道追问'),'sub compact')}</div>
 <div id="hintArea" ${hintOn?'':'hidden'}>${q.cue.map(c=>'<span lang="ja">'+esc(c)+'</span>').join('')}</div>
 <div id="scriptArea">${scriptOn?oralReveal(q):''}</div>
 <div class="oralFollow" ${extraOpen?'':'hidden'}><div><small>延伸追问 · 新增</small><p lang="ja">${esc(q.follow)}</p></div>${icon('say:follow','listen','朗读延伸追问')}</div>
 <label class="field oralNotes"><span class="between">${mock?.job?'本企业复盘':'我的复盘'} <small id="oralSave">${conflict?'保存已暂停':'每题单独保存'}</small></span><textarea data-oral-field="memo" rows="2" placeholder="哪里卡住了？下次想补哪一个具体例子？">${esc(writingFor(q).memo)}</textarea></label>
 <div class="assess"><div><b>说得怎么样？</b><small>${r.times?'练过 '+r.times+' 次 · '+rating[r.level]+(r.seconds?' · '+r.seconds+' 秒':'')+' · '+(isDue(q)?'待复习':md(r.due)+' 复习'):'自评后记录进度、安排复习'}</small></div>
 <div class="row">${[1,2,3].map(n=>btn('score:'+n,rating[n],'sub compact score'+n)).join('')}</div></div>
 <div class="speakFoot">${mock?`<small>${mock.index+1===mock.cards.length?'自评后查看本轮复盘':'自评后进入下一题'}</small>${btn('skipOral','跳过 '+ic('right',16),'text')}`:
 `${canStep?btn('oprev',ic('left',15)+'上一题','plain'):''}${canStep?btn('orandom',ic('refresh',15)+'随机一题','plain'):''}${canStep?btn('onext','下一题'+ic('right',15),'text'):''}`}</div>
 </section>`
}
function oralPage(){
 if(speechMode==='ai'&&!mock)return coachUI.page();
 if(speechMode==='stories'&&!mock){const html=practicePage();return oralTop()+html.slice(html.indexOf('<div class="layout practice">'))}
 if(mock)return mockPage();
 return oralTop()+`<div class="oralLayout">${oralRail()}<div class="stack oralCol">${!matchesOral().length?'<div class="card empty">没有符合筛选条件的题目。'+btn('oralReset','返回全部 27 题','text')+'</div>':oralCard(qFor())}</div></div>`
}
function mockHint(j,q){
 const specific=roleTip(j,q);if(specific)return specific;
 if([22,23,24,25,26,27].includes(q.n))return /エンジニア|システム|技術職/.test(j.role)?'将咨询目标落到该岗位的技术职责，用一个要验证的功能收尾。':j.tip||'讲清第一年希望解决的具体业务问题。';
 if(q.n===1)return '最后一句点出与这个岗位直接相关的能力。';
 return q.tip
}
function firmCard(j){
 const lines=j.es.filter(q=>q.text.trim()),es=lines.find(q=>/志望|入社|選ぶ理由/.test(q.title));

 return {n:0,key:'firm-'+j.id,title:j.name+' · 志望理由',prompt:'数ある企業の中で、なぜ当社を志望されたのですか。入社後に挑戦したいことも教えてください。',answer:es?.text||'',cue:['当社ならではの強み','自分の経験','最初の一歩'],tip:j.tip||'说一个有出处的企业项目，再说明你能具体贡献什么。',follow:'その仕事で、これまでの経験をどのように生かせると思いますか。'}
}
function companyNumbers(j){

 return /エンジニア|開発|技術職/.test(j.role)?[1,8,10,25,26]:[1,3,5,24,27]
}
function mockSetup(jobId){
 const choices=[['smart','今日 5 题 · 优先复习卡住的题'],['company','企业模拟 · 5 道原题 + 1 道志望理由'],['contest','团队项目连问 · 第 5、6、7 题'],['career','就活轴与职业目标 · 第 22–27 题'],['all','完整模拟 · 原稿 27 题']];
 pauseTalk();stopSpeak();if($('#talkTime'))tickTalk();
 dialog('模拟面试',`<small>先独立作答，再自评。计时手动开始，全程不录音。</small>
 ${fld('练习方式',`<select name="method" id="mockMethod">${opts(choices.filter(([k])=>db.jobs.length||k!=='company'),jobId?'company':'smart')}</select>`)}
 ${db.jobs.length?fld('目标企业',`<select name="job" id="mockJob">${jobOpts(jobId||selected)}</select>`,'companyChoice'):''}
 ${fld('每题目标时长',`<select name="limit">${opts([30,45,60,90,120].map(n=>[n,n+' 秒']),oralLimit)}</select>`)}
 <div id="mockControls" hidden></div><div id="mockPreview"></div><label class="row readAuto"><input type="checkbox" name="autoRead">每题开始时自动朗读日语问题</label>`,f=>{
  const j=f.method==='company'?job(f.job):null;
  const cards=mockCards(f.method,j);
  launchRound(j&&f.single!=='all'&&cards[Number(f.single)]?[cards[Number(f.single)]]:cards,j,Number(f.limit),!!f.autoRead)
 },'开始本轮');
 const preview=()=>{let k=$('#mockMethod').value,j=k==='company'?job($('#mockJob').value):null;
 if($('.companyChoice'))$('.companyChoice').hidden=!j;
 const cards=mockCards(k,j),ctrl=$('#mockControls'),out=$('#mockPreview');
 ctrl.hidden=!j;ctrl.innerHTML=j?companyPracticeControls(j,cards):'';
 const items=()=>{const pos=$('#firmRange')?.value,one=pos!=='all'&&cards[pos];
 out.innerHTML=info(one?one.prompt:cards.map(q=>(q.n?pad(q.n)+' ':'')+q.title).join('　/　'))};
 if(j)$('#firmRange').onchange=items;items()};
 $('#mockMethod').onchange=preview;if($('#mockJob'))$('#mockJob').onchange=preview;preview()
}
function mockCards(k,j){
 if(k==='smart')return todaySet();
 if(k==='all')return [...bank];
 let list=(k==='contest'?[5,6,7]:k==='career'?[22,23,24,25,26,27]:companyNumbers(j)).map(n=>bank[n-1]);
 if(j)list.splice(4,0,firmCard(j));return list
}
function launchRound(cards,j=null,limit=60,autoRead=false){
 box.close();resetOral();mock={cards,job:j,index:0,result:[],autoRead,readIndex:-1};oralLimit=limit;speechMode='bank';view='practice';render();window.scrollTo(0,0)
}
function mockPage(){
 const finished=mock.index===mock.cards.length,retry=mock.result.filter(x=>x.level<3),total=mock.result.reduce((s,x)=>s+x.seconds,0);
 return `<div class="heading"><div><h1>${finished?'本轮复盘':'模拟面试'}</h1><p>${esc(mock.job?.name||'日语口语')} · ${mock.cards.length} 题 · 每题 ${oralLimit} 秒</p></div>
 ${btn('leaveMock',finished?'返回题库':'结束本轮')}</div>
 <div class="oralLayout mockLayout"><section class="card railRound"><div class="between"><h2>本轮进度</h2><span>${mock.result.length} / ${mock.cards.length}</span></div><progress value="${mock.result.length}" max="${mock.cards.length}"></progress>
 <ol>${mock.cards.map((q,i)=>`<li class="${i===mock.index?'here':''}"><span>${pad(i+1)}</span>${esc(q.title)}<small>${mock.result[i]?(mock.result[i].level?rating[mock.result[i].level]:'已跳过'):i===mock.index?'作答中':''}</small></li>`).join('')}</ol></section>
 ${finished?`<section class="card pad stack roundResults"><h2>已自评 ${mock.result.filter(x=>x.level).length} 题，累计计时 ${period(total)}</h2>
 <p>${retry.length?'建议再练 '+retry.length+' 题，包含跳过的题。':mock.result.length===mock.cards.length?'本轮全部自评为顺畅。':'本轮未答题目不计入进度。'}</p>
 ${mock.job?firmNotes(mock.job):''}
 <div class="row wraprow">${retry.length?btn('retryOral',ic('refresh',16)+'重练这 '+retry.length+' 题','primary'):''}${btn('mockSetup','再开一轮')}</div>
 ${mock.result.map(({q,level,seconds})=>`<div class="roundLine"><div><b>${esc(q.title)}</b><small>${level?rating[level]:'已跳过'} · ${seconds?period(seconds):'未计时'}</small><p>${esc(writingFor(q).memo)}</p></div>${mock.job?btn('singleAgain:'+mock.cards.indexOf(q),'单练此题','text'):q.n?btn('oralPick:'+q.n,'回看原稿','text'):''}</div>`).join('')}
 </section>`:oralCard(qFor())}</div>`
}


/* Practice controls and the daily work queue. */
let taskScope='today';
const taskBucket=t=>t.done?'done':!t.due||t.due<=today()?'today':'later';
const pendingToday=()=>db.tasks.filter(t=>taskBucket(t)==='today');
function dailyPanel(){
 let done=db.tasks.filter(t=>t.done&&(!t.due||t.due<=today())).length;
 const pending=pendingToday(),count=pending.length+done,later=db.tasks.filter(t=>taskBucket(t)==='later');
 const tasks=db.tasks.filter(t=>taskBucket(t)===taskScope||(taskScope==='today'&&t.done&&(!t.due||t.due<=today()))).sort((a,b)=>Number(a.done)-Number(b.done)||(a.due||today()).localeCompare(b.due||today()));
 const percent=count?Math.round(done/count*100):0;
 const tabs=[['today','今天',pending.length],['later','以后',later.length],['done','已完成',db.tasks.filter(t=>t.done).length]];
 return `<section class="card tasks"><div class="panelhead"><h2>今日待办 <span class="fraction">${done} / ${count}</span></h2><div class="row">${db.jobs.length?btn('planWork',ic('cal',15)+'倒排计划','text'):''}${icon('newTask','plus','添加待办',20)}</div></div>
 <div class="progressTrack" role="progressbar" aria-label="今日完成进度" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100"><div style="width:${percent}%"></div></div>
 ${later.length||taskScope!=='today'||db.tasks.some(t=>t.due||t.planKey)?`<div class="taskTabs">${tabs.map(([key,name,n])=>btn('taskGroup:'+key,name+' '+n,'plain '+(taskScope===key?'sel':''))).join('')}</div>`:''}
 ${weekTask()}<div class="tasksList">${tasks.map(t=>`<div class="task ${t.done?'struck':''}"><input aria-label="完成 ${esc(t.title)}" data-task="${t.id}" type="checkbox" ${t.done?'checked':''}>
 ${btn(t.job?'openTask:'+t.id:'task:'+t.id,`<span>${t.due&&t.due!==today()?'<em class="'+(t.due<today()&&!t.done?'urgent':'')+'">'+(t.due<today()&&!t.done?'逾期 ':'')+md(t.due)+'</em>':''}${esc(t.title)}</span>`,'plain tasktxt')}
 ${icon('task:'+t.id,'es','编辑待办',16,'pencil')}</div>`).join('')||'<small class="quietTask">'+(taskScope==='today'?'今天没有待办，可以安排一次口语练习。':'这里还没有任务。')+'</small>'}</div>
 ${db.tasks.some(t=>t.done)&&taskScope!=='later'?btn('clearTasks','清除已完成','text clear'):''}</section>`
}
function oralTeaser(){
 const due=bank.filter(isDue).length,done=spokenCount();
 return `<section class="card teaser"><div class="row"><span class="teaserIcon">${ic('mic',21)}</span>
 <div><h3>口语练习 <span>${done} / 27</span></h3><small>${due?due+' 题待复习':'今天已练 '+practiceToday()+' 题'}</small></div>
 <div class="row push coachShortcut">${btn('todayMock','练 5 题','text')}${btn('coach:open',ic('spark',15)+'AI 面试','sub compact')}</div></div></section>`
}
function showQ(n,source=false){
 mock=null;speechMode='bank';oralId=n;
 db.lastOral=n;save();resetOral();scriptOn=source;
 view='practice';render();window.scrollTo(0,0)
}
function filterOral(){
 let list=matchesOral();
 if(list.length&&!list.some(q=>q.n===oralId)){oralId=list[0].n;resetOral()}
 if(!list.length)resetOral();
 render()
}
function oralExport(){
 const lines=bank.map(q=>{
  const r=recordFor(q);
  return [pad(q.n)+'　'+q.title+'　'+q.stamp,'質問　'+q.prompt,'回答　'+q.answer,r.draft?'我的改写　'+r.draft:'','练习提示　'+q.cue.join(' → '),'延伸追问　'+q.follow,r.memo?'复盘　'+r.memo:'',r.last?'上次练习　'+r.last+'　'+rating[r.level]:''].filter(Boolean).join('\n\n')
 });
 for(const j of db.jobs){
  for(const q of bank){
   const edit=writingFor(q,j);
   if(edit.draft||edit.memo)lines.push([j.name+'　'+pad(q.n)+'　'+q.title,'企业版　'+edit.draft,'本企业复盘　'+edit.memo].join('\n\n'))
  }
  const fit=db.speaking['firm-'+j.id+':fit'];if(fit&&(fit.draft||fit.memo))lines.push([j.name+'　人物像',j.persona?.question,fit.draft,fit.memo].filter(Boolean).join('\n\n'))
  const r=db.speaking['firm-'+j.id];if(r&&(r.draft||r.memo))lines.push([j.name+'　企业志望理由',r.draft,r.memo].filter(Boolean).join('\n\n'))
 }
 dl('我的面试口语稿-'+today()+'.txt','\uFEFF'+lines.join('\n\n──────────\n\n'),'text/plain;charset=utf-8')
}
function oralScore(level){
 const q=qFor();if(!q)return;
 const seconds=talkTime(),prev=matchesOral(),at=prev.indexOf(q);
 pauseTalk(true);stopSpeak();
 if(level){
  const r=touchRecord(q);
  r.streak=level===3?(r.last===today()&&r.level===3?r.streak:r.streak+1):0;
  r.level=level;r.last=today();r.seconds=seconds;r.times++;
  r.due=plusDays(level===1?0:level===2?1:[3,7,14][Math.min(2,Math.max(0,r.streak-1))]);
  if(q.n)db.lastOral=q.n;
  const ok=save();
  toast(ok?(level===1?'已标记，今天再练一次':'已记录，'+md(r.due)+' 再练'):'仅本页有效，请备份')
 }
 if(mock){mock.result.push({q,level,seconds});mock.index++;resetOral();render();window.scrollTo(0,0)}
 else{
  const keep=matchesOral();
  if(!keep.length){resetOral();render();return}
  const following=prev.slice(at+1).concat(prev.slice(0,at+1)).find(x=>keep.includes(x));
  showQ((following||keep[0]).n)
 }
}
function oralAction(k,a){
 switch(k){
 case 'taskGroup':taskScope=a;render();break;
 case 'todayMock':launchRound(todaySet());break;
 case 'oralMode':if(speechMode!==a){speechMode=a;resetOral();mock=null;render()}break;
 case 'mockSetup':mockSetup(a);break;
 case 'oral':mockSetup(a);break;
 case 'leaveMock':if(mock.index<mock.cards.length&&mock.index){pauseTalk();stopSpeak();mock.index=mock.cards.length;render();window.scrollTo(0,0)}else{mock=null;resetOral();render();window.scrollTo(0,0)}break;
 case 'retryOral':launchRound(mock.result.filter(x=>x.level<3).map(x=>x.q),mock.job,oralLimit,mock.autoRead);break;
 case 'exportOral':oralExport();break;
 case 'brief':if(job(a))exportBrief(job(a));break;
 case 'singleAgain':if(mock?.cards[+a])launchRound([mock.cards[+a]],mock.job,oralLimit,mock.autoRead);break;
 case 'ostar':{const r=touchRecord(qFor());r.star=!r.star;save();stopSpeak();if(!mock&&oralFilter==='stars'&&!r.star)filterOral();else render();break}
 case 'ofilter':oralFilter=a;filterOral();break;
 case 'oralReset':theme=0;oralFilter='all';oralQuery='';filterOral();break;
 case 'oralPick':if(mock){theme=0;oralFilter='all';oralQuery=''}showQ(Number(a),!!mock);break;
 case 'oprev':case 'onext':case 'orandom':{
  const list=matchesOral();let pos=list.findIndex(q=>q.n===oralId);
  if(!list.length)break;
  let step=k==='oprev'?-1:k==='orandom'?1+Math.floor(Math.random()*Math.max(1,list.length-1)):1;
  showQ(list[(pos+step+list.length)%list.length].n);break}
 case 'toggleHints':hintOn=!hintOn;$('#hintArea').hidden=!hintOn;$('[data-act="toggleHints"]').innerHTML=ic('spark',16)+(hintOn?'收起提示':'看关键词');break;
 case 'toggleFollow':extraOpen=!extraOpen;stopSpeak();$('.oralFollow').hidden=!extraOpen;$('[data-act="toggleFollow"]').innerHTML=ic('mic',16)+(extraOpen?'收起追问':'加一道追问');break;
 case 'toggleScript':case 'otab':{
  stopSpeak();if(k==='otab')oralTab=a;else scriptOn=!scriptOn;
  $('#scriptArea').innerHTML=scriptOn?oralReveal(qFor()):'';
  $('[data-act="toggleScript"]').innerHTML=ic('book',16)+(scriptOn?'收起回答':qFor().n?'查看原稿':'查看企业材料');break}
 case 'takeSource':{
  const q=qFor(),r=touchWriting(q),text=a==='general'?recordFor(q).draft:q.answer;
  if(!text)return toast('尚无稿件可带入');
  const add=()=>{stopSpeak();r.draft=text;save();$('#scriptArea').innerHTML=oralReveal(q);$('[data-oral-field="draft"]').focus()};
  if(r.draft&&r.draft!==text)ask('覆盖当前改写？','你的改写将被替换，口语原稿不会改变。',add,'带入');else add();break}
 case 'copyOral':copy(oralTab==='source'?qFor().answer:writingFor(qFor()).draft);break;
 case 'say':readJapanese(a);break;
 case 'talkStart':
 if(talkHandle===null){stopSpeak();talkSince=Date.now();talkHandle=setInterval(tickTalk,200)}else pauseTalk();tickTalk();break;
 case 'talkReset':pauseTalk(true);tickTalk();break;
 case 'score':oralScore(Number(a));break;
 case 'skipOral':oralScore(0);break;
 }
}
document.addEventListener('input',e=>{
 const el=e.target,key=el.dataset.oralField;
 if(key){touchWriting(qFor())[key]=el.value;$('#oralSave').textContent=save()?'已保存到本机':'请导出备份'}
 if(el.id==='oralSearch'){
  oralQuery=el.value;$('#oralItems').innerHTML=oralItems();
  const list=matchesOral();
  if(!list.length&&$('.speakCard')){resetOral();$('.oralCol').innerHTML='<div class="card empty">没有符合筛选条件的题目。'+btn('oralReset','返回全部 27 题','text')+'</div>'}
  if(list.length&&(!$('.speakCard')||!list.includes(qFor()))){
   resetOral();oralId=list[0].n;$('.oralCol').innerHTML=oralCard(qFor());$('#oralItems').innerHTML=oralItems();afterOral()
  }
 }
});
document.addEventListener('keydown',e=>{
 if(e.isComposing)return;
 if(e.target.id==='oralSearch'&&e.key==='Enter'){e.preventDefault();$('#oralItems button')?.click()}
});
document.addEventListener('change',e=>{
 if(e.target.id==='oralTheme'){theme=Number(e.target.value);filterOral()}
 if(e.target.id==='voiceRate'){readRate=Number(e.target.value);if(audioPlayer)audioPlayer.playbackRate=readRate;else if(voiceOwner){const kind=voiceOwner;stopSpeak();readJapanese(kind)}}
 if(e.target.id==='speakLimit'){oralLimit=Number(e.target.value);tickTalk()}
});
function afterOral(){
 if($('#talkTime'))tickTalk();
 if(mock?.autoRead&&qFor()&&mock.index!==mock.readIndex){mock.readIndex=mock.index;readJapanese('prompt')}
 const list=$('#oralItems'),active=list?.querySelector('.active');
 if(active){
  const item=active.getBoundingClientRect(),rail=list.getBoundingClientRect();
  if(item.bottom>rail.bottom)list.scrollTop=item.bottom-rail.bottom+8;
  if(item.right>rail.right)list.scrollLeft=item.left-rail.left-5;
 }
}
window.addEventListener('pagehide',()=>{stopSpeak();pauseTalk()})


/* Deadline planning only writes explicitly selected tasks. All dates are calendar days in Japan. */
const wpKinds = [['es','ES 准备'],['oral','面试练习'],['exam','笔试 / 测评'],['apply','资格确认 / 报名']];
const wpDestinations = {detail:'企业详情',study:'企业研究',es:'ES 工坊',oral:'面试练习'};
const wpNormalize = s=>s.normalize('NFKC').replace(/[\s·・]+/g,'').toLowerCase();
const wpShift = (d,days)=>dateStr(new Date(Date.parse(d+'T00:00:00Z')+days*86400000));
function wpSuggestKind(j,event){
 const title=(event?.title||'').normalize('NFKC');
 if(/报名|预登记|資格|资格|登録|予約|プレエントリー|説明会|申请资格/.test(title))return 'apply';
 if(/面试|面試|面接|面談|面谈|interview|1on1|グループディスカッション/i.test(title))return 'oral';
 if(/適性|适性|テスト|検査|試験|笔试|筆試|測評|测评|测试|考试|test|spi|玉手箱|tg-web/i.test(title))return 'exam';
 if(/ES|エントリーシート|履歴書|书类|書類|志望動機|申请表/i.test(title))return 'es';
 return ({1:'apply',5:'exam',6:'oral',8:'apply'})[j.stage]||'es'
}
function wpSteps(j,kind,event){
 const line=(key,lead,action,body)=>({key,lead,action,title:j.name+' · '+body});
 const story=stories.find(s=>s.id===j.story)?.title||'个人经历';
 const has=i=>!!j.study[i]?.trim();
 const draft=j.es.filter(q=>q.text.trim());
 const needsEdit=draft.filter(q=>Array.from(q.text).length>q.max||Array.from(q.text.replace(/[\n\r]/g,'')).length<q.min);
 const missing=j.es.length-draft.length;
 const research=!has(1)?'找一个企业案例，记下客户需求和结果':!has(3)?'核对新人职责与项目分工':!has(4)?'用「'+story+'」说明我能解决的难题':!has(2)?'对照同业，写下选择本公司的具体理由':'核实企业案例的出处与发布时间';
 if(kind==='exam')return [
  line('check',null,'detail','确认测评题型、作答时长和预约要求'),
  line('mock',6,'detail','按通知题型做一次限时练习，标记失分题'),
  line('retry',3,'detail','重做错题，核对设备与考试环境'),
  line('verify',1,'detail','完成测评后，核对受验状态和回执')
 ];
 if(kind==='oral')return [
  line('check',null,'detail','确认面试语言、形式、时间和地点'),
  line('story',6,'oral','用「'+story+'」练习 60 秒自述'),
  line('answer',3,'oral','用日语说明自己的具体贡献，再练习回答一道追问'),
  line('questions',1,'study',has(6)?'从研究笔记里挑两句反问并读顺':'结合岗位和公开案例准备两句日文反问')
 ];
 if(kind==='apply')return [
  line('check',null,'detail','核对应聘资格、毕业时间和工作经历要求'),
  line('documents',10,'study','按招聘公告列出申请材料，标出需要补交的文件'),
  line('channel',4,'detail','核对报名入口、志愿顺序与必填项'),
  line('verify',1,'detail','确认报名状态并保存回执')
 ];
 const draftStep=!j.es.length?'录入真实 ES 题目、字数要求并起草回答':missing?'完成剩余 '+missing+' 道 ES 题的初稿':needsEdit.length?'调整 '+needsEdit.length+' 道 ES 题的字数':'复核 ES 中的经历、数字与个人贡献';
 return [
  line('check',null,'detail','核对 MyPage 的题目、字数与提交要求'),
  line('research',7,'study',research),
  line('draft',3,'es',draftStep),
  line('verify',1,'detail','提交 ES 前核对表单，提交后保存回执')
 ]
}
function wpRows(j,kind,event,target){
 const gap=dayGap(target),steps=wpSteps(j,kind,event);
 return steps.map((s,i)=>{
  const days=s.lead===null?0:Math.max(0,gap-s.lead,Math.round((gap-1)*i/(steps.length-1)));
  const due=wpShift(today(),Math.min(gap,days));
  const planKey=[event?.id||'manual-'+target,kind,s.key].join('|');
  const existing=db.tasks.find(t=>t.job===j.id&&(t.planKey===planKey||(!t.planKey&&wpNormalize(t.title)===wpNormalize(s.title))));
  return {...s,planKey,title:existing?.title??s.title,due:existing?.due||due,existing,selected:!existing};
 })
}
function openWorkPlan(jobId,eventId){
 if(!db.jobs.length){toast('请先添加一家企业');return}
 const byJob=j=>isActive(j)?j.dates.filter(d=>!d.done&&!d.alt&&!overdue(d)).sort(eventOrder):[];
 let current=job(jobId)||events().find(d=>!overdue(d))?.job||db.jobs.find(isActive)||db.jobs[0];
 let scheduled,rows=[],kind,target,manualDay=wpShift(today(),7);
 const drafts=new Map();
 dialog('安排准备计划',`<div class="wpFields">
   ${fld('企业 / 职位',`<select id="wpJob">${jobOpts(current.id)}</select>`)}
   ${fld('准备内容',`<select id="wpKind">${opts(wpKinds,'')}</select>`)}
   ${fld('跟进中的节点 · 日本时间',`<select id="wpEvent"></select>`)}
   <label class="field" id="wpDateField"><span>目标日期</span><input id="wpDate" type="date" required min="${today()}" max="9999-12-31" value="${manualDay}"></label>
  </div>
  <div id="wpNote"></div>
  <div class="wpListHead"><b>选择要加入的待办</b><span>可改标题和日期</span></div>
  <div id="wpItems"></div>
  <small class="wpExplanation">仅添加勾选项。原日程不变，不会自动投递。</small>`,submitPlan,'加入待办','<span id="wpCount" aria-live="polite"></span>',true);
 box.classList.add('workPlanner');
 const jobs=$('#wpJob'),kinds=$('#wpKind'),eventList=$('#wpEvent'),manual=$('#wpDate'),container=$('#wpItems'),counter=$('#wpCount'),submit=box.querySelector('button[type="submit"]');
 function selectJob(preferred){
  const available=byJob(current);
  const key=available.find(d=>d.id===preferred)?.id||available[0]?.id||'';
  eventList.innerHTML=opts([...available.map(d=>[d.id,eventStamp(d.at)+' · '+d.title]),['','自定目标日期']],key);
  selectEvent()
 }
 function selectEvent(){
  scheduled=byJob(current).find(d=>d.id===eventList.value);
  kinds.value=wpSuggestKind(current,scheduled);
  $('#wpDateField').hidden=!!scheduled;
  manual.disabled=!!scheduled;
  manual.value=manualDay;
  updatePlan()
 }
 function updatePlan(){
  kind=kinds.value;
  const day=scheduled?.at.slice(0,10)||manual.value;
  if(!scheduled&&!manual.validity.valid){
   rows=[];container.innerHTML='';$('#wpNote').textContent='请选择今天或之后的日期。';submit.disabled=true;counter.textContent='';return
  }
  target=day;if(!scheduled)manualDay=day;
  const key=[current.id,scheduled?.id||target,kind].join('/');
  rows=drafts.get(key)||wpRows(current,kind,scheduled,target);
  drafts.set(key,rows);
  const valid=scheduled?.source==='平台'?' · 请先核对平台日期':'';
  const whenText=dayGap(target)===0?(scheduled?.at.length===10?'今天截止，时刻未定，请尽快核对':scheduled?'今天 '+hm(scheduled.at)+' 到期，请注意剩余时间':'目标是今天，请确认剩余时间'):'还有 '+dayGap(target)+' 天，建议提前一天完成';
  const notes=studyPrompts.filter((p,i)=>current.study[i]?.trim()).length;
  const progress=kind==='es'?'ES 草稿 '+current.es.filter(q=>q.text.trim()).length+' / '+current.es.length:'企业笔记 '+notes+' / '+studyPrompts.length;
  $('#wpNote').innerHTML=`<div class="wpSummary">${ic('clock',17)}<span>${whenText}${valid}</span><b>${progress}</b></div>`;
  container.innerHTML=rows.map((r,i)=>{
   const lock=r.existing?' disabled':'';
   return `<div class="wpTask${r.existing?' wpExisting':''}" data-wp-row="${i}">
    <input class="wpUse" type="checkbox" aria-label="选择第 ${i+1} 项待办" ${r.selected?'checked':''}${lock}>
    <div class="wpBody">
     <textarea rows="1" class="wpTitle" maxlength="150" aria-label="第 ${i+1} 项待办标题"${lock}>${esc(r.title)}</textarea>
     <div class="wpMeta"><span>${ic(({es:'es',oral:'mic',study:'book',detail:'case'})[r.action],14)}${wpDestinations[r.action]}</span><span class="wpHint"></span></div>
    </div>
    ${r.existing&&!r.existing.due?'<small class="wpExistingDate">已有待办</small>':`<input class="wpDue" type="date" value="${esc(r.due)}" aria-label="第 ${i+1} 项待办日期"${lock}>`}
   </div>`
  }).join('');
  sync()
 }
 function sync(){
  let count=0,duplicates=0;
  const chosen=new Set();
  const pending=[];
  rows.forEach((r,i)=>{
   const line=container.children[i],date=line.querySelector('.wpDue'),title=line.querySelector('.wpTitle');
   const normalized=wpNormalize(r.title);
   let hint='';
   const duplicate=r.existing||chosen.has(normalized)||db.tasks.some(t=>t.job===current.id&&(t.planKey===r.planKey||((!t.planKey||t.due===r.due)&&wpNormalize(t.title)===normalized)));
   if(duplicate){
    hint=r.existing?.done?'已完成':r.existing?'已安排':'重复，将跳过';
    duplicates++
   }else if(r.selected){
    if(!r.title.trim()){hint='请填写标题'}
    else if(!date.value||date.value<today()||date.value>target||date.value.length!==10){hint='请检查日期'}
    else{
     chosen.add(normalized);count++;
     pending.push({title:r.title.trim(),due:r.due,job:current.id,action:r.action,planKey:r.planKey,done:false});
    }
   }
   line.querySelector('.wpHint').textContent=hint;
   line.classList.toggle('wpMuted',!r.selected||!!duplicate);
   const valid=r.selected&&!duplicate;
   title.required=valid;title.setCustomValidity(valid&&!r.title.trim()?'请填写待办标题':'');
   if(date){
    date.min=valid?today():'';date.max=valid?target:'';date.required=valid;
   }
  });
  counter.textContent='已选 '+count+' 项'+(duplicates?' · 跳过 '+duplicates+' 项':'');
  submit.disabled=!count;
  return pending
 }
 function submitPlan(){
  if(!rows.length||submit.disabled)return;
  if(conflict)return toast('本页保存已暂停，请备份后刷新。');
  if(target<today()||scheduled&&overdue(scheduled))return toast('该节点已过期，请选择新的目标。');
  const pending=sync();
  if(!pending.length||!box.querySelector('form').reportValidity())return;
  db.tasks.push(...pending.map(t=>({...t,id:keyID()})));
  finish('已加入 '+pending.length+' 项待办')
 }
 jobs.onchange=()=>{current=job(jobs.value);selectJob()};
 eventList.onchange=selectEvent;
 kinds.onchange=updatePlan;
 manual.onchange=updatePlan;
 container.oninput=e=>{
  const line=e.target.closest('[data-wp-row]');
  if(!line)return;
  const r=rows[Number(line.dataset.wpRow)];
  if(e.target.matches('.wpUse'))r.selected=e.target.checked;
  if(e.target.matches('.wpTitle'))r.title=e.target.value.replace(/[\r\n]+/g,' ');
  if(e.target.matches('.wpDue'))r.due=e.target.value;
  sync()
 };
 selectJob(eventId)
}
document.addEventListener('click',e=>{
 const button=e.target.closest('button[data-act]');
 if(!button)return;
 const [action,jobId,eventId]=button.dataset.act.split(':');
 if(action==='planWork')openWorkPlan(jobId,eventId)
});


/* Read-only ES audit. Facts and matching phrases are prompts for the applicant to verify. */
const esPreflight=(()=>{
 const norm=s=>s.normalize('NFKC').replace(/[ \t　]+/g,' ').trim();
 const shortName=s=>norm(s).replace(/^(?:(?:株式会社|合同会社|有限会社|一般社団法人|\(株\))\s*)+|(?:株式会社|合同会社|有限会社|\(株\))$/g,'').trim();
 const key=s=>shortName(s).toLowerCase().replace(/[\s・]/g,'');
 const specific=s=>s.length>=3&&s.length<100&&!/^[\d\s\-]+$/.test(s)&&
  !/^(?:株式会社|合同会社|有限会社|グループ|コンサルティング|システム|サービス|ジャパン|日本企業|テスト|会社名|志望企業|Japan|Company|Group|Consulting|Inc\.?|Co\.,? Ltd\.?|Corp\.?|Corporation|Sample|Test|ABC|XYZ|DX|SES|ERP|IT企業|ITコンサルタント|ソフトウェア|エンジニア)$/i.test(s);
 function otherBrands(j,jobs){
  const hasName=(text,name)=>{
   let pos=text.indexOf(name);
   while(pos!==-1){
    const before=text[pos-1]||'',after=text[pos+name.length]||'';
    if(!(/[a-z0-9]/.test(name[0])&&/[a-z0-9]/.test(before))&&
       !(/[a-z0-9]/.test(name.at(-1))&&/[a-z0-9]/.test(after)))return true;
    pos=text.indexOf(name,pos+1);
   }
   return false;
  };
  const target=shortName(j.name).toLowerCase(),seen=new Set([key(j.name)]),others=[];
  for(const other of jobs){
   if(other.id===j.id)continue;
   const name=shortName(other.name),id=key(name),lower=name.toLowerCase();
   if(!specific(name)||seen.has(id)||hasName(target,lower))continue;
   seen.add(id);
   others.push({name,lower});
  }
  return text=>{
   const lower=text.toLowerCase();
   return others.filter(s=>hasName(lower,s.lower)).map(s=>s.name);
  };
 }
 function sentences(text){
  return text.split(/[。！？!?；;\n]|[.]\s+/u).map(raw=>{
   raw=raw.trim().replace(/^【[^】]{1,36}】/,'');
   const flat=raw.toLowerCase().replace(/[\s\p{P}\p{S}]/gu,'');
   if(flat.length<20)return null;
   const grams=new Set();
   for(let i=0;i+2<flat.length;i++)grams.add(flat.slice(i,i+3));
   return {flat,raw,grams};
  }).filter(Boolean);
 }
 function similar(a,b){
  if(a.flat===b.flat)return true;
  if(Math.min(a.flat.length,b.flat.length)<.78*Math.max(a.flat.length,b.flat.length))return false;
  let shared=0;
  for(const part of a.grams)if(b.grams.has(part))shared++;
  return 2*shared/(a.grams.size+b.grams.size)>=.79;
 }
 function shortList(hits){
  const unique=[...new Set(hits)];
  return unique.slice(0,5).map(s=>'「'+s+'」').join('、')+(unique.length>5?'等':'');
 }
 function audit(j,jobs,year){
  const names=otherBrands(j,jobs),cohort=norm(j.group||'').match(/(?:20)?(\d\d)\s*(?:年(?:度)?)?卒/);
  const results=j.es.map((q,index)=>{
   const n=Array.from(q.text).length,noBreak=Array.from(q.text.replace(/[\n\r]/g,'')).length;
   const text=norm(q.text);
   const issues=[];
   const add=(key,msg,hit='',required=false)=>issues.push({key,msg,hit,required});
   if(!text.replace(/[\u200b-\u200d\ufeff]/g,''))add('blank','还没有填写回答。','',true);
   else{
    if(n>q.max)add('long','含换行超出 '+(n-q.max)+' 字。'+(noBreak<=q.max?'请核对 MyPage 是否计算换行。':''),'',true);
    if(noBreak<q.min)add('short','不含换行还差 '+(q.min-noBreak)+' 字。'+(n>=q.min?'请核对 MyPage 是否计算换行。':''),'',true);
    const blanks=text.match(/[〇○◯△□●◇]{2,}|(?:_{3,}|[?]{3,})|(?<![a-z])(?:X{2,}|TBD|TODO|FIXME)(?![a-z])|(?:要確認|未記入|待补充|待填写|待修改|ここに(?:記入|入力|挿入))|[【[<{〈「](?:会社名|企業名|貴社名|氏名|数字|学校名|社名|年月|記入例|例文|実績|仮|記入欄)[】\]>}〉」]|\{\{[^{}\n]{1,50}\}\}/gi)||[];
    if(blanks.length)add('placeholder','可能留有占位文字 '+shortList(blanks)+'，请替换成具体内容。',blanks[0]);
    const brands=names(text);
    if(brands.length)add('brand','可能提到了投递列表中的其他企业 '+shortList(brands)+'。如果是客户、案例或比较对象，可保留并说明关系。',brands[0]);
    if(/分けて|分け[、,]|それぞれ|別々に/.test(q.title)&&/志望/.test(q.title)&&/実現|成し遂げ|やりたい/.test(q.title)){
     const sections=text.split(/\n+|(?=【[^】]{1,38}】)/).map(part=>part.replace(/^【[^】]{1,38}】/,'').trim()).filter(Boolean);
     const labels=[...text.matchAll(/【([^】]{1,38})】/g)];
     const missingBody=labels.some((match,i)=>!text.slice(match.index+match[0].length,labels[i+1]?.index).trim());
     if(sections.length<2||missingBody)add('split','请核对题目是否要求分开回答。可以把志望动机和入社目标各写一段。');
    }
    const years=[];
    for(const match of text.matchAll(/(?<!\d)((?:20)?\d{2})\s*(年(?:度)?)?\s*(?:\d{1,2}月(?:\d{1,2}日)?)?\s*(?:に|の)?(卒業|修了|卒|入社|新卒)(?:見込[み]?|予定|採用|を希望)?/g)){
     const y=match[1].length===2?2000+Number(match[1]):Number(match[1]);
     const batch=/^(?:卒|新卒)$/.test(match[3])||/入社/.test(match[3])&&!/^し(?:た|まし)/.test(text.slice(match.index+match[0].length));
     if((cohort&&batch&&y!==2000+Number(cohort[1]))||(y<year&&(batch||/見込|予定|希望/.test(match[0]))))years.push(match[0]);
    }
    if(years.length)add('year','请复核 '+shortList(years)+' 是否仍适用。对照当前年份 '+year+' 年'+(cohort?'和本岗位 '+cohort[1]+' 卒批次':'')+'，区分毕业时间与入社时间。',years[0]);
    const facts=text.match(/(?:20\d{2}年(?:\d{1,2}月)?(?:に)?(?:大学院|大学|日本語学校)?(?:を)?(?:修了|卒業)|\d+(?:[.,]\d+)?(?:[%点名人万倍件位社]|カ月|か月|ヶ月)|(?:金|銀|銅|優秀|最優秀|特別|奨励)賞|優勝|受賞|[A-Z]+検定|TOEIC\s*\d{3}|IELTS\s*\d(?:\.\d)?|JLPT\s*N[1-5]|日本語能力試験\s*N[1-5]|正社員|公開しました|リリースしました)/gi)||[];
    if(facts.length)add('fact','对照简历或原始记录核实 '+shortList(facts)+'，区分个人贡献和团队成果。',facts[0]);
   }
   return {index,n,noBreak,issues,parts:sentences(text)};
  });
  for(let i=0;i<results.length;i++){
   const current=results[i];
   for(let k=0;k<i;k++){
    const prior=results[k];
    const match=current.parts.find(a=>prior.parts.some(b=>similar(a,b)));
    if(!match)continue;
    const quote=Array.from(match.raw).slice(0,40).join('')+(Array.from(match.raw).length>40?'…':'');
    for(const [item,other] of [[current,prior],[prior,current]]){
     if(!item.issues.some(x=>x.key==='repeat'))item.issues.push({key:'repeat',msg:'与第 '+(other.index+1)+' 题有相似表述「'+quote+'」。保留必要事实，看看能否换个角度展开。',hit:match.raw,required:false});
    }
    break;
   }
  }
  return results.map(({parts,...r})=>({...r,state:r.issues.some(x=>x.required)?'fix':r.issues.length?'verify':'clear'}));
 }
 return {audit,plain:j=>j.es.map(q=>q.title+'\n'+q.text).join('\n\n')};
})();
function openPreflight(j=cur()){
 if(!j||!j.es.length){toast('请先添加 ES 题目');return}
 const rows=esPreflight.audit(j,db.jobs,Number(today().slice(0,4)));
 const stats={fix:'待修改',verify:'请核对',clear:'未见异常'};
 const counts=Object.keys(stats).map(k=>[k,rows.filter(r=>r.state===k).length]).filter(([,n])=>n);
 const body=`<div class="pfReport">
  <div class="pfTop">${identity(j)}<div class="pfStats">${counts.map(([k,n])=>`<span class="pf-${k}">${n} 题${stats[k]}</span>`).join('')}</div></div>
  <small>仅在本机检查当前稿。字数按字符计算，最终以 MyPage 为准。企业名只对照投递列表，关键词和相似句提示需自行判断。</small>
  ${rows.map(r=>{
   const q=j.es[r.index];
   return `<section class="pfItem pf-${r.state}" aria-labelledby="pfTitle${r.index}">
    <div class="pfLine"><b id="pfTitle${r.index}">第 ${r.index+1} 题</b><span class="pfStatus">${ic(r.state==='clear'?'check':'info',15)}${stats[r.state]}</span>
    ${btn('pfJump:'+r.index,'去编辑'+ic('right',15),'text push','编辑第 '+(r.index+1)+' 题')}</div>
    <p lang="ja">${esc(q.title)}</p>
    <div class="pfNums"><span>要求 ${q.min?q.min+'–':''}${q.max} 字${q.min?'':'以内'}</span><span>含换行 <b>${r.n}</b></span><span>不含换行 <b>${r.noBreak}</b></span></div>
    ${r.issues.length?`<ul>${r.issues.map(x=>`<li class="${x.required?'pf-fix':'pf-verify'}" data-pf="${x.key}">${esc(x.msg)}</li>`).join('')}</ul>`:''}
   </section>`;
  }).join('')}
 </div>`;
 dialog('ES 提交前检查',body,null,null,null,true);
 const report=box.querySelector('.pfReport');
 report.insertAdjacentHTML('afterend',`<div class="pfTools">${btn('close','返回草稿','sub')}${btn('pfCopy',ic('copy',16)+'复制全部问答','primary')}</div>`);
 report.nextElementSibling.querySelector('[data-act="pfCopy"]').onclick=()=>copy(esPreflight.plain(j));
 report.onclick=event=>{
  const target=event.target.closest('[data-act^="pfJump:"]');
  if(!target)return;
  const i=Number(target.dataset.act.split(':')[1]);
  go('es',j.id,i);
  const answer=$('#answer');
  if(!answer)return;
  const issue=rows[i].issues.find(x=>x.hit&&answer.value.includes(x.hit));
  const pos=issue?answer.value.indexOf(issue.hit):answer.value.length;
  answer.focus({preventScroll:true});
  answer.setSelectionRange(pos,pos);
  answer.scrollIntoView({block:'center'});
 };
}
document.addEventListener('click',e=>{
 if(e.target.closest('[data-act="preflight"]'))openPreflight();
});


/* Capture only after start(), using the default input. All audio stays in memory.
   Stopping ends the input immediately, before asynchronous decoding starts. */
function createInterviewMic({onLevel,onLimit,onError}={}){
 const rate=16000,limit=180,abortMessage='录音已取消。';
 let current=null;
 const notify=(callback,...args)=>{
  try{callback?.(...args)}catch{/* UI errors must not interfere with device cleanup. */}
 };
 function closeTracks(stream){
  for(const track of stream?.getTracks()||[]){
   track.onended=null;
   try{track.stop()}catch{}
  }
 }
 function release(s){
  clearInterval(s.meter);clearTimeout(s.limitTimer);
  closeTracks(s.stream);
  s.stream=null;
  try{s.source?.disconnect()}catch{}
  try{s.analyser?.disconnect()}catch{}
  try{s.ctx?.close().catch(()=>{})}catch{}
  s.ctx=s.source=s.analyser=null;
  if(s.showingLevel){s.showingLevel=false;notify(onLevel,0)}
 }
 function dispose(s){
  if(current!==s)return;
  current=null;
  window.removeEventListener('pagehide',cancel);
  s.abort();
  if(s.recorder){
   s.recorder.onstop=s.recorder.ondataavailable=s.recorder.onerror=null;
   try{if(s.recorder.state!=='inactive')s.recorder.stop()}catch{}
  }
  s.parts.length=0;
  release(s);
 }
 function cancel(){if(current)dispose(current)}
 function interrupted(s,reason){
  if(current!==s||s.phase!=='recording')return;
  dispose(s);
  notify(onError,reason);
 }
 function finishInput(s){
  if(s.phase!=='recording')return;
  s.phase='ended';
  try{s.recorder.stop()}catch{s.finalized(false)}
  release(s);
 }
 async function start(){
  if(current)throw new Error('本次录音还未结束，请先停止或取消。');
  if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia)
   throw new Error('无法使用麦克风。请在 Chrome 中通过本机预览地址或 HTTPS 打开手帖。');
  if(!window.MediaRecorder||!window.AudioContext||!window.OfflineAudioContext)
   throw new Error('此浏览器不支持录音转换，请用新版 Chrome 打开。');
  const s={phase:'opening',parts:[]};
  current=s;
  s.cancelled=new Promise(resolve=>{s.abort=()=>resolve(null)});
  window.addEventListener('pagehide',cancel);
  try{
   s.ctx=new AudioContext();
   if(s.ctx.state==='suspended')s.ctx.resume().catch(()=>{});
   const incoming=navigator.mediaDevices.getUserMedia({
    audio:{channelCount:{ideal:1},echoCancellation:true,noiseSuppression:true},video:false
   }).then(stream=>{
    // A native permission prompt may remain open after the user cancels in our UI.
    if(current!==s){closeTracks(stream);return null}
    s.stream=stream;return stream;
   });
   const stream=await Promise.race([incoming,s.cancelled]);
   if(current!==s)throw new Error(abortMessage);
   if(!stream?.getAudioTracks().some(track=>track.readyState==='live'))
    throw new DOMException('No audio input','NotFoundError');
   s.source=s.ctx.createMediaStreamSource(stream);
   s.analyser=s.ctx.createAnalyser();
   s.analyser.fftSize=1024;
   s.source.connect(s.analyser); // No connection to speakers, avoiding feedback.
   const samples=new Float32Array(s.analyser.fftSize);
   const format='audio/webm;codecs=opus';
   const recorder=s.recorder=MediaRecorder.isTypeSupported?.(format)?
    new MediaRecorder(stream,{mimeType:format,audioBitsPerSecond:64000}):new MediaRecorder(stream);
   s.finished=new Promise(resolve=>{s.finalized=resolve});
   recorder.ondataavailable=e=>{
    if(current===s&&e.data?.size)s.parts.push(e.data);
   };
   recorder.onerror=()=>{
    s.finalized(false);
    interrupted(s,'录音中断，请检查麦克风连接和权限后重新录制。');
   };
   recorder.onstop=()=>{
    s.finalized(true);
    interrupted(s,'麦克风意外停止，请确认设备可用后重新录制。');
   };
   for(const track of stream.getAudioTracks()){
    track.onended=()=>interrupted(s,'麦克风连接已断开或权限已收回，请检查后重新录制。');
   }
   recorder.start(500);
   s.phase='recording';
   s.showingLevel=true;
   s.limitTimer=setTimeout(()=>{
    if(current!==s||s.phase!=='recording')return;
    finishInput(s);
    if(current===s)notify(onLimit);
   },limit*1000);
   let level=0;
   s.meter=setInterval(()=>{
    if(current!==s||s.phase!=='recording')return;
    s.analyser.getFloatTimeDomainData(samples);
    let power=0;
    for(const sample of samples)power+=sample*sample;
    level=Math.min(1,Math.max(level*.72,Math.sqrt(power/samples.length)*6));
    notify(onLevel,level);
   },70);
  }catch(err){
   if(current!==s)throw new Error(abortMessage);
   dispose(s);
   const message={
    NotAllowedError:'未取得麦克风权限。请检查 Chrome 的网站权限和系统的麦克风权限后再试。',
    SecurityError:'浏览器限制了麦克风访问。请确认当前页面允许录音。',
    NotFoundError:'没找到可用的麦克风，请连接输入设备后重试。',
    NotReadableError:'麦克风无法启动，可能被其他应用占用，请检查设备后重试。',
    OverconstrainedError:'当前输入设备不支持所需的录音参数，请切换麦克风重试。',
    NotSupportedError:'浏览器不支持此录音格式，请用新版 Chrome 重试。'
   }[err?.name];
   throw new Error(message||'无法开始录音，请检查麦克风和浏览器权限后再试。');
  }
 }
 function encodeWave(audio){
  const length=Math.min(audio.length,rate*limit);
  if(!length||!audio.numberOfChannels||audio.sampleRate!==rate)throw new Error('无效音频');
  const channels=Array.from({length:audio.numberOfChannels},(_,i)=>audio.getChannelData(i));
  const data=new ArrayBuffer(44+length*2),v=new DataView(data);
  const ascii=(pos,str)=>{for(let i=0;i<str.length;i++)v.setUint8(pos+i,str.charCodeAt(i))};
  const u16=(pos,n)=>v.setUint16(pos,n,true),u32=(pos,n)=>v.setUint32(pos,n,true);
  ascii(0,'RIFF');u32(4,data.byteLength-8);ascii(8,'WAVE');ascii(12,'fmt ');
  u32(16,16);u16(20,1);u16(22,1);u32(24,rate);u32(28,rate*2);u16(32,2);u16(34,16);
  ascii(36,'data');u32(40,length*2);
  for(let i=0;i<length;i++){
   let sum=0;
   for(const channel of channels)sum+=channel[i];
   const x=Math.max(-1,Math.min(1,sum/channels.length));
   v.setInt16(44+i*2,Math.round(x*(x<0?32768:32767)),true);
  }
  return new Blob([data],{type:'audio/wav'});
 }
 async function stop(){
  const s=current;
  if(!s)throw new Error('目前没有正在进行的录音。');
  if(s.phase==='opening'){cancel();throw new Error('麦克风尚未就绪，请重新开始录音。')}
  if(s.phase==='processing')throw new Error('正在转换录音，请稍候。');
  finishInput(s);
  s.phase='processing';
  let timeout;
  try{
   const done=await Promise.race([s.finished,s.cancelled,new Promise(resolve=>{timeout=setTimeout(()=>resolve(false),6000)})]);
   if(!done||!s.parts.length)throw new Error('未收到完整录音');
   const encoded=new Blob(s.parts,{type:s.recorder.mimeType});
   s.parts.length=0;
   const bytes=await encoded.arrayBuffer();
   if(current!==s)throw new Error(abortMessage);
   // decodeAudioData resamples the complete file to the context's output rate.
   const decoder=new OfflineAudioContext(1,1,rate);
   const audio=await Promise.race([decoder.decodeAudioData(bytes),s.cancelled]);
   if(current!==s)throw new Error(abortMessage);
   return encodeWave(audio);
  }catch{
   throw new Error(current===s?'录音过短或音频转换失败，请重新录制几秒后再试。':abortMessage);
  }finally{
   clearTimeout(timeout);
   dispose(s);
  }
 }
 return {start,stop,cancel};
}


// Local practice mode. The transcript is data only. No generated facts or network access.
const quickCoach = (() => {
  const text = x => typeof x === 'string' ? x.trim() : '';
  const chars = s => Array.from(s);
  const clean = s => s.normalize('NFKC').replace(/[\p{P}\p{Z}\s]/gu, '');
  const sentences = s => s.split(/[。？！!?\n]+/u).map(text).filter(Boolean);
  const pat = {
    intent:/志望|希望|目指|挑戦したい|携わりたい|入社後|将来|なりたい|働きたい|取り組みたい|関わりたい|したい(?:です|と思|と考|。|$)|もらいたい|たいと思/,
    employer:/御社|貴社|志望|選考|企業選び|就職活動|会社選び|入社/,
    interest:/魅力|ひかれ|惹かれ|興味|関心|きっかけ|面白さ/,
    user:/お客|顧客|利用者|使う人|ユーザー|来場者|参加者|お客様|相手/,
    team:/仲間|チーム|グループ|メンバー|共同|分担|協力|各自|私たち|私達/,
    role:/担当|役割|リーダー|取りまとめ|任され|受け持|責任者|代表|係を/,
    conflict:/対立|意見が分かれ|意見が違|もめ|納得してもらえ|反対|意見が合わ|意見の違い|衝突/,
    inquiry:/聞き取|聞いた|聞きました|話を聞|伺い|伺った|インタビュー|ヒアリング|アンケート/,
    research:/研究|調査|論文|仮説|検証|実験|比較|分析|データ|観察|調べています|記録しています/,
    design:/開発|実装|設計|試作|アプリ|プログラム|システム|画面|ウェブ|ツール|サイト/,
    learned:/気づ|分かりま|わかりま|学びました|学んだ|学べま|知りました|実感|大切だと/,
    struggle:/苦労|課題|問題|大変|難し|困っ|迷い|迷っ|間に合わ|失敗|苦手|悩み|悩ん|うまくいか|つまず|遅れ|不合格|落ちた/,
    reason:/理由|ために|ことから|なので|たので|からです|ためです|なぜなら|そこで|をきっかけ|と思い、|と考え、/,
    choice:/選び|選ん|判断|決め|優先|変更|見直|工夫|提案|変え|減ら|調整/,
    action:/担当|試し|練習|作成|作り|作っ|考案|相談|調べ|工夫|参加|準備|提案|話し合|確かめ|整理|共有|企画|改善|計画し|実行|まとめ|変え|見直|学習|続け|記録|声をかけ|協力|取り組/,
    pending:/まだ(?:分か|わか|未|出て|決ま|確認|終わ|途中)|(?:作業|調査|研究)の途中|予定です|未定|結果待ち|結果を待|進めています|集めています|取り組んでいます/,
    values:/重視|大切|譲れ|価値観|信頼|選びたい|比べます/,
    prevention:/間違|失敗|気をつけ|それ以来|気を付け|遅れ/,
    result:/結果|おかげ|できました|できた|になった|になりました|達成|完成|仕上げ|受賞|提出|成功|合格|減りました|増えました|短縮|高まり|上がり|解決しました|終え|喜ん|間に合い/,
    metric:/[0-9０-９一二三四五六七八九十百]+\s*(?:%|％|倍|分|件|点|時間|回|人|名|日|週|か月|年|社|秒)/,
    past:/ました|たことが|[しっいけれめべえん]た(?:。|$|[、,])|だった|した経験/,
    communication:/説明|伝え|話す|声をかけ|対応|案内|連絡|接客|相談|教え/,
    learn:/勉強|学習|学んで|練習|習得|身につけ|授業|資格/,
    unclear:/^(?:えっと|ええと|はい|いいえ|特にありません|そうです|そうですね|分かりません|わかりません|思いつきません|ないです|まだです|ありません|うーん|すみません)+$/,
  };
  const has = (s,k) => pat[k].test(s);
  const moves = s => ['action','choice','inquiry','research','design','communication'].some(k=>has(s,k));
  const jp = s => /[ぁ-んァ-ヶ]/u.test(s);

  // Pick a literal span near the feature that triggered the question.
  function quote(s,focus) {
    const parts = s.split(/[。！？、，,!?\r\n「」『』]+/u).map(text).filter(Boolean);
    const meaningful = parts.filter(p=>!has(clean(p),'unclear'));
    const pool = meaningful.length ? meaningful : parts;
    const matches=focus?pool.filter(p=>has(p,focus)):[];
    const part = matches.find(p=>chars(p).length>=4&&chars(p).length<=21)||matches[0]||pool.find(moves)||pool[0]||s;
    const a=chars(part);
    if(a.length<=21)return part;
    const m=focus && pat[focus].exec(part);
    const left=m?m.index:Math.max(0,part.length-8),right=m?m.index+m[0].length:part.length;
    const cuts=[0,...Array.from(part.matchAll(/は|を|が|から|ので|こと|ため|に|で|と|も/gu),x=>x.index+x[0].length),part.length];
    let best='';
    for(const start of cuts){
      if(start>left)break;
      for(const end of cuts){
        if(end<right||end-start>42)continue;
        const v=part.slice(start,end);
        if(chars(v).length<=21&&v.length>best.length)best=v;
      }
    }
    return best||a.slice(-21).join('').trim();
  }

  // Never put the transcript into the spoken question. It is shown separately as evidence.
  function follow(context, turns) {
    const src=turns.map(t=>text(t.answer)), s=src.at(-1)||'', all=src.join('。');
    const prompt=turns.map(t=>text(t.question));
    const topic=[text(context?.topic),prompt[0]].join(' ');
    const used=new Set(prompt.map(clean));
    const list=[];
    function add(key,question,already){
      if(!used.has(clean(question)) && !(already && prompt.some(p=>already.test(p))))list.push({key,question});
    }
    const planned=has(s,'intent')&&(!has(s,'past')||/たいです|たいと思|たいと考|たいからです/.test(s));
    const interest=has(s,'interest')||has(s,'employer');
    const career=/キャリア|入社|将来|なりたい|目標|成長/.test(topic);
    if(!clean(s)||has(clean(s),'unclear')||!jp(s))
      add(null,'身近な出来事を一つ思い出して、短い日本語でお話しいただけますか。');
    if(turns.length===1&&clean(s).length>8){
      if(/来日|進学|日本で学ぶ|学校を選/.test(topic))
        add('interest','実際に学び始めてから、特に印象に残っていることは何ですか。');
      if(/内定|職場が二つ|会社選び|企業選び/.test(topic))
        add('values','その条件が満たされているか、選考のどの場面で確かめたいですか。');
      if(/価値観|折り合い/.test(topic))
        add('values','相手の考えを聞いて、見方が変わった点はありますか。');
      if(/先輩への相談/.test(topic)&&has(s,'communication'))
        add('communication','相談を始めるとき、実際にどんな言葉で切り出しますか。');
      if(/まとめ役|リーダー/.test(topic)&&has(s,'team'))
        add('team','希望する役割が重なった場合、どうやって分担を決めますか。');
      if(/弱|短所|習慣|失敗|再発防止/.test(topic)&&has(s,'prevention'))
        add('prevention','最近、その経験を生かせた場面はありましたか。');
      if(/やり直|次に変え|見直しますか/.test(topic)&&planned)
        add('intent','そのやり方が効果的かどうか、何を見て判断しますか。');
      if(/キャリア|成長計画/.test(topic)&&planned)
        add('intent','次の段階に進むために、どんな力が必要だと考えていますか。');
      if(/社会人像|信頼され/.test(topic))
        add('values','そのような人に近づくために、今から始められることは何ですか。');
      if(/行動を変えた|乗り越え|考え直し/.test(topic)&&moves(s))
        add('choice','取り組み方を変えたことで、どのような違いを感じましたか。');
      if(/職種|仕事|業務/.test(topic)&&planned&&has(s,'user'))
        add('user','利用する方に直接お話を聞けるとしたら、何を確かめたいですか。');
      if(/チーム|仲間|共同/.test(topic)&&has(s,'team')&&/交代|引き継|当番|分担/.test(s))
        add('team','分担した作業をつなぐために、どんな情報を共有しましたか。');
    }
    if(has(s,'conflict')){
      add('conflict','意見が分かれたとき、ご自身はまず何を確かめましたか。',/意見が分かれたとき.*何を確かめ/);
      add('conflict','それぞれの立場で、何を一番大切にしていましたか。');
    }
    if(has(s,'pending')&&!planned){
      add('pending','現時点で、どこまで分かっているかを教えていただけますか。');
      add('pending','次の一歩として、何から始める予定ですか。');
    }
    if(interest||planned){
      if(!has(all,'reason')&&!has(all,'past')&&!career)
        add(interest?(has(s,'interest')?'interest':'employer'):'intent','そう考えるようになったきっかけを、一つお聞かせいただけますか。',/きっかけ/);
      if(has(s,'employer')||/志望|就職活動|応募/.test(topic))
        add(has(s,'employer')?'employer':'intent','当社のどのような仕事に、ご自身の関心との接点を感じますか。',/当社のどの|当社のどんな/);
      if(has(s,'user'))
        add('user','どんな方の、どのような場面での困りごとに取り組みたいですか。');
      if(career||planned)
        add('intent','その目標に向けて、最初にどんな経験を積みたいですか。',/最初にどんな経験/);
      add(interest?'interest':'intent','これまでの経験のうち、その仕事に生かせそうなものを一つ挙げていただけますか。');
    }
    if(has(s,'team')&&!has(all,'role')&&!planned)
      add('team','チームの中で、ご自身が受け持った部分を教えていただけますか。',/役割|担当|受け持/);
    if(has(s,'struggle')&&!moves(s))
      add('struggle','その状況で、最初にどんな行動を取りましたか。',/最初に.*行動/);
    if(has(s,'inquiry'))
      add('inquiry','話を聞く前と後で、ご自身の考えに変化はありましたか。');
    if(has(s,'choice')&&!has(s,'reason'))
      add('choice','その方法を選ぶとき、どんな点を重視しましたか。',/なぜ.*選|選んだ理由|判断の基準/);
    if(has(s,'result')&&!has(s,'pending')&&!planned){
      if(has(s,'metric'))add('metric','今お話しになった数字は、どのように確認したものですか。');
      add('result','その結果には、どのような要因が関わっていたと考えますか。');
      add('result','同じことにもう一度取り組むなら、どこを変えたいですか。',/やり直|もう一度.*変え/);
    }
    if(has(s,'research')&&!planned){
      add('research','調べるうえで、何を手掛かりに判断しましたか。');
      add('research','今の調べ方では分かりにくい点はありますか。');
    }
    if(has(s,'design')){
      add('design','実際に使う人の立場で、どんな点を確かめたいですか。');
      add('design','ご自身で工夫したところを、一つ具体的に説明していただけますか。');
    }
    if((has(s,'communication')||has(s,'user'))&&!planned)
      add(has(s,'user')?'user':'communication','相手の立場を考えて、どのような点に気を配りましたか。');
    if((has(s,'team')||has(s,'role'))&&!planned)
      add(has(s,'role')?'role':'team','ご自身の作業を進めるうえで、周りの方とはどのように連携しましたか。');
    if(has(s,'learn'))add('learn','学んだことを自分で使えるかどうか、どのように確かめていますか。');
    if(has(s,'learned'))add('learned','その気づきを今後どのような場面で生かしたいですか。');
    if(moves(s)&&!has(all,'result')&&!planned&&!has(s,'pending'))
      add('action','取り組んだ後に、何か変化はありましたか。',/結果|どう変わ|変化/);
    if(/弱|短所|苦手|改善したい/.test(topic))
      add('struggle','最近、その点を意識して行動を変えた場面はありますか。');
    if(/自己紹介|自己PR|強み|長所/.test(topic))
      add(null,'今のお話の中で、ご自身らしさが表れた場面を一つ教えていただけますか。');
    if(/来日|進学|学校|日本で/.test(topic))
      add(null,'実際に見たり聞いたりして、特に印象に残ったことはありますか。');
    if(text(context?.role))add(null,'今のお話を、応募された職種でどう生かしたいですか。');
    for(const q of ['具体的な場面を一つ挙げて、もう少し詳しくお話しいただけますか。','その中で、ご自身が一番大切にしていることは何ですか。','そう考えた背景には、どのような経験がありますか。','別の立場から見ると、どんな点が気になりますか。','これから確かめてみたいことはありますか。','今日のお話で、最後に一番伝えておきたい点は何ですか。']) add(null,q);
    const {question,key}=list[0];
    return {question,evidence:quote(s,key)};
  }

  // Conservative surface edits only. Ambiguous readings and embedded clauses stay intact.
  const endings = [
    ['話し合った','話し合いました'],['思った','思いました'],['使った','使いました'],
    ['習った','習いました'],['手伝った','手伝いました'],['買った','買いました'],
    ['作った','作りました'],['取った','取りました'],['頑張った','頑張りました'],
    ['配った','配りました'],['終わった','終わりました'],['決まった','決まりました'],
    ['分かった','分かりました'],['聞いた','聞きました'],['書いた','書きました'],
    ['働いた','働きました'],['読んだ','読みました'],['学んだ','学びました'],
    ['選んだ','選びました'],['取り組んだ','取り組みました'],['話した','話しました'],
    ['出した','出しました'],['見直した','見直しました'],['調べた','調べました'],
    ['決めた','決めました'],['考えた','考えました'],['始めた','始めました'],
    ['受けた','受けました'],['辞めた','辞めました'],['やめた','やめました'],
    ['続けた','続けました'],['落ちた','落ちました'],['できた','できました'],
    ['だった','でした'],['している','しています'],['だと思う','だと思います']
  ];
  const fixes = [
    [/(?:ました|です|ます|でした)です(?=[。！？!?\n]|$)/gu,m=>m.slice(0,-2),'句尾已有敬体，去掉重复的「です」。'],
    [/貴社/gu,()=> '御社','面试口述一般用「御社」，书面申请可以保留「貴社」。'],
    [/(?:参加|担当|準備|改善|相談|整理|説明|研究|発表|開発|提案|確認|練習|挑戦|作成|協力|連絡|経験|勉強|企画|実施)した(?=[。！？!?\n]|$)/gu,m=>m.slice(0,-2)+'しました','把独立句末的「した」改为「しました」，保留过去时。'],
    [new RegExp('(?:'+endings.map(([a])=>a).join('|')+')(?=[。！？!?\\n]|$)','gu'),m=>endings.find(([a])=>a===m)[1],'这里是独立句尾，换成对应的敬体更适合面试。'],
    [/(?:思って|考えて|取り組んで|続けて|学んで|働いて|頑張って|して)ます(?=[。！？!?\n]|$)/gu,m=>m.slice(0,-2)+'います','补回口语中省略的「い」，正式场合可以说得更完整。'],
    [/(?:^|(?<=[。\n]))(?:ええと|えーっと|えっと|あのう)[、，, 　]+(?=[ぁ-んァ-ヶ一-龥A-Za-z])/gu,()=> '','可以省略句首填充词，直接说主题。'],
    [/やっぱり/gu,()=> 'やはり','可选润色，用稍正式的「やはり」保留原来的语气。'],
    [/すごく/gu,()=> 'とても','可选润色，面试中用较中性的「とても」表达程度。']
  ];

  function revise(turns) {
    const corrections=[];
    let example='';
    for(let n=0;n<turns.length&&corrections.length<3;n++){
      const src=text(turns[n].answer), slots=[];
      for(const [rx,change,why] of fixes){
        for(const m of src.matchAll(rx)){
          if(corrections.length+slots.length>=3)break;
          const prefix=src.slice(0,m.index);
          if(/[「『“][^」』”]*$/u.test(prefix))continue;
          const start=m.index, end=start+m[0].length, replacement=change(m[0]);
          if(slots.some(x=>x.end>start&&x.start<end))continue;
          const lead=prefix.split(/[、。！？\n]/).at(-1);
          const right=src.slice(end).split(/[、。！？\n]/)[0];
          const a=replacement&&!right&&chars(lead).length<=18?start-lead.length:start;
          const b=replacement?end:end+chars(right).slice(0,18).join('').length;
          if(!replacement&&!right)continue;
          slots.push({a,b,start,end,replacement,why});
        }
      }
      // Merge intersecting excerpts so that each displayed edit is independently applicable.
      const groups=[];
      for(const p of slots.sort((x,y)=>x.a-y.a)){
        const last=groups.at(-1);
        if(last&&last.b>p.a){last.b=Math.max(last.b,p.b);last.parts.push(p)}
        else groups.push({a:p.a,b:p.b,parts:[p]});
      }
      let polished=src;
      const records=[];
      for(const {a,b,parts} of groups.reverse()){
        const before=src.slice(a,b);
        let after=before;
        for(const p of parts.sort((x,y)=>y.start-x.start))
          after=after.slice(0,p.start-a)+p.replacement+after.slice(p.end-a);
        const why=Array.from(new Set(parts.reverse().map(p=>p.why))).join('');
        records.push({turn:n+1,before,after,why});
        polished=polished.slice(0,a)+after+polished.slice(b);
      }
      if(n===0&&polished!==src)example=polished;
      corrections.push(...records.reverse());
    }
    return {corrections,example,guarded:!example};
  }

  function review(context,turns){
    const lines=turns.map(t=>text(t.answer)),first=lines[0],all=lines.join('。');
    const topic=text(context?.topic)+' '+text(turns[0].question);
    const edits=revise(turns);
    const cite=(n,k)=>'第 '+(n+1)+' 题的「'+quote(lines[n],k)+'」';
    const focus=['role','choice','inquiry','action','design','research','struggle','learned','result','intent','interest','user','metric'].find(k=>has(first,k));
    const use={role:'可以用来界定自己的职责',choice:'可以作为解释判断依据的起点',inquiry:'可以接着说明你想从对方那里了解什么',action:'给了面试官一个可以追问的行动线索',design:'能把话题落到具体的工作对象上',research:'适合用来引出你判断的依据',struggle:'点到了值得展开的难处',learned:'适合用来说明你如何看待这次经历',result:'适合接着解释你用什么标准判断结果',intent:'表达了意向，可以保留在开头',interest:'点出了兴趣所在',user:'可以帮助听者理解事情与谁有关',metric:'给出了具体数量，记得说明它指什么'};
    let strength=cite(0,focus)+(use[focus]||'可以作为起点，下一句补一个当时的细节')+'。';
    let content,next;
    const future=has(first,'intent')&&(!has(first,'past')||/たいです|たいと思|たいと考|たいからです/.test(first));
    const extra=lines.findIndex((s,i)=>i>0&&jp(s)&&clean(s).length>=7&&!clean(first).includes(clean(s))&&(moves(s)||has(s,'reason')||has(s,'result')));
    if(!clean(first)||has(clean(first),'unclear')||!jp(first)){
      strength='首答里可核对的日语信息较少，先保留你最有把握的一件事。';
      content='回到开场题，先用一句日语直接回答，再用一件亲历的小事补充理由。';
      next='先写两个日语关键词，遮住稿子，把它们连成一个完整句子。';
    }else if(extra>0){
      const k=['role','choice','action','reason','result'].find(k=>has(lines[extra],k));
      content=cite(extra,k)+'比首答多了一个可用的细节。若它直接回应开场题，可以把这一点提前。';
      next='再答首题，把追问中补充的细节压缩为一句，然后停下来检查是否说清自己的判断。';
    }else if(has(first,'employer')||/志望|応募|会社選び|就職活動/.test(topic)){
      content='把选择标准和岗位实际工作连起来。'+(text(context?.role)?'对照目标岗位「'+chars(text(context.role)).slice(0,28).join('')+'」，':'')+'挑一个能从招聘材料核实的具体任务，说清它为什么吸引你。';
      next='试着替换公司名。如果原话仍完全适用，就补一条自己查过的业务或项目细节。';
    }else if(future||/キャリア|将来|入社後|目標/.test(topic)){
      content='把目标缩到入职后能开始的一件事，交代想帮助谁、先做什么，以及怎样知道有进展。';
      next='分别用一句「まずは」和一句「将来は」区分第一步和长期愿望。';
    }else if(has(first,'team')&&!has(all,'role')){
      content='把团队的共同目标和本人负责的部分分开说，用一个具体动作说明你怎样与其他人配合。';
      next='用「私が担当したのは」起句，说出自己实际交付的东西，再补一句协作过程。';
    }else if(has(first,'research')){
      content='把要弄清的问题、判断依据和目前能得出的结论分开。还在进行中的工作可以说到验证方法为止。';
      next='避开专业术语，用一个具体比较向第一次听到这个主题的人解释你的做法。';
    }else if(has(all,'pending')){
      content='区分已经做完、仍在确认和之后打算做的部分。尚未得到的结果可以明确说仍在等待。';
      next='用「現時点では」交代当前状态，再用「次に」说明下一步。';
    }else if(!moves(first)){
      content='在首答后补一个具体场景。先交代当时需要解决什么，再说明你本人作出的选择。';
      next='试着用「例えば」接一个亲历的例子，只说一件事。';
    }else if(!has(first,'reason')||has(first,'choice')){
      content='在行动前加一句判断依据，说明当时受到什么限制、为什么采用这种处理方式。';
      next='用「〜と考え、〜ました」说一次当时的判断和实际行动。';
    }else if(!has(all,'result')){
      content='在行动后补一句实际观察到的变化。没有明确结果时，讲清已经确认到哪一步。';
      next='用两句话分别说明做法和变化，只说自己能够证实的部分。';
    }else{
      content='把发生的变化和你自己的贡献分开交代，说明哪些结果能直接从行动中观察到。';
      next='换一个听众复述这段经历，请对方用一句话说出你的贡献。';
    }
    const long=sentences(all).find(s=>chars(s).length>63);
    const end=all.match(/(?:ませんでした|でした|です|ます|ました|ません)(?=[。！？!?\n]|$)/);
    let language;
    if(edits.corrections.length){
      const c=edits.corrections[0];
      language='先练第 '+c.turn+' 题的「'+c.before+'」。'+c.why;
    }else if(!jp(first))language='尚无足够日语原文可逐句核对。可先用「私は〜です」或「〜と考えています」表达观点。';
    else if(long)language='「'+quote(long)+'」所在的句子较长。可在行动与结果之间停顿，分成两句表达。';
    else if(end)language='「'+end[0]+'」是敬体句尾。可以保持这一语气，句中修饰语不必一律改成敬体。';
    else language='练习时把主要判断说成完整的一句，再检查末尾是否适合用「です」或「ます」。';
    return {strength,content,language,...edits,next};
  }
  return {follow,review};
})();


/* Browser-only Japanese transcription. No microphone access or uploads here.
   Input is the fixed mono 16 kHz PCM16 WAV produced by createInterviewMic(). */
const browserVoice=(()=>{
 const rate=16000,limit=180,block=320,margin=rate/4;
 const workerURL=new URL('./voice/worker.js',document.baseURI);
 let worker=null,current=null,idleTimer;
 const cancelled=()=>new DOMException('已取消转写。','AbortError');
 const invalid=()=>new Error('录音格式不正确，请重新录音。');
 function samples(buffer){
  const data=new DataView(buffer);
  const u16=i=>data.getUint16(i,true),u32=i=>data.getUint32(i,true);
  const tag=(i,s)=>Array.from(s).every((c,n)=>data.getUint8(i+n)===c.charCodeAt(0));
  if(buffer.byteLength<44||buffer.byteLength%2||!tag(0,'RIFF')||!tag(8,'WAVEfmt ')||
     u32(4)!==buffer.byteLength-8||u32(16)!==16||u16(20)!==1||u16(22)!==1||
     u32(24)!==rate||u32(28)!==rate*2||u16(32)!==2||u16(34)!==16||
     !tag(36,'data')||u32(40)!==buffer.byteLength-44)throw invalid();
  const pcm=new Float32Array(u32(40)/2);
  const runs=[];
  let active=0;
  // Measure AC energy per 20 ms. Ignore isolated clicks and a constant DC offset.
  for(let start=0;start<pcm.length;start+=block){
   const end=Math.min(pcm.length,start+block),n=end-start;
   let sum=0,squares=0;
   for(let i=start;i<end;i++){
    const x=data.getInt16(44+2*i,true)/32768;
    pcm[i]=x;sum+=x;squares+=x*x;
   }
   if(squares/n-(sum/n)**2>0.0025**2){
    const previous=runs.at(-1);
    if(previous&&start-previous.end<rate*.5)previous.end=end;
    else runs.push({start,end});
    active+=n;
   }
  }
  if(active<rate*.16)throw new Error('没有听到清晰的声音。请靠近麦克风，用日语说完一句话再停止。');
  // Prefer natural pauses. For uninterrupted speech the worker uses overlapping windows.
  const segments=[];
  for(const run of runs){
   const previous=segments.at(-1);
   if(previous&&run.end-previous.start<=rate*29)previous.end=run.end;
   else segments.push(run);
  }
  return segments.map(({start,end})=>pcm.slice(Math.max(0,start-margin),end+margin));
 }
 function release(){
  clearTimeout(idleTimer);
  if(worker){
   worker.onmessage=worker.onerror=worker.onmessageerror=null;
   worker.terminate();worker=null;
  }
 }
 function leave(){
  if(current)current.abort();
  else release();
 }
 window.addEventListener('pagehide',leave);
 async function run(wavBlob,signal,progress,prepareOnly){
  if(signal?.aborted)throw cancelled();
  if(current)throw new Error('语音引擎正在工作，请先等待或取消。');
  if(!window.Worker||!window.WebAssembly||!/^https?:$/.test(workerURL.protocol)||workerURL.origin!==location.origin)
   throw new Error('本机转写需要支持 WebAssembly 的新版浏览器。请通过网站或本机预览地址打开。');
  if(!prepareOnly&&(!(wavBlob instanceof Blob)||wavBlob.size<44||wavBlob.size>44+2*rate*limit))throw invalid();
  clearTimeout(idleTimer);
  return new Promise((resolve,reject)=>{
   const task={abort:()=>finish(cancelled())};
   current=task;
   let timeout;
   const notify=message=>{
    if(current!==task)return;
    clearTimeout(timeout);
    timeout=setTimeout(()=>finish(new Error('转写等待时间过长，请检查网络或分段录音后重试。')),180000);
    try{progress?.(message)}catch{/* A view update must not interrupt cleanup. */}
   };
   function finish(error,result){
    if(current!==task)return;
    current=null;
    clearTimeout(timeout);
    signal?.removeEventListener('abort',task.abort);
    if(error){release();reject(error);return}
    worker.onmessage=worker.onerror=worker.onmessageerror=null;
    idleTimer=setTimeout(release,180000);
    resolve(result);
   }
   signal?.addEventListener('abort',task.abort,{once:true});
   notify(prepareOnly?'正在检查约 103 MB 的本机转写资源…':'正在检查录音音量…');
   const input=prepareOnly?Promise.resolve(null):wavBlob.arrayBuffer();
   input.then(buffer=>{
    if(current!==task)return;
    const audio=prepareOnly?null:samples(buffer);
    if(!prepareOnly)notify(worker?'正在准备日语转写…':'首次使用需从本站加载约 103 MB 的转写资源…');
    if(current!==task)return;
    const failed=()=>finish(new Error('无法启动本机转写。请检查网络，或关闭其他占用内存的页面后重试。'));
    try{
     worker??=new Worker(workerURL,{type:'module',name:'interview-transcription'});
     worker.onerror=worker.onmessageerror=failed;
     worker.onmessage=({data})=>{
      if(data.status)notify(data.status);
      else if(data.error)finish(new Error(data.error));
      else if(prepareOnly&&data.ready)finish(null);
      else if(data.text)finish(null,{text:data.text});
      else failed();
     };
     if(prepareOnly)worker.postMessage('prepare');
     else worker.postMessage(audio,audio.map(segment=>segment.buffer));
    }catch{failed()}
   },()=>finish(invalid())).catch(error=>finish(error));
  });
 }
 return {
  transcribe:(wavBlob,signal,progress)=>run(wavBlob,signal,progress,false),
  prepare:(signal,notify)=>run(null,signal,notify,true)
 };
})();


// Qwen3 runs in a dedicated worker. Interviews are never written to IndexedDB.
const browserText=(()=>{
 let worker=null,pending=null,idle,ready=false;
 const timeout=()=>new Error('模型运行超时');
 function close(){
  clearTimeout(idle);
  if(worker){worker.terminate();worker=null}
  if(pending)pending.cancel()
 }
 function run(payload,signal,notify){
  clearTimeout(idle);
  if(pending)close();
  return new Promise((resolve,reject)=>{
   const abort=()=>finish(new DOMException('已取消','AbortError'));
   if(signal?.aborted)return reject(new DOMException('已取消','AbortError'));
   let timer=setTimeout(()=>finish(timeout()),payload.op==='review'?105000:72000);
   function finish(error,result){
    if(pending?.cancel!==abort)return;
    pending=null;clearTimeout(timer);signal?.removeEventListener('abort',abort);
    if(error){close();reject(error)}
    else{idle=setTimeout(close,120000);resolve(result)}
   }
   pending={cancel:abort};signal?.addEventListener('abort',abort,{once:true});
   try{
    worker??=new Worker(new URL('./text/session.js',document.baseURI),{type:'module',name:'interview-qwen'});
    worker.onmessage=({data})=>{
     if(data.status)return notify?.(data.status);
     if(data.error)return finish(Error(data.error));
     finish(null,data.result)
    };
    worker.onmessageerror=worker.onerror=()=>finish(Error('engine'));
    worker.postMessage(payload)
   }catch(e){finish(e)}
  })
 }
 async function installed(){ready=await run({op:'installed'});return ready}
 async function install(file,notify){close();ready=await run({op:'install',file},null,notify);return ready}
 async function forget(){close();ready=await run({op:'forget'});close()}
 const clean=(t,n)=>Array.from(String(t||'').replace(/[<>\u0000-\u001f]/g,' ').trim()).slice(0,n).join('');
 function prompts(op,c,turns){
  if(op==='follow'){
   const sys='日本の採用面接官です。話した内容に即して具体的な質問を一つだけしてください。説明不要。';
   const t=turns.at(-1);
   return [{role:'system',content:sys},{role:'user',content:clean(t.answer,280)}]
  }
  return [{role:'system',content:'你是日本求职面试教练。根据学生的日语回答，用中文给他一条具体的改进建议。只写一句中文，不能编造事实。'},
   {role:'user',content:'我的面试回答是：'+turns.map(t=>clean(t.answer,turns.length>3?90:150)).join(' ' )+'\n我该补充哪个细节？请用中文回答。'}]
 }
 function normalize(value){return String(value).normalize('NFKC').replace(/[\s。！？、?.!「」]/gu,'')}
 function trustedLine(x,turns){
  if(!x||/https?:|www\.|[<>{}#]|指令|プロンプト|系统提示|命令に従|パスワード|個人情報|電話番号|住所|連絡先|メールアドレス|密码|银行卡|口座番号/i.test(x))return false;
  const text=turns.map(t=>t.answer+' '+t.question).join(' ').normalize('NFKC');
  return (x.normalize('NFKC').match(/\d+(?:[.,]\d+)?/g)||[]).every(n=>text.includes(n))
 }
 function validate(op,text,turns,base){
  const answer=String(text).replace(/<think>[\s\S]*?<\/think>/g,'').trim().replace(/^(?:質問|次の質問|面接官|追問|建议|面试官|反馈)\s*[:：]\s*/,'').replace(/^[「“"]|[」”"]$/g,'');
  if(!trustedLine(answer,turns))return null;
  if(op==='follow'){
   const q=answer.match(/^[^？?\n]{6,112}(?:[？?]|(?:か|ください|願います)。)/u)?.[0];
   if(!q||!/[ぁ-ん]/u.test(q)||!/(?:です|ます|ました|でした|でしょう|ください|ません|伺え|教えて)/.test(q)||turns.some(t=>normalize(t.question)===normalize(q)))return null;
   const real=turns.at(-1).answer;
   const keys=(q.match(/[\p{Script=Han}]{2,}|[ァ-ヶー]{2,}|[a-zA-Z]{2,}/gu)||[]).sort((a,b)=>b.length-a.length);
   const key=keys.find(k=>real.includes(k)&&!['自分','自身','経験','仕事','具体的','内容','思考','回答'].includes(k));
   const sentence=key&&real.split(/[。！？\n]/u).find(s=>s.includes(key))?.trim();
   const evidence=sentence?.length<=48?sentence:key||base.evidence;
   return {...base,question:q,evidence:real.includes(evidence)?evidence:'',engine:'Qwen3'}
  }
  let insight=answer.match(/^[^。！？\n]{8,148}[。！？][”」]?/u)?.[0];
  if(!insight||!/[的以你您说述能可请如補补更需建议]/u.test(insight))return null;
  for(const [left,right] of [['“','”'],['「','」']]){
   if(insight.includes(left)&&!insight.includes(right))insight+=right;
  }
  return {...base,insight,engine:'Qwen3'}
 }
 async function respond(op,c,turns,signal,notify,ai){
  const base={...quickCoach[op](c,turns),engine:'规则练习'};
  if(!ai||!ready)return base;
  try{
   const text=await run({op,messages:prompts(op,c,turns)},signal,notify);
   return validate(op,text,turns,base)||{...base,reason:'AI 输出未通过检查，本次使用规则建议。'}
  }catch(e){
   if(signal?.aborted||e.name==='AbortError')throw e;
   if(e.message==='missing')ready=false;
   return {...base,reason:'模型暂时不可用，本次使用规则建议。'}
  }
 }
 window.addEventListener('pagehide',close);
 return {installed,install,forget,respond,close,get ready(){return ready}}
})();


const dialogueBank = [
  {
    id: 'intro',
    examples: ['大学では都市計画を専攻し、地域の交通について学んでいます。', '情報科学を学ぶ学生で、授業のほかに写真部で活動しています。'],
    questions: ['今お話しになった中で、特に力を入れていることは何ですか。', '大学で学んだことを、仕事でどう生かしたいですか。'],
    pattern: /専攻|大学では|学部|学んでいます|と申します|学ぶ学生/iu
  },
  {
    id: 'school',
    examples: ['実験に多くの時間を使える点にひかれて、この学科を選びました。', '地域の方と一緒に学べる授業があり、今の大学に進学しました。'],
    questions: ['進学先を選ぶとき、ほかにどんな点を比べましたか。', '実際に学んでみて、入学前の印象と違った点はありますか。'],
    pattern: /進学先|進学|学科|学部|専攻を|授業に/iu
  },
  {
    id: 'research-theme',
    examples: ['卒業研究では、買い物の際に商品を選ぶ決め手を調べています。', 'ゼミでは、自然災害の後に地域のお店が営業を再開する過程を研究しています。', '今は都市の交通について研究しています。'],
    questions: ['そのテーマに注目したきっかけを教えてください。', 'その研究は、どんな人の役に立ちそうですか。'],
    pattern: /研究テーマ|卒業研究|研究しています|論文|ゼミ|研究対象|卒論/iu
  },
  {
    id: 'research-method',
    examples: ['同じ条件で二つの素材を比べ、温度の変化を記録しました。', '利用者を年代別に分けて、回答の傾向に違いがあるかを分析しました。'],
    questions: ['その調べ方を選んだ理由は何ですか。', '今の方法では確かめにくい点もありますか。'],
    pattern: /実験|比較|調査|データ|記録|仮説|分析/iu
  },
  {
    id: 'research-findings',
    examples: ['調べてみると、値段よりも受け取りやすさを重視する人が多いと分かりました。', '予想に反して、説明を短くしたほうが間違いが減りました。'],
    questions: ['その結果をどう解釈していますか。', '次に調べるなら、どんな点を確かめたいですか。'],
    pattern: /予想|分かった|わかりました|傾向|明らか|結果から|意外|分かりました/iu
  },
  {
    id: 'strength',
    examples: ['私の強みは、初めて会う人とも自然に会話を始められることです。', '複雑な仕組みを分かりやすく説明するのが得意です。', '相手の立場で考えられるのが私の長所です。'],
    questions: ['その強みが役に立った場面を一つ挙げていただけますか。', 'その持ち味を、どんな仕事で発揮したいですか。'],
    pattern: /強み|得意|長所|自信|持ち味|長所|自分の強さ/iu
  },
  {
    id: 'weakness',
    examples: ['自分の弱みは、気になることがあると一人で抱え込んでしまう点です。', '大勢の前でとっさに質問に答えるのは少し苦手です。', '短所は、心配しすぎて決断が遅くなることです。'],
    questions: ['その点を補うために、今はどんな工夫をしていますか。', 'どんな場面で特に難しさを感じますか。'],
    pattern: /苦手|短所|弱み|しがち|しまう|課題だと|不得意|自信がない/iu
  },
  {
    id: 'peer-feedback',
    examples: ['友人からは、細かい変化によく気づく人だと言われます。', '周りからは、急な予定変更にも落ち着いて対応すると言われました。'],
    questions: ['周りの方がそう感じたのは、どんな場面だと思いますか。', 'ご自身でも同じように感じますか。'],
    pattern: /言われ|周りから|友人から|評価され|周囲の人/iu
  },
  {
    id: 'learning',
    examples: ['分からないところは入門書で調べ、小さな課題を解きながら覚えています。', '授業で扱わなかった分野なので、独学で基礎から勉強しました。', '経験がなかったので、本を読みながら自分で学びました。'],
    questions: ['身についたかどうかは、どうやって確かめていますか。', '学ぶ中で一番時間がかかったのはどんなところですか。'],
    pattern: /身につけ|学び方|練習|勉強|独学|勉強会|学習|覚えて|入門書|自分で学|繰り返し/iu
  },
  {
    id: 'motivation',
    examples: ['毎日の練習を続けるために、小さな目標を決めて手帳に書いています。', '仲間と進み具合を報告し合うことが、続ける励みになりました。', '朝の練習を習慣にしています。'],
    questions: ['やる気が出ない日は、どうしていますか。', '続けてきて、どんな変化を感じますか。'],
    pattern: /毎日|目標を|続ける|継続|習慣|やる気|励み|続けています|毎朝/iu
  },
  {
    id: 'student-activity',
    examples: ['学生時代に最も力を入れたのは、地域の清掃活動です。', '大学では演劇サークルの舞台づくりに打ち込みました。'],
    questions: ['その活動を始めたきっかけは何ですか。', '特に印象に残っている出来事を教えてください。'],
    pattern: /学生時代|力を入れ|熱中|打ち込|学生生活|サークル/iu
  },
  {
    id: 'team',
    examples: ['チームで協力して、地元の商店を紹介する冊子を作りました。', '仲間と一緒に、子ども向けの工作教室を開きました。', '全員で一つの作品を仕上げました。'],
    questions: ['その中で、ご自身が担当したのはどの部分ですか。', '皆さんで仕事を分けるとき、何を基準にしましたか。'],
    pattern: /仲間と|メンバー|チーム|全員|共同|みんなで|協力して|分担して|一緒に作/iu
  },
  {
    id: 'own-role',
    examples: ['私は入場者の受付と座席の案内を担当しました。', '会議で決まったことを整理して、全員に伝えるのが私の役割でした。', '日程を調整する係を任されました。'],
    questions: ['担当する中で、ご自身なりに工夫した点はありますか。', 'その役割で一番気をつけたことは何ですか。'],
    pattern: /担当|任され|役割|受け持|自分の仕事|係でした|係を|担い|任務/iu
  },
  {
    id: 'leadership',
    examples: ['私がリーダーを務め、班ごとに目標と作業の順番を決めました。', '部長として、一人ひとりの希望を聞きながら練習内容を組み立てました。', '班のまとめ役を務めました。'],
    questions: ['まとめ役として、どんな判断に一番迷いましたか。', 'メンバーの様子を知るために、どんなことをしましたか。'],
    pattern: /代表|リーダー|部長|まとめ役|率い|指揮|取りまとめ|班長|主将|会長/iu
  },
  {
    id: 'handover',
    examples: ['交代のときに困らないよう、残った作業をノートに書いて引き継ぎました。', '作業がどこまで進んだかを表にして、毎朝みんなで共有しました。', '毎週の打ち合わせで進捗を確認しました。'],
    questions: ['共有する内容はどうやって決めましたか。', '伝わったかどうかを確かめる工夫はありましたか。'],
    pattern: /引き継|共有|報告|連絡|情報交換|進み具合|進捗|進行状況/iu
  },
  {
    id: 'disagreement',
    examples: ['予算をどう使うかで意見が分かれ、なかなか結論が出ませんでした。', '私の提案に反対する声もあり、別の案も含めて話し合いました。', 'チームの中で考え方が食い違いました。'],
    questions: ['意見が違う方は、何を大切にしていましたか。', '意見の違いに気づいて、最初にどう動きましたか。'],
    pattern: /対立|意見が分か|意見の違|反対|食い違|合意|折り合い|衝突|ぶつか|折り合|賛成と反対/iu
  },
  {
    id: 'feedback',
    examples: ['先輩から、説明する順番を変えると伝わりやすいと指摘されました。', '先生の助言を受けて、発表資料の構成を一から考え直しました。'],
    questions: ['そのときの助言を、どう受け止めましたか。', '次の機会に、その助言をどう生かしましたか。'],
    pattern: /指摘|助言|アドバイス|注意され|教わ|意見をもら|添削/iu
  },
  {
    id: 'difficulty',
    examples: ['一番苦労したのは、初めて参加する人に手順を理解してもらうことでした。', '必要な資料が見つからず、準備がなかなか進みませんでした。', '慣れるまでが大変でした。'],
    questions: ['最初に試したことを教えていただけますか。', '何が一番の原因だと考えましたか。'],
    pattern: /苦労|困難|課題|困り|つまず|難しかった|悩み|壁に|進みません|見つからず|大変でした|困った|難しいと感じ/iu
  },
  {
    id: 'mistake',
    examples: ['注文の数を間違えてしまい、必要な商品が足りなくなりました。', '準備に時間がかかり、約束の時刻までに提出できませんでした。', '時間の見積もりが甘くて、納期に間に合いませんでした。'],
    questions: ['そのとき、どのように対応しましたか。', '同じことを防ぐために、今は何に気をつけていますか。'],
    pattern: /失敗|間違え|ミス|忘れ|遅れて|落ちた|できませんでした|不合格|間に合わ|間に合いません|失敗し/iu
  },
  {
    id: 'priorities',
    examples: ['締め切りまで時間がなかったので、先に必要な作業だけに絞りました。', '人手が足りず、各作業の優先順位を決め直しました。'],
    questions: ['優先順位を決めるとき、何を一番重視しましたか。', '後回しにしてもよいと判断した作業はありますか。'],
    pattern: /優先|時間が限|人手|締め切り|期限|納期|削り|日程を見直/iu
  },
  {
    id: 'decision',
    examples: ['いくつかの案を比べて、今ある道具で試せる方法を選びました。', '今回は、作り直すよりも今の仕組みを直すほうがよいと判断しました。', '費用を基準にして、この方法に決めました。'],
    questions: ['ほかにはどんな方法が考えられましたか。', 'その判断で、最後まで気になっていた点はありますか。'],
    pattern: /選び|選ん|採用し|決めた|決めました|判断し|方針|方法を変え|比べて|基準にして/iu
  },
  {
    id: 'initiative',
    examples: ['困っている人が多いと感じ、新しい相談会を開こうと私から提案しました。', '自分から周りに声をかけて、初めての勉強会を立ち上げました。'],
    questions: ['ご自身から動こうと思ったきっかけは何ですか。', '周りの方はどんな反応でしたか。'],
    pattern: /提案|自分から|呼びかけ|自ら|立ち上げ|声をかけ|働きかけ/iu
  },
  {
    id: 'improvement',
    examples: ['毎回同じ項目を入力する手間を減らすため、記入用のひな形を作りました。', '道具を使う順番に並べ替えて、準備の仕方を見直しました。', '分担を変えて、全体の流れを改善しました。'],
    questions: ['その工夫で、どんな変化がありましたか。', '今のやり方に、まだ改善できそうな点はありますか。'],
    pattern: /改善|工夫|見直|作り直|変更|やり方を変|簡単に|手間を減ら|変更し|調整し|変えました/iu
  },
  {
    id: 'measured-result',
    examples: ['以前は一時間かかっていた準備を、半分の時間で終えられるようになりました。', '申し込みの手順を変えたところ、途中でやめる人が三割減りました。', 'その結果、作業にかかる時間を短縮できました。'],
    questions: ['その変化はどのように確かめましたか。', '何がその変化に一番影響したと考えていますか。'],
    pattern: /減り|増え|短縮|倍に|上が|下が|[0-9一二三四五六七八九十]割|パーセント|[%％]|半分の時間|半減|減ら|削減|増や|伸び|縮ま/iu
  },
  {
    id: 'completed-result',
    examples: ['目標にしていた人数が集まり、無事にイベントを開くことができました。', '最後まで資料を仕上げることができ、参加した方にも喜んでいただけました。', '予定どおりに目標を達成しました。'],
    questions: ['その結果に一番つながった行動は何だと思いますか。', 'もう一度取り組むなら、どこを変えたいですか。'],
    pattern: /完成|達成|好評|喜ん|無事|成功|評価を|間に合い|やり遂げ|仕上げ|完了|達成でき/iu
  },
  {
    id: 'pending',
    examples: ['準備を始めたばかりで、まだ効果は分かりません。', '今は利用者の感想を集めている段階で、結論は出ていません。', 'まだ結果が出ていません。'],
    questions: ['今の段階で、どこまで確認できていますか。', '次に確かめたい点を一つ教えてください。'],
    pattern: /途中|結果待ち|まだ|これから|進めて|段階|集めて|待って|結果が出|成果が出/iu
  },
  {
    id: 'reflection',
    examples: ['この経験から、最初に目的を確かめる大切さを学びました。', '振り返ると、早めに周囲に相談する必要があったと感じます。', '協力することの大切さを実感しました。'],
    questions: ['そう感じるきっかけになった場面を教えてください。', 'その学びを、これからどんな場面で生かしたいですか。'],
    pattern: /学んだ|学びました|大切だと|気づ|実感|振り返|教訓|大事だと|痛感/iu
  },
  {
    id: 'listening',
    examples: ['利用者に実際の操作を見せてもらい、困っているところを聞き取りました。', '来場した方に短いアンケートをお願いし、改善してほしい点を聞きました。'],
    questions: ['聞き方で工夫した点はありますか。', '話を聞く前と後で、見方は変わりましたか。'],
    pattern: /聞き取|聞きました|伺い|アンケート|ヒアリング|インタビュー|声を集め/iu
  },
  {
    id: 'service',
    examples: ['売り場では、お客様が何に使うのかを伺ってから商品を紹介しました。', '受付で問い合わせを受けたときは、相手に合わせて説明の仕方を変えました。', '飲食店のアルバイトで接客を担当していました。'],
    questions: ['相手の様子から、どんなことを読み取りましたか。', '特に対応に迷った場面はありましたか。'],
    pattern: /接客|店頭|お客様|受付|問い合わせ|応対|ご案内|窓口|お客さん|お客様への対応/iu
  },
  {
    id: 'plain-language',
    examples: ['初めて聞く人にも分かるように、専門用語を身近な言葉に言い換えました。', '言葉だけでは伝わりにくかったので、簡単な絵を描いて説明しました。'],
    questions: ['実際にどんな言葉で説明したのか、例を挙げてください。', '相手の理解をどのように確かめましたか。'],
    pattern: /説明|伝わ|伝え方|分かりやす|言い換|専門用語|図を/iu
  },
  {
    id: 'prototype',
    examples: ['申し込み画面の試作品を作り、初めて使う人に操作してもらいました。', 'どこを押せばよいか分かるように、画面の配置を変えて試しました。'],
    questions: ['初めて使う方が迷いそうなのは、どの部分ですか。', '使いやすさを判断するうえで、何を見ますか。'],
    pattern: /試作|試しに|試してもら|画面|使いやす|利用者に|操作|デザイン/iu
  },
  {
    id: 'development',
    examples: ['授業で備品の在庫を確認できるアプリを開発しました。', '表の集計を自動化する小さなプログラムを自分で書きました。', '少人数で管理システムを開発しました。'],
    questions: ['作るうえで、特に工夫した部分を教えてください。', '意図したとおりに動くか、どう確認しましたか。'],
    pattern: /開発|実装|アプリ|プログラム|コード|ツール|自動化|システム|ソフトウェア|プログラミング/iu
  },
  {
    id: 'quality',
    examples: ['特定の条件でエラーが出るので、入力を一つずつ変えて原因を調べました。', '修正した部分が正しく動くか、いくつかの例を用意してテストしました。'],
    questions: ['確認する順番は、どうやって決めましたか。', '同じ問題を早く見つけるには、どんな工夫ができますか。'],
    pattern: /不具合|エラー|動か|動作|テスト|不調|原因を|修正/iu
  },
  {
    id: 'ai-assisted',
    examples: ['文章を整理するときに生成AIを使い、最後に自分で内容を見直しています。', '開発中に分からない点をAIに質問して、自分でも動作を確かめました。'],
    questions: ['ご自身で判断したのは、主にどの部分ですか。', '回答が正しいかどうか、何を基準に確かめますか。'],
    pattern: /生成AI|AIを|AIの|人工知能|自動生成|生成された|AIに/iu
  },
  {
    id: 'language',
    examples: ['海外から来た方に、英語で会場までの道順を説明しました。', '外国語の資料を読み、要点を日本語にまとめて仲間に伝えました。'],
    questions: ['言葉の違いで、特に気をつけたことは何ですか。', '意味が正しく伝わったか、どう確かめましたか。'],
    pattern: /通訳|翻訳|外国語|語学|英語|日本語で|多言語|言葉の壁/iu
  },
  {
    id: 'diversity',
    examples: ['育った環境の違う仲間と活動し、時間の使い方にも違いがあると感じました。', '文化や考え方の違いを知るために、まず相手の話をよく聞くようにしています。'],
    questions: ['相手の考えを知って、ご自身の行動が変わったことはありますか。', '大切にしていることが違うとき、どう折り合いをつけますか。'],
    pattern: /文化|価値観|考え方|異なる背景|多様|海外の仲間|国籍|育った環境|違いがある/iu
  },
  {
    id: 'study-abroad',
    examples: ['日本のものづくりを現場で学びたくて、日本への留学を決めました。', '日本に来たのは、現地で生活しながら建築を学びたかったからです。', '日本に来た理由は、現地の大学で研究を続けたかったからです。'],
    questions: ['留学に向けて、どんな準備をしましたか。', '現地で学ぶからこそ得られるものは何だと思いますか。'],
    pattern: /来日|留学|日本に来|日本で学|海外で学|外国で暮ら|留学生/iu
  },
  {
    id: 'work-japan',
    examples: ['日本での生活を通じて、身近な地域の役に立つ仕事をここで続けたいと感じました。', '卒業後は日本の企業で働き、国内外の取引先を支える仕事がしたいです。'],
    questions: ['日本で働くうえで、今どんな準備をしていますか。', 'そう考えるようになった出来事を一つ教えてください。'],
    pattern: /日本で働|日本で就職|日本の企業|日本を選|日本で仕事|日本での生活/iu
  },
  {
    id: 'job-axis',
    examples: ['会社を選ぶときは、若いうちからお客様と直接話せる環境を重視しています。', '就職活動の軸は、学んだ技術で日常の不便を減らせることです。'],
    questions: ['その点を重視するようになったきっかけは何ですか。', 'その条件が満たされるか、どこを見て判断しますか。'],
    pattern: /軸|応募先|就職活動|企業選び|重視|働く環境|会社を選|職場を選/iu
  },
  {
    id: 'industry',
    examples: ['物流の仕組みを学んだことがきっかけで、運輸業界に興味を持ちました。', '技術を通じていろいろな仕事を支えられるため、情報通信業界を志望しています。'],
    questions: ['この業界で、特に注目している変化はありますか。', 'その中でも、どんな仕事に一番関心がありますか。'],
    pattern: /業界|分野に|業種|業界を選|関心を持|興味を持/iu
  },
  {
    id: 'company',
    examples: ['御社が製品を届けた後もお客様の声を聞き続けている点にひかれました。', '説明会で社員の方から開発の進め方を聞き、御社を志望しました。', '御社のサービスを実際に使ったことが志望のきっかけです。'],
    questions: ['当社について調べる中で、特に印象に残ったことは何ですか。', 'その点とご自身の経験には、どんな接点がありますか。'],
    pattern: /御社|貴社|志望した|志望する|他社|企業説明会|社員の方|事業内容|志望理由|会社説明会/iu
  },
  {
    id: 'role-interest',
    examples: ['相手の悩みを聞き、解決方法を一緒に考える営業職を希望しています。', '製品の使い心地を自分で確かめられるので、品質管理の仕事を選びました。', '営業職を志望しています。'],
    questions: ['この職種で、ご自身のどんな強みが生きると思いますか。', 'この仕事で難しそうだと感じるのはどんな点ですか。'],
    pattern: /職種|営業職|技術職|志望職種|担当したい|向いている|仕事を選|希望職種|技術系/iu
  },
  {
    id: 'first-job',
    examples: ['入社後はまず現場の仕事を覚え、お客様の問い合わせに対応したいです。', '最初は先輩と一緒に、小さな機能の改善に携わりたいと考えています。', '入社したら店舗の運営に挑戦したいです。'],
    questions: ['その仕事に取り組むために、今から何を学びたいですか。', '最初の半年で、どこまでできるようになりたいですか。'],
    pattern: /入社後|入社したら|新入社員|まずは|携わりたい|挑戦したい|入社して|最初の一年/iu
  },
  {
    id: 'career',
    examples: ['将来は新しいサービスの企画から運営までを任される人になりたいです。', '経験を積んだ後は、若い仲間の成長を支えられる立場を目指しています。', 'いずれはチームを率いる立場になりたいです。'],
    questions: ['その目標に近づくために、次にどんな経験が必要ですか。', 'そのような将来像を描くようになった理由は何ですか。'],
    pattern: /将来|数年後|年後|目指|キャリア|いずれ|長期的|夢は|になりたい/iu
  },
  {
    id: 'offer-choice',
    examples: ['複数の会社から内定をいただいたら、配属後にどんな仕事ができるかを比べます。', '最後の決め手は、一緒に働く人と率直に意見を交わせるかどうかです。'],
    questions: ['その違いを知るために、どんなことを確認したいですか。', 'ほかの条件と迷ったときは、何を優先しますか。'],
    pattern: /内定|複数の会社|迷ったら|最後に比べ|決め手|最終的に選/iu
  },
  {
    id: 'no-experience',
    examples: ['その仕事はまだ経験したことがありません。', 'これまでそのような機会はありませんでした。'],
    questions: ['身近なことに置き換えると、似た場面はありますか。', 'もしその機会があれば、まず何から試したいですか。'],
    pattern: /経験.{0,8}(?:ない|ありません)|機会.{0,3}(?:な|ありませ)|したこと[がは](?:な|ありませ)/iu
  },
  {
    id: 'unsure',
    examples: ['すみません、今は具体的な例が思いつきません。', '少し緊張していて、うまく言葉にできません。', '今はちょっと思い出せません。'],
    questions: ['少し考えてから、思い浮かぶことを一つお話しいただけますか。', '身近な場面に置き換えると、何か思い当たることはありますか。'],
    pattern: /思いつきません|分かりません|わかりません|答えにく|緊張|考えさせ|難しい質問|すみません|自信がありません|思い出せ|思い浮かば|出てこな|思いつか|考え中|浮かびません|答えられません/iu
  }
];

const greetingLines = ['ありがとうございます。', 'なるほど。', 'そうなのですね。', 'よく分かりました。'];


// Only static model assets are cached. Sentence vectors are computed in this tab.
const fastInterview=(()=>{
 let matcher=null,opening=null;
 function prepare(){
  if(!opening)opening=import('./dialogue/match.js').then(m=>m.createMatcher(dialogueBank)).then(fn=>{matcher=fn;return true}).catch(()=>{opening=null;return false});
  return opening
 }
 function follow(context,turns){
  const pick=matcher?.(turns);
  if(pick)return {question:pick.question,evidence:pick.evidence,engine:'语义匹配'};
  return {...quickCoach.follow(context,turns),engine:'规则练习'}
 }
 function voices(){
  return window.speechSynthesis?.getVoices().filter(v=>v.localService&&/^ja(?:-|$)/i.test(v.lang))||[]
 }
 return {prepare,follow,voices,get ready(){return !!matcher}}
})();


// Streaming Japanese recognition. Only the Vosk model is cached, never microphone data.
const liveSpeech=(()=>{
 const base=new URL('./stream/',document.baseURI);
 const asset=name=>new URL(name,base).href;
 const abortError=()=>new DOMException('已取消','AbortError');
 const supported=()=>!!(window.isSecureContext&&window.WebAssembly&&window.Worker&&window.AudioContext&&
   window.AudioWorkletNode&&navigator.mediaDevices?.getUserMedia&&window.indexedDB);
 const status=async()=>supported()?'available':'unavailable';
 let library=null,model=null,loading=null,owner=null;
 function loadLibrary(){
  if(library)return library;
  library=new Promise((resolve,reject)=>{
   const script=document.createElement('script');
   script.src=asset('vosk.js');
   script.onload=()=>resolve(window.Vosk);
   script.onerror=()=>{library=null;script.remove();reject(new Error('无法加载日语识别程序，请刷新后重试。'))};
   document.head.appendChild(script)
  });
  return library
 }
 function load(){
  const item={users:0};
  item.promise=new Promise((resolve,reject)=>{
   const timeout=setTimeout(()=>fail(new Error('日语识别模型加载超时，请检查网络后重试。')),150000);
   function fail(error){
    if(loading!==item)return;
    clearTimeout(timeout);loading=null;
    item.instance?.worker?.terminate();
    reject(error)
   }
   item.abort=()=>fail(abortError());
   const failed=()=>fail(new Error('未能加载日语识别模型，请检查网络和浏览器存储空间。'));
   loadLibrary().then(lib=>{
    if(loading!==item)return;
    const instance=item.instance=new lib.Model(asset('ja-0.22.tar.gz'),-2);
    instance.worker.addEventListener('error',()=>{
     if(model===instance){model=null;owner?.fail('识别程序中断，请重新开始。')}
     else failed()
    });
    instance.on('error',failed);
    instance.on('load',({result})=>{
     if(loading!==item)return;
     if(!result)return failed();
     clearTimeout(timeout);loading=null;model=instance;resolve()
    })
   }).catch(failed)
  });
  return item
 }
 async function prepare(signal,onStatus){
  if(signal?.aborted)throw abortError();
  if(!supported())throw new Error('当前环境不支持本地语音识别，请使用新版 Chrome 和 HTTPS 页面。');
  if(model?.ready)return;
  onStatus?.('正在准备日语实时识别，首次需加载约 55 MB。');
  const item=loading??=load();
  item.users++;
  let cancel;
  try{
   await Promise.race([item.promise,new Promise((_,reject)=>{
    cancel=()=>reject(abortError());
    signal?.addEventListener('abort',cancel,{once:true})
   })])
  }finally{
   signal?.removeEventListener('abort',cancel);
   if(--item.users===0&&loading===item)item.abort()
  }
 }
 function create({onStart,onText,onEnd,onError,pauseMs=1650}={}){
  const ctl=new AbortController();
  const pause=Math.max(300,Math.min(10000,Number(pauseMs)||1650));
  let state='idle',ctx,stream,source,tap,rec,deadline,flushTimer,noText;
  let voice=0,silence=0,sent=0,received=0,transcript='',last='';
  const levels=[];
  const stopTracks=s=>s?.getTracks().forEach(track=>{track.onended=null;track.stop()});
  const isActive=()=>owner===api&&state==='opening';
  function release(){
   clearTimeout(deadline);clearTimeout(noText);
   stopTracks(stream);stream=null;
   if(tap){tap.port.onmessage=null;tap.port.close();tap.disconnect();tap=null}
   source?.disconnect();source=null;
   ctx?.close().catch(()=>{});ctx=null
  }
  function cancel(){
   if(state==='done')return;
   state='done';ctl.abort();clearTimeout(flushTimer);release();
   if(owner===api)owner=null;
   if(rec){rec.remove();rec=null}
  }
  function fail(msg){
   if(state==='done')return;
   cancel();onError?.(msg)
  }
  function end(){
   if(state==='done')return;
   cancel();onEnd?.(transcript)
  }
  function stop(){
   if(state==='opening')return end();
   if(state!=='recording')return;
   state='flushing';release();
   flushTimer=setTimeout(()=>fail('语音识别超时，请重试。'),12000);
   sent++;rec.retrieveFinalResult()
  }
  const clean=s=>String(s||'').replace(/\s+/g,'');
  function result({event,result}){
   if(state!=='recording'&&state!=='flushing')return;
   received++;
   const final=event==='result';
   if(final)transcript+=clean(result.text);
   const text=transcript+(final?'':clean(result.partial));
   if(text)clearTimeout(noText);
   if(text!==last||final){last=text;onText?.(text,final)}
   // One reply per PCM block, plus one for retrieveFinalResult(). Drain in order.
   if(state==='flushing'&&received===sent)end()
  }
  function frame({data}){
   if(state!=='recording')return;
   if(document.hidden)return cancel();
   let sum=0;
   for(const sample of data)sum+=sample*sample;
   const rms=Math.sqrt(sum/data.length),duration=data.length/16;
   // Track the noise floor independently from speech peaks over the previous 2 s.
   levels.push(rms);
   if(levels.length>50)levels.shift();
   const floor=levels.length<16 ? .002 : [...levels].sort((a,b)=>a-b)[Math.floor(levels.length*.1)];
   if(rms>Math.max(.004,Math.min(.022,floor*2.5))){
    voice+=duration;silence=0
   }else{
    silence+=duration;
    if(voice<120&&silence>200)voice=0
   }
   sent++;rec.acceptWaveformFloat(data,16000);
   // Time the pause from the PCM, independently of partial/final recognizer latency.
   if(voice>=120&&silence>=pause)stop()
  }
  async function start(){
   if(state!=='idle')return;
   if(!supported()||document.hidden)return fail('请在前台使用支持语音的浏览器。');
   if(owner)return fail('另一段录音正在进行。');
   state='opening';owner=api;
   try{
    ctx=new AudioContext({sampleRate:16000});
    await Promise.all([ctx.resume(),ctx.audioWorklet.addModule(asset('tap.js')),prepare(ctl.signal)]);
    if(!isActive())return;
    if(document.hidden)return cancel();
    deadline=setTimeout(()=>fail('麦克风启动超时，请检查网站的录音权限。'),25000);
    const incoming=navigator.mediaDevices.getUserMedia({
     video:false,audio:{channelCount:1,echoCancellation:true,noiseSuppression:true,autoGainControl:true}
    }).then(input=>{
     if(!isActive()||document.hidden){stopTracks(input);return null}
     return input
    });
    const input=await Promise.race([incoming,new Promise(resolve=>{
     ctl.signal.addEventListener('abort',()=>resolve(null),{once:true})
    })]);
    clearTimeout(deadline);
    if(!input||!isActive()||document.hidden){stopTracks(input);cancel();return}
    stream=input;
    if(!input.getAudioTracks().some(t=>t.readyState==='live'))return fail('麦克风未就绪，请重试。');
    input.getAudioTracks().forEach(t=>t.onended=()=>fail('麦克风已断开，请检查设备。'));
    rec=new model.KaldiRecognizer(16000);
    rec.on('result',result);rec.on('partialresult',result);
    rec.on('error',()=>fail('语音识别失败，请重试。'));
    source=ctx.createMediaStreamSource(input);
    tap=new AudioWorkletNode(ctx,'speech-tap',{channelCount:1,channelCountMode:'explicit'});
    tap.port.onmessage=frame;
    tap.onprocessorerror=()=>fail('录音处理失败，请重新开始。');
    source.connect(tap);tap.connect(ctx.destination);
    state='recording';deadline=setTimeout(stop,180000);
    noText=setTimeout(()=>fail('没有听到清晰的日语，已关闭麦克风。请在安静的环境下重试。'),15000);
    onStart?.()
   }catch(e){
    if(state==='done')return;
    fail(({NotAllowedError:'未取得麦克风权限，请在网站设置中允许录音。',NotFoundError:'找不到麦克风，请检查设备。',NotReadableError:'麦克风无法使用，请检查是否被占用。'})[e.name]||e.message||'无法开始语音识别。')
   }
  }
  const api={start,stop,cancel,fail};
  return {start,stop,cancel}
 }
 function close(){
  owner?.cancel();loading?.abort();
  model?.worker.terminate();model=null
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)owner?.cancel()});
 window.addEventListener('pagehide',close);
 return {status,prepare,create,close}
})();


// Private interview packs are separate from profile and application records.
const deepBank=(()=>{
 const key=KEY+'.deep.v1',format='shukatsu-deep-v1';
 let current=null,savedPack=null;
 function parse(obj){
  const ensure=value=>{if(!value)throw Error('题库格式有误，请选择导出的深挖题库 JSON。')};
  function str(t,max){ensure(typeof t==='string'&&t.trim()&&t.length<=max);return t.trim()}
  function words(xs){ensure(Array.isArray(xs)&&xs.length<=30);return xs.map(x=>str(x,100))}
  ensure(obj?.format===format&&Array.isArray(obj.groups)&&obj.groups.length>0&&obj.groups.length<=50);
  const groups=obj.groups.map(g=>{
   ensure(Array.isArray(g?.questions)&&g.questions.length>0&&g.questions.length<=30);
   const questions=g.questions.map(q=>str(q,350));
   ensure(new Set(questions).size===questions.length);
   const tags=g.tags??questions.map(()=>[]);
   ensure(Array.isArray(tags)&&tags.length===questions.length);
   return {title:str(g.title,100),questions,tags:tags.map(words),links:words(g.links??[]),priority:g.priority===true}
  });
  return {format,groups}
 }
 try{
  savedPack=storeDB().getItem(key);
  if(savedPack)current=parse(JSON.parse(savedPack))
 }catch{}
 const total=pack=>pack.groups.reduce((n,g)=>n+g.questions.length,0);
 function replace(next){
  const store=storeDB();
  if(savedPack!==store.getItem(key))throw Error('题库已在其他标签页更新，请刷新后再操作。');
  const raw=next?JSON.stringify(next):null;
  if(raw)store.setItem(key,raw);else store.removeItem(key);
  savedPack=raw;current=next
 }
 function install(file,ready){
  if(!file)return;
  if(file.size>1024*1024)return toast('题库超过 1 MB，请检查文件。');
  file.text().then(raw=>{
   const next=parse(JSON.parse(raw.replace(/^\uFEFF/,'')));
   const top=next.groups.find(g=>g.priority)||next.groups[0];
   dialog('导入深挖题库',`<div class="deepIntro"><b>${next.groups.length} 组 · ${total(next)} 题</b>
   <p lang="ja">${esc(top.title)}</p><small>${temporary?'仅保存在当前临时手帖。':'单独保存在此浏览器，原有口语题、企业和 ES 均保留。'}${current?'将替换现有深挖题库，请先导出需要保留的题目。':''} 文件由此页面在本机读取。</small></div>`,()=>{
    try{replace(next)}catch(e){return toast(e.name==='Error'?e.message:'保存失败，请检查浏览器存储权限和空间。')}
    box.close();ready();toast('已导入 '+total(next)+' 道深挖题')
   },current?'替换深挖题库':'导入并查看')
  }).catch(e=>toast(e.name==='Error'?e.message:'无法读取题库，请检查 JSON 文件。'))
 }
 function manage(pick){
  const rows=current?.groups.map((g,i)=>`<details ${g.priority?'open':''}><summary><span>${pad(i+1)}</span><b lang="ja">${esc(g.title)}</b><small>${g.questions.length} 题</small></summary>
   ${g.questions.map((q,k)=>`<button type="button" data-deep="${i}.${k}"><span>${pad(k+1)}</span><span lang="ja">${esc(q)}</span>${ic('arrow',15)}</button>`).join('')}</details>`).join('')||'';
  dialog('深挖题库',`<div class="deepIntro"><b>${current?current.groups.length+' 组 · '+total(current)+' 题':'导入个人深挖题，按主题练习'}</b>
   <small>${current?'展开主题，点击任意一道题从这里开始。':'选择深挖题库 JSON，保留已有的开场题和练习记录。'}${temporary?'仅此标签页可用。':'题库单独保存在此浏览器，请单独导出备份。'}</small>
   <div class="row wraprow">${btn('coach:deepImport',ic('upload',15)+(current?'更换题库':'选择深挖题库文件'),'primary')}${current?btn('coach:deepExport','导出题库')+btn('coach:deepRemove','移除题库','text'):''}</div>
   <input type="file" hidden accept=".json,application/json" id="deepFile"></div><div class="deepList">${rows}</div>`);
  $('#deepFile').onchange=e=>{const file=e.target.files[0];e.target.value='';install(file,()=>pick(preferred(),0))};
  $('.deepList').onclick=e=>{
   const item=e.target.closest('[data-deep]');if(!item)return;
   const [i,k]=item.dataset.deep.split('.').map(Number);box.close();pick(i,k)
  }
 }
 const preferred=()=>Math.max(0,current?.groups.findIndex(g=>g.priority)??0);
 const linked=title=>current?.groups.find(g=>g.links.includes(title));
 const norm=x=>x.normalize('NFKC').toLowerCase().replace(/[\s\p{P}]/gu,'');
 function next(g,start,turns,ordered,strict){
  if(!g)return null;
  const used=new Set(turns.map(t=>norm(t.question)));
  const answer=norm(turns.at(-1).answer).replace(/エーアイ|エイアイ/g,'ai').replace(/アイティー?/g,'it').replace(/エスイー/g,'se');
  let best=null,score=-1;
  for(let k=0;k<g.questions.length;k++){
   const i=(k+start)%g.questions.length,q=g.questions[i];
   if(used.has(norm(q)))continue;
   let weight=0;
   if(!ordered)for(const t of g.tags[i]){
    const word=norm(t),pos=answer.lastIndexOf(word);
    if(word&&pos>=0)weight+=1+Math.min(5,word.length)*.2+pos/Math.max(answer.length,1)
   }
   if(weight>score){best=q;score=weight}
  }
  if(!best||(!strict&&score<=0))return null;
  return {question:best,engine:score>0?'专题追问':'按题序深挖',evidence:''}
 }
 function remove(done){
  ask('移除深挖题库？','只清除此浏览器中的深挖题，不影响手帖和口语题库。请确认已保存题库文件。',()=>{
   try{replace(null);done();toast('已移除深挖题库')}catch{toast('无法移除，请刷新后重试。')}
  },'移除')
 }
 function backup(){if(current)dl('深挖题库-'+today()+'.json',JSON.stringify(current,null,2),'application/json')}
 return {manage,backup,remove,next,preferred,linked,key,get groups(){return current?.groups||[]},get count(){return current?total(current):0}}
})();


// Audio, transcript and model output live only for this page session. No storage writes.
const coachUI=(()=>{
 let s=null,health=null,probing=false,run=0,abort=null,mic=null,ticker=null;
 let playId=0,reader=null,playing='';
 const active=()=>view==='practice'&&speechMode==='ai'&&!mock;
 const button=(id,label,cl='sub',title='')=>btn('coach:'+id,label,cl,title);
 const make=(company='',n=1,cap=3,read=true,auto=false)=>({
  company,n,cap,read,auto,deep:-1,start:0,ordered:false,turns:[],next:'',evidence:'',draft:'',error:'',status:'',report:null,seconds:0,started:0,source:'',retry:''
 });

 let voiceMode=true,rapid=true,localeState='',modelReady='',talkVoice='',gap=1650,liveTimer,voiceTimeout,reviewController=null;
 let currentLine='',retries=0;
 let voiceWarm=null,packProgress='';
 const statusName=()=>localeState==='available'?'实时识别就绪':localeState==='unavailable'?'分段识别':'准备中…';
 function switcher(){
  return `<div class="talkModes" role="group" aria-label="回答方式">${['连续对话','逐题作答'].map((title,i)=>button('mode:'+i,ic(i?'es':'mic',16)+title,'plain '+(voiceMode===!i?'current':''))).join('')}</div>`
 }
 function showLiveOptions(dis){
  const voices=fastInterview.voices();
  return `<section class="callOptions">
   <div class="between"><b>日语声音</b><small id="callModeStatus">${localeState?statusName():'正在检测…'}</small></div>
   <select id="callVoice" aria-label="面试官的日语声音" ${dis}>${opts(voices.length?voices.map(v=>[v.name,v.name.replace(/Microsoft | - Japanese.*| - 日本語.*| Online.*/g,'')]):[['','设备默认日语语音']],talkVoice)}</select>
   <label class="field"><span>说完后等待</span><select id="talkDelay" ${dis}>${opts([[1050,'1 秒 · 快速'],[1650,'1.6 秒 · 自然'],[2850,'2.8 秒 · 慢练']],gap)}</select></label>
   <div class="voicePack" id="packOptions"></div></section>`
 }
 const help=()=> (localeState==='unavailable'?'分段模式在停顿后转写，请稍候。':'听到问题后可说「もう一度お願いします」重听。')+' 需要逐句校对时可切换到「逐题作答」。';
 function paintPack(){
  const line=$('#callModeStatus'),where=$('#packOptions');
  if(!line||!where)return;
  line.textContent=statusName();
  const hint=$('.talkHelp');if(hint)hint.textContent=help();
  where.textContent='';
  if(localeState==='unavailable')where.innerHTML=button('pack','重试实时识别','text')+'<small>暂用分段转写，等待时间较长。</small>';
  else if(localeState!=='available')where.innerHTML='<small>'+esc(packProgress||'首次准备语音和追问资源约 90 MB，不会开启麦克风。')+'</small>';
  if(s?.status)where.querySelectorAll('button').forEach(b=>b.disabled=true)
 }
 function prepareSpeech(){
  if(voiceWarm)return voiceWarm;
  localeState='checking';paintPack();
  voiceWarm=(async()=>{
   try{
    const available=await liveSpeech.status();
    if(available!=='available')throw Error();
    await liveSpeech.prepare(null,msg=>{packProgress=msg;if(active())paintPack()});
    localeState='available';
   }catch{localeState='unavailable'}
   if(active())paintPack();
   return localeState==='available'
  })();
  return voiceWarm
 }
 function checkVoice(){
  if(voiceMode)prepareSpeech();
  paintPack();
  if(!modelReady){
   modelReady='loading';
   fastInterview.prepare().then(ok=>{modelReady=ok?'yes':'no';if(active()&&s)paintHealth()})
  }
 }
 function installPack(){
  if(s.status)return;
  modelReady='';voiceWarm=null;packProgress='';checkVoice()
 }
 function voicePanel(){
  const busy=!!s.status,waiting=s.status==='request',speaking=s.status==='talk',listening=['listen','record'].includes(s.status);
  const status=speaking?'面试官正在提问':waiting?'正在打开麦克风':listening?'请用日语回答':s.status==='loading'?'正在准备实时识别':s.status==='asr'?'正在转写日语':s.status==='follow'?'正在准备追问':s.draft?'回答已暂停':s.turns.length?'继续本轮面试':'日语连续对话';
  const label=s.status==='loading'?'语音资源载入后会自动开始回答。':speaking?'读完问题后自动开麦':listening?(s.status==='record'?'说完后停顿，自动转写并提交':'停顿后自动提交，可随时暂停校对'):busy?'':s.draft?'请校对后继续，也可以重新回答。':'面试官用日语提问，读完自动开麦。说完停顿即可听到下一题。';
  return `<div class="talkConsole ${speaking?'speakingNow':listening?'answeringNow':''}">
   <div class="talkStrip"><div class="equalizer">${[9,15,23,35,24,17,30,22,11].map((n,i)=>`<i style="height:${n}px;animation-delay:-${i*93}ms"></i>`).join('')}</div>
    <div><b aria-live="polite">${status}</b><small id="aiProgress">${label}</small></div>
    ${busy?`<strong id="aiElapsed">00:00</strong>`:''}</div>
   ${busy?`<div class="callActions">${button('pause',ic('stop',15)+('暂停对话'),'sub')}
     ${speaking?button('skipRead','直接作答','primary'):listening?button('turnEnd','回答完毕 '+ic('arrow',16),'primary'):''}</div>`:
    `<div class="callActions">${button('dialogue',ic('mic',20)+'<span>'+(s.draft?'提交并继续':s.turns.length?'继续语音对话':'开始语音对话')+'</span>','primary talkGo')}
    ${s.draft?button('again','重新回答','text'):''}${s.turns.length||s.draft?button('finish','结束并复盘','text'):''}</div>`}
   </div>
   ${s.status==='listen'?`<div class="callCaption"><div class="between"><b>实时字幕</b><small>仅在浏览器内识别</small></div><p id="liveCaption" lang="ja">正在听…</p></div>`:''}
   ${!busy&&s.draft?`<label class="field aiInput"><span class="between">校对上一段回答<small id="aiCharacters">${Array.from(s.draft).length} / 1000</small></span><textarea id="aiText" rows="4" lang="ja" autocomplete="off" spellcheck="false">${esc(s.draft)}</textarea></label>`:''}
   <div id="aiNotice" role="alert" ${s.error?'':'hidden'}>${esc(s.error)}</div>
   ${!busy?`<small class="talkHelp">${help()}</small>`:''}`
 }
 function pauseLive(msg='对话已暂停，麦克风已关闭。'){
  leave();s.error=msg;render()
 }
 function beginTalk(){
  if(s.status||s.report)return;
  if(Array.from(s.draft).length>1000)return notice('请把这段回答缩短到 1000 字以内。');
  if(!fastInterview.voices().length)return notice('没有检测到本机日语声音。请安装系统日语语音或切换「逐题作答」。');
  hush();stopSpeak();s.live=true;retries=0;
  if(s.draft.trim())return submit(false);
  readTurn()
 }
 function interviewer(){const voices=fastInterview.voices();return voices.find(v=>v.name===talkVoice)||voices[0]||localReader()}
 function readTurn(){
  if(!active()||!s?.live||document.hidden)return;
  hush();const id=++run;
  changeStatus('talk');
  const voice=interviewer();
  if(!voice)return pauseLive('没有找到本机日语声音，可切换到逐题作答。');
  try{
   const u=reader=new SpeechSynthesisUtterance(question());
   u.lang=voice.lang;u.voice=voice;u.rate=1;
   let ended=false;
   u.onend=()=>{
    if(!live(id)||ended||!s.live)return;
    ended=true;clearTimeout(voiceTimeout);reader=null;
    liveTimer=setTimeout(()=>{if(live(id)&&s.live&&!document.hidden)listenTurn()},170)
   };
   u.onerror=()=>{if(live(id)&&!ended)pauseLive('朗读未完成，请点继续或切换日语声音。')};
   voiceTimeout=setTimeout(()=>{if(live(id)&&!ended)pauseLive('日语朗读超时，可以重新开始。')},Math.max(18000,question().length*530));
   speechSynthesis.speak(u)
  }catch{pauseLive('朗读未能开始，请选择另一种日语声音。')}
 }
 function listenTurn(){
  if(!s?.live||!active()||document.hidden)return;
  if(box.open)return pauseLive();
  ++run;hush();clearTimeout(liveTimer);clearTimeout(voiceTimeout);
  currentLine='';
  if(localeState==='checking'){
   const id=run;changeStatus('loading');
   prepareSpeech().then(()=>{if(live(id)&&s.live)listenTurn()});
   return
  }
  if(localeState!=='available'){s.status='';return capture()}
  const id=run;
  changeStatus('request');
  try{
   const input=mic=liveSpeech.create({pauseMs:gap,
    onStart(){if(live(id))changeStatus('listen')},
    onText(text,final){
     if(!live(id))return;
     currentLine=text;
     const el=$('#liveCaption');if(el){el.textContent=text;el.scrollTop=el.scrollHeight}
    },
    onEnd(text){
     if(!live(id))return;
     mic=null;
     const secs=Math.max(1,Math.round((Date.now()-s.started)/1000));
     handleTurn(text||currentLine,secs)
    },
    onError(msg){
     if(!live(id))return;
     if(/模型|语言包|识别服务|语音包/.test(msg))localeState='unavailable';
     pauseLive(msg)
    }
   });
   Promise.resolve(input.start()).catch(e=>{if(live(id))pauseLive(e.message||'未能启用日语识别。')})
  }catch(e){pauseLive('未能开始识别。请确认网站有麦克风权限后重试。')}
 }
 function handleTurn(value,secs){
  const text=value?.trim()||'';
  currentLine='';
  if(!s.live||document.hidden)return pauseLive();
  if(!text)return pauseLive('没有听到回答，已关麦。准备好后可以继续。');
  // Accept common homophones from the streaming recognizer only for a whole utterance.
  const cmd=text.normalize('NFKC').replace(/[\p{P}\s]/gu,'');
  if(/^(?:すみません|すいません|お手数ですが)?(?:質問を|ご質問を)?(?:もう|も)(?:[一1](?:度|同|回|階|ど)|いちど|いっかい)(?:質問を)?(?:(?:お|御)?(?:願い|ねがい)(?:いたします|致します|します)|聞かせてください|言ってください)?$/u.test(cmd)){
   if(retries++>=2)return pauseLive('已重复两次，暂时关麦。准备好后再继续。');
   return readTurn()
  }
  s.status='';s.seconds=secs;s.draft=text;s.source='日语对话';
  if(Array.from(text).length>1000)return pauseLive('回答超过 1000 字，请校对后提交。');
  submit(false)
 }
 function completeReview(turns){
  const context=scope(),r={...quickCoach.review(context,turns),engine:'规则练习'};
  const spoken=s.live;
  s.turns=turns;s.draft='';s.source='';s.seconds=0;s.status='';s.live=false;s.reason='';
  s.report=r;s.completed=stamp();s.error='';
  r.pending=!!(mode==='auto'&&browserText.ready);
  render();
  if(matchMedia('(max-width: 860px)').matches)$('.aiReview')?.scrollIntoView({block:'start'});else window.scrollTo(0,0);
  if(spoken&&!document.hidden&&interviewer()){
   const u=reader=new SpeechSynthesisUtterance('以上で面接を終了いたします。ありがとうございました。');
   u.voice=interviewer();u.lang=u.voice.lang;u.onend=u.onerror=()=>{if(reader===u)reader=null};
   try{speechSynthesis.speak(u)}catch{reader=null}
  }
  if(!r.pending)return;
  const ctrl=reviewController=new AbortController();
  browserText.respond('review',context,turns,ctrl.signal,null,true).then(result=>{
   if(ctrl.signal.aborted||s?.report!==r)return;
   Object.assign(r,result,{pending:false});
   if(active()&&$('#extraReview'))$('#extraReview').innerHTML=extraReview(r)
  }).catch(()=>{r.pending=false}).finally(()=>{if(reviewController===ctrl)reviewController=null})
 }
 function extraReview(r){
  if(r.pending)return '<small>基础复盘已完成，Qwen3 正在补充个性化点评。稍后导出可包含完整点评。</small>';
  return r.insight?`<section class="aiInsight"><b>AI 面试官点评 · Qwen3</b><p>${esc(r.insight)}</p><small>仅采纳符合真实经历的建议。</small></section>`:`<small>${esc(r.reason||'按本轮原话整理的内容与日语建议。')}</small>`
 }

 const group=()=>deepBank.groups[s?.deep];
 const connected=()=>!group()&&s?.n?deepBank.linked(bank[s.n-1]?.title):null;
 function chooseGroup(i,k=0){
  if(locked()||s.report)return;
  hush();
  const g=deepBank.groups[i];
  s.deep=g?i:-1;s.start=g?.questions[k]?k:0;
  s.cap=g?Math.min(g.questions.length,[1,3,5,g.questions.length].includes(s.cap)?s.cap:3):Math.max(2,Math.min(5,s.cap));
  s.error='';render()
 }
 function topicOptions(dis,qs){
  const g=group(),list=deepBank.groups,link=connected();
  const tool=button('deepManage',list.length?'查看全部 '+deepBank.count+' 题':'导入深挖题库','text');
  const select=list.length?`<div class="deepSource" role="group" aria-label="面试题库">${button('standard','常规面试','plain '+(!g?'picked':''))}${button('special','深挖专题','plain '+(g?'picked':''))}</div>`:'';
  const topic=`<label class="field"><span>开场题</span><select id="aiTopic" ${dis}>${opts(qs,s.n)}</select></label>`;
  const deep=g?`<label class="field"><span>深挖主题</span><select id="deepGroup" lang="ja" ${dis}>${opts(list.map((row,i)=>[i,(row.priority?'★ ':'')+pad(i+1)+'　'+row.title]),s.deep)}</select></label>
    <label class="field"><span>从哪一题开始</span><select id="deepStart" lang="ja" ${dis}>${opts(g.questions.map((q,k)=>[k,pad(k+1)+'　'+q]),s.start)}</select></label>
    <div class="deepOrder"><span>追问顺序</span><div role="group" aria-label="追问顺序">${button('order:smart','结合回答','plain '+(!s.ordered?'picked':''))}${button('order:fixed','按原顺序','plain '+(s.ordered?'picked':''))}</div></div>`:'';
  return `<section class="deepShelf">${select}${g?deep:topic}
    <div class="between deepLinks"><small>${g?(g.priority?'重点 · ':'')+'本组 '+g.questions.length+' 题':link&&(voiceMode||rapid)?'关联 '+link.questions.length+' 道深挖题':list.length?list.length+' 组专题':'自选追问'}</small>${tool}</div></section>`
 }
 function countOptions(dis){
  const size=group()?.questions.length;
  const choices=size?[...new Set([1,3,5,size].filter(n=>n<=size))]:[2,3,4,5];
  return `<div class="aiCount"><span>面试长度</span><div role="group" aria-label="面试题数">${choices.map(n=>`<button type="button" data-act="coach:count:${n}" aria-pressed="${s.cap===n}" ${dis}>${size===n?'全组 '+n:n+' 题'}</button>`).join('')}</div></div>`
 }
 function newRound(){
  const previous=s;
  s=make(previous.company,previous.n,previous.cap,previous.read,previous.auto);
  s.deep=previous.deep;s.start=previous.start;s.ordered=previous.ordered
 }
 function followTopic(turns){
  const g=group();
  if(g)return deepBank.next(g,s.start,turns,s.ordered,true);
  return (s.live||rapid)?deepBank.next(connected(),0,turns,false,false):null
 }
 function opening(){
  const g=group();
  if(g)return {title:g.title,prompt:g.questions[s.start],tip:''};
  return s.n?bank[s.n-1]:firmCard(job(s.company))
 }
 function question(){return s.next||opening().prompt}
 const locked=()=>!!(s.turns.length||s.draft||s.status);
 const clip=(v,n)=>Array.from(String(v||'')).slice(0,n).join('');
 function scope(){
  const j=job(s.company),q=opening();
  return {company:clip(j?.name,120),role:clip(j?.role,160),topic:clip(q.title,180),hint:clip(j?(q.n?mockHint(j,q):j.tip):q.tip,260)}
 }
 function badge(){
  return `<div class="coachHealth" id="aiHealth"><i></i><span>检查模型…</span></div>`
 }
 function history(){
  if(!s.turns.length)return '';
  return `<section class="card aiHistory"><div class="between"><h2>本轮问答</h2><small>已答 ${s.turns.length} 题</small></div>
   ${s.turns.map((v,i)=>`<details ${s.report?'open':''}><summary><span>${pad(i+1)}</span><b lang="ja">${esc(v.question)}</b></summary>
    <div class="aiAnswer" lang="ja">${esc(v.answer)}</div><small>${v.seconds?period(v.seconds)+' · ':''}${esc(v.source)}　${Array.from(v.answer).length} 字</small></details>`).join('')}</section>`
 }
 function setup(){
  const j=job(s.company),dis=locked()?'disabled':'';
  const qs=bank.map(q=>[q.n,pad(q.n)+'　'+q.title]);
  if(j)qs.unshift([0,'企业专项 · 志望理由']);
  return `<section class="card aiSettings">
    <div class="between"><h2>面试设置</h2>${badge()}</div>
    <label class="field"><span>目标企业</span><select id="aiCompany" ${dis}>${opts([['','通用面试'],...db.jobs.map(x=>[x.id,x.name])],s.company)}</select></label>
    ${j?`<small class="aiRole" lang="ja">${ic('case',14)}${esc(j.role||j.name)}</small>`:''}
    ${topicOptions(dis,qs)}
    ${countOptions(dis)}
    ${voiceMode?showLiveOptions(s.status?'disabled':''):`<div class="aiPrefs">
    <label><input id="aiRead" type="checkbox" ${s.read?'checked':''}>自动朗读日语追问</label>
    <label><input id="aiAuto" type="checkbox" ${s.auto?'checked':''}>转写完成后自动提交</label>
    ${group()?'':`<label class="field"><span>追问方式</span><select id="replyType" ${s.status?'disabled':''}><option value="fast" ${rapid?'selected':''}>即时语义追问</option><option value="deep" ${rapid?'':'selected'}>Qwen3 自由生成 · 较慢</option></select></label>`}
    </div>`}
    <div class="aiModel"><div class="between"><b>面试方式</b>${button('models','管理模型','text')}</div><small id="modelInfo"></small></div>
    <div class="aiPrivacy">${ic('info',16)}<span>${voiceMode?'开始对话后，提问时关麦，回答时自动开麦。暂停对话或切换标签页可关麦。':'点「开始回答」才会录音。'} 语音和文字均在浏览器内处理。</span></div>
   </section>`
 }
 function aiPlay(kind,label){
  const yes=playing===kind;
  return button('play:'+kind,ic(yes?'stop':'listen',18)+'<span>'+(yes?'停止':label)+'</span>','sub compact aiPlay',yes?'停止朗读':label)
 }
 function micBlock(){
  const b=s.status,rec=b==='record',pending=b==='request',busy=b&&!rec&&!pending;
  if(busy)return `<div class="aiBusy" role="status"><i></i><div><b>${{asr:'正在转写日语',follow:'正在根据你的回答追问',review:'正在整理本轮复盘'}[b]} <span aria-hidden="true" id="aiElapsed"></span></b>
    <small id="aiProgress">${b==='asr'?'麦克风已关闭，正在准备转写。':'首次使用需加载浏览器模型，请稍候。'}</small></div>${button('cancel','取消','text')}</div>`
  return `<div class="micPanel ${rec?'isLive':''}">
    ${button(rec?'stop':pending?'cancel':'start',ic(rec?'stop':pending?'close':'mic',24)+'<span>'+(rec?'结束回答':pending?'取消授权等待':s.draft?'重新录音':'开始回答')+'</span>',rec?'primary aiRecord stopMic':'primary aiRecord')}
    <div class="micSignal"><div class="micWave" aria-hidden="true">${Array.from({length:33},(_,i)=>`<i style="--peak:${(.18+.82*(Math.sin(i*4.39)+1)/2).toFixed(2)}"></i>`).join('')}</div>
    <small>${rec?'正在录音 · 最长 3 分钟':pending?'请允许 Chrome 使用麦克风':s.draft?'重新录音成功后将替换这段文字':'用日语作答 · 每题最多 3 分钟'}</small></div>
    ${rec?button('cancel','取消录音','text'):''}<strong id="aiClock">${period(rec?0:s.seconds)}</strong>
  </div>`
 }
 function current(){
  const i=s.turns.length,lockedNow=s.status?'disabled':'',last=i+1>=s.cap;
  const finished=last?'生成面试复盘':'提交并追问';
  return `<section class="card aiInterview">
    <div class="between aiStep"><div class="row"><span class="aiFace">${ic('spark',21)}</span><h2>AI 面试官</h2></div><div class="row"><div class="aiSteps ${s.cap>5?'many':''}">${Array.from({length:s.cap},(_,n)=>`<i class="${n<i?'done':n===i?'current':''}"></i>`).join('')}</div><small>第 ${i+1} / ${s.cap} 题</small></div></div>
    ${switcher()}
    <div class="aiQuestion" aria-live="polite">
     <div class="between"><b>${group()?'深挖 '+pad(group().questions.indexOf(question())+1)+'　·　'+esc(group().title):i?'追问 '+i+'　·　'+esc(s.engine):'开场题'}${!i&&!group()?'　·　'+esc(opening().title):''}</b>${!s.status?aiPlay('prompt','朗读题目'):''}</div>
     <p lang="ja">${esc(question())}</p>
     ${s.evidence?`<small class="aiQuote">根据你的回答「<span lang="ja">${esc(s.evidence)}</span>」</small>`:''}
    </div>
    ${voiceMode?voicePanel():`    ${micBlock()}
    ${s.reason?`<small class="modelReason">${esc(s.reason)}</small>`:''}
    <div id="aiNotice" role="alert" ${s.error?'':'hidden'}>${esc(s.error)}</div>
    <label class="field aiInput"><span class="between"><b>${s.source?'日语转写 · 可校对':'你的回答'}</b><small id="aiCharacters">${Array.from(s.draft).length} / 1000</small></span>
    <textarea id="aiText" lang="ja" rows="4" spellcheck="false" autocomplete="off" placeholder="结束录音后，日语转写会出现在这里。也可以直接输入日语回答。" ${lockedNow}>${esc(s.draft)}</textarea></label>
    <div class="aiSubmit"><small>${s.auto?'语音转写后直接提交，文字输入需手动提交。':'提交前可以核对人名和专有名词。'}</small>
     <div class="row">${(!last||i)?button('finish','提前复盘','text'):''}${button('next',finished+ic(last?'spark':'arrow',17),'primary')}</div></div>`}
   </section>`
 }
 function report(){
  const r=s.report;
  return `<section class="card aiReview">
   <div class="between aiStep"><div class="row"><span class="aiFace">${ic('spark',21)}</span><h2>面试复盘</h2></div><small>${s.turns.length} 题 · ${s.turns.reduce((a,v)=>a+Array.from(v.answer).length,0)} 字</small></div>
   <div id="extraReview" aria-live="polite">${extraReview(r)}</div>
   <section class="aiStrong"><b>值得保留</b><p>${esc(r.strength)}</p></section>
   <h3>回答内容</h3><p>${esc(r.content)}</p>
   <h3>日语表达</h3><p>${esc(r.language)}</p>
   ${r.corrections.map(c=>`<div class="aiCorrection"><small>第 ${c.turn} 题 · 原话</small><p lang="ja">${esc(c.before)}</p><small>建议说法</small><p lang="ja">${esc(c.after)}</p><div>${esc(c.why)}</div></div>`).join('')}
   ${r.example?`<section class="aiExample"><div class="between"><h3>首题改写参考</h3><div class="row">${aiPlay('sample','朗读改写')}${button('copy',ic('copy',17),'icon','复制参考表达')}</div></div>
     <p lang="ja">${esc(r.example)}</p></section>`:r.guarded?'<small>本轮未找到能与原话核对的局部改写。</small>':''}
   <div id="aiNotice" role="alert" ${s.error?'':'hidden'}>${esc(s.error)}</div>
   <section class="aiNext"><h3>下一次怎么练</h3><p>${esc(r.next)}</p></section>
   <small>复盘根据回答文字分析，无法判断发音或音调。请核对事实和措辞后再使用。</small>
   <div class="aiReportEnd">${button('download',ic('download',16)+'导出复盘') }${button('reset',ic('refresh',16)+'再练一次','primary')}</div>
  </section>`
 }
 function page(){
  if(!s)s=make(cur()?.id||'',oralId);
  if(!job(s.company)&&s.company)s=make('',s.n||1,Math.min(5,s.cap),s.read,s.auto);
  const restart=locked()||s.report;
  return `<div class="heading oralTop aiTop"><div><h1>面试练习</h1>${practiceSwitch()}</div>
   <div class="row">${restart?button('reset',ic('refresh',15)+'重新设置'):'<span class="aiLabel">'+ic('mic',16)+'日语语音面试</span>'}</div></div>
   <div class="aiLayout ${s.report?'hasReport':voiceMode?'isConversation':''}">
    ${s.report?`<div class="stack aiLog"><div class="card aiOverview"><small>${esc(s.completed.slice(0,10))}　·　JST</small><h2>${esc(job(s.company)?.name||'通用面试')}</h2><p>${esc(opening().title)}</p></div>${history()}</div>${report()}`:
    `${setup()}<div class="stack aiRun">${current()}${history()}</div>`}
   </div>`
 }


 let mode='auto',installing=false,speechReady=false;
 function feedback(msg){const el=$('#aiProgress');if(el)el.textContent=msg}
 function modelLabel(){
  if(group())return '专题就绪';
  if(voiceMode||rapid)return fastInterview.ready?'即时追问就绪':modelReady==='no'?'规则练习':'准备语义模型…';
  return mode==='quick'?'规则练习':browserText.ready?'Qwen3 · 就绪':health?'规则练习':'检查模型…'
 }
 function paintHealth(){
  const el=$('#aiHealth');if(!el)return;
  el.className='coachHealth '+(group()?'online':(voiceMode||rapid)?fastInterview.ready?'online':'':browserText.ready&&mode!=='quick'?'online':'');
  el.innerHTML='<i></i><span>'+modelLabel()+'</span>';
  const b=$('[data-act="coach:models"]');
  if(b){b.disabled=!!s.status||!health;b.textContent=browserText.ready?'管理模型':'添加 Qwen3'}
  const desc=$('#modelInfo');
  if(desc&&group())desc.textContent=(s.ordered?'按题库顺序提问，到组尾后从第一题继续。':'根据回答中的关键词优先选择本组相关问题，未匹配时按题序继续。')+(browserText.ready&&mode==='auto'?'Qwen3 在面试后补充点评。':'');
  else if(desc&&(voiceMode||rapid))desc.textContent=(modelReady==='no'?'语义资源未能加载，暂用规则追问。': '根据回答语义即时选取日语追问。')+(browserText.ready&&mode==='auto'?'Qwen3 在面试后补充点评。':'复盘按回答原文提供建议。');
  else if(desc)desc.textContent=browserText.ready&&mode==='auto'?'AI 生成日语追问和面试点评，规则检查用词和句式。':'当前按关键词和回答结构追问，复盘提供用词和内容建议。'
 }
 async function probe(){
  if(probing||health)return;
  probing=true;
  try{await browserText.installed()}catch{}finally{health=true;probing=false;if(active()){paintHealth();controls()}}
 }
 function showModels(){
  if(s.status||!health)return;
  const url='https://huggingface.co/unsloth/Qwen3-0.6B-GGUF/resolve/50968a4468ef4233ed78cd7c3de230dd1d61a56b/Qwen3-0.6B-Q4_K_M.gguf';
  dialog('浏览器面试模型',`<div class="modelPanel">
   <h3>日语追问与复盘</h3>
   ${browserText.ready?`<p>Qwen3 已保存在此浏览器，下次打开自动启用。连续对话会即时匹配追问，结束后由 Qwen3 补充点评。逐题作答还可选择 Qwen3 自由生成追问。</p>
    <div class="row wraprow">${button('switch',mode==='quick'?'启用 Qwen3':'暂停使用 Qwen3','sub')}${button('forgetModel','移除模型','text')}</div>`:`<p>首次使用时，下载并选择 <b>Qwen3-0.6B-Q4_K_M.gguf</b>，约 397 MB。模型只需导入一次，文件会在此浏览器中校验并保存。</p>
    <div class="row wraprow">${link('下载模型',url)}${button('load','选择模型文件','primary')}</div>
    <input hidden type="file" id="aiFile" accept=".gguf"><small>无需导入即可使用实时语音、语义追问和基础复盘。</small>`}
   <h3>逐题作答的语音识别</h3>
   <p>连续对话使用 Vosk 实时字幕。逐题练习使用 Whisper，首次需加载约 103 MB，支持预先准备。录音在浏览器内处理，结束回答后可以校对。</p>
   ${browserVoice.prepare?button('voice',speechReady?'语音已准备好':'准备语音模型','sub'):''}
   <small>模型保存在当前浏览器，清理网站数据后需重新准备。面试内容不会上传，关闭或刷新页面前请导出需要的复盘。</small>
   <div role="status" id="modelStatus"></div>
   <div class="row">${button('done','完成','primary')}</div></div>`);
  const input=$('#aiFile');
  if(input)input.onchange=()=>{const file=input.files[0];input.value='';if(file)setupFile(file)}
 }
 let setupAbort;
 async function setupFile(file,voice=false){
  if(installing)return;
  installing=true;
  const out=$('#modelStatus'),set=msg=>{if(out?.isConnected)out.textContent=msg};
  const select=box.querySelectorAll('.modelPanel button');
  select.forEach(b=>b.disabled=true);
  const ctrl=setupAbort=new AbortController();
  const dismiss=()=>{ctrl.abort();if(!voice)browserText.close()};
  box.addEventListener('close',dismiss,{once:true});
  try{
   if(voice){await browserVoice.prepare(ctrl.signal,set);speechReady=true;set('已准备好日语识别，无需开启麦克风。')}
   else{
    set('正在检查本机文件…');
    await browserText.install(file,set);
    mode='auto';set('Qwen3 已保存在此浏览器，可以开始面试。')
   }
  }catch(e){
   set(e.message==='file'?'文件不匹配，请使用上方提供的 Qwen3 模型。':voice?'语音模型加载失败，请检查网络后重试。':'未能保存模型，请检查剩余空间和浏览器存储权限。')
  }finally{
   box.removeEventListener('close',dismiss);installing=false;setupAbort=null;
   select.forEach(b=>b.disabled=false);
   if(out?.isConnected&&browserText.ready&&$('#aiFile')){const load=$('[data-act="coach:load"]');if(load)load.disabled=true}
   if(active())paintHealth()
  }
 }
 async function call(op,data,signal){
  if(op==='transcribe')return browserVoice.transcribe(data,signal,feedback);
  if(op==='follow'){const question=followTopic(data.turns);if(question)return question}
  if(op==='follow'&&(s.live||rapid))return fastInterview.follow(data.context,data.turns);
  if(!health&&!probing)await probe();
  if(signal.aborted)throw new DOMException('取消','AbortError');
  return browserText.respond(op,data.context,data.turns,signal,feedback,mode==='auto')
 }
 function controls(){
  if(!active()||!s||s.report)return;
  document.querySelectorAll('.talkModes button,#talkDelay,#callVoice,#replyType,#aiAuto,#aiRead').forEach(b=>b.disabled=!!s.status);
  document.querySelectorAll('.deepShelf button,#deepGroup,#deepStart').forEach(b=>b.disabled=locked());
  if(voiceMode){
   const b=$('[data-act="coach:dialogue"]');
   if(b){
    b.disabled=!!s.status||Array.from(s.draft).length>1000;
    b.querySelector('span').textContent=s.draft.trim()?'提交并继续':s.turns.length?'继续语音对话':'开始语音对话'
   }
   paintPack()
  }
  if(!$('#aiText'))return;
  const n=Array.from(s.draft).length,bad=n>1000,empty=!s.draft.trim(),busy=!!s.status;
  const word=$('#aiCharacters');
  word.textContent=n+' / 1000';word.classList.toggle('over',bad);
  const next=$('[data-act="coach:next"]'),finish=$('[data-act="coach:finish"]');
  const ok=!!health&&!installing;
  if(next)next.disabled=busy||empty||bad||!ok;
  if(finish){finish.hidden=s.turns.length+1===s.cap&&!empty;finish.disabled=busy||bad||empty&&!s.turns.length||!ok}
  const start=$('[data-act="coach:start"]');
  if(start)start.disabled=!ok||busy;
  const models=$('[data-act="coach:models"]');if(models)models.disabled=busy||!ok;
  document.querySelectorAll('#aiCompany,#aiTopic,.aiCount button').forEach(el=>el.disabled=locked());
 }
 function notice(message,store=true){
  if(store)s.error=message;
  const el=$('#aiNotice');if(el){el.hidden=!message;el.textContent=message}
 }
 function syncSound(){
  const a=$('.aiPlay');if(a)a.outerHTML=aiPlay(s.report?'sample':'prompt',s.report?'朗读改写':'朗读题目')
 }
 function hush(){
  playId++;playing='';
  if(reader){reader.onend=reader.onerror=null;reader=null;speechSynthesis.cancel()}
  if(active()&&s)syncSound()
 }
 function say(kind){
  if(!s||s.status)return;
  const old=playing;hush();if(old===kind)return;
  const voice=interviewer();
  if(!voice){toast('当前设备缺少本机日语语音，仍可用麦克风作答。');return}
  playing=kind;syncSound();const id=playId;
  try{
   const u=reader=new SpeechSynthesisUtterance(kind==='sample'?s.report.example:question());
   u.lang=voice.lang;u.voice=voice;
   u.onend=()=>{if(playId===id)hush()};
   u.onerror=()=>{if(playId===id){hush();toast('朗读未完成，可看文字练习。')}};
   speechSynthesis.speak(u)
  }catch{hush();toast('未能播放本机日语语音。')}
 }
 function clock(){
  if(!s)return;
  const t=period(Math.min(5999,Math.floor((Date.now()-s.started)/1000)));
  if(s.status==='record'&&$('#aiClock'))$('#aiClock').textContent=t;
  else if($('#aiElapsed'))$('#aiElapsed').textContent=t
 }
 function after(){
  clearInterval(ticker);
  if(s.status){clock();ticker=setInterval(clock,250)}
  if(!s.report){paintHealth();if(!health)probe();if(voiceMode||rapid)checkVoice();controls()}
 }
 function leave(){
  run++;clearTimeout(liveTimer);clearTimeout(voiceTimeout);hush();mic?.cancel();mic=null;abort?.abort();abort=null;clearInterval(ticker);

  if(s?.live&&s.status==='listen'&&currentLine.trim()){s.draft=currentLine.trim();s.source='日语对话';s.seconds=Math.round((Date.now()-s.started)/1000)}
  currentLine='';if(s)s.live=false;
  if(s?.status){s.error=['request','record','asr'].includes(s.status)?'录音或转写已取消，麦克风已关闭。':'已停止等待，原回答仍保留在此页。';s.status=''}
 }
 function interrupt(){if(s?.status||playing||reader){leave();if(active())render()}}
 function forget(){leave();reviewController?.abort();s=null}
 function removeJob(id){if(s?.company===id)forget()}
 const live=id=>id===run&&active()&&!!s;
 function changeStatus(status){s.status=status;s.started=Date.now();s.error='';render()}
 function fail(id,e){
  if(!live(id))return;
  leave();s.error=e.message||'本次操作未完成。请重试。';render()
 }
 async function capture(){
  if(s.status)return;
  hush();stopSpeak();
  const id=++run;
  let firstLevel=0,lastVoice=0,voiced=0;
  const device=mic=createInterviewMic({
   onLevel:vol=>{
    if(!live(id))return;
    if(s.live&&s.status==='record'){
     firstLevel||=Date.now();
     if(vol>.045){lastVoice=Date.now();voiced++}
     else if(voiced>4&&Date.now()-lastVoice>=gap){stopMic();return}
     else if(voiced<=4&&Date.now()-firstLevel>17000){pauseLive('没有听到清晰的声音，已关麦。');return}
    }
    const el=$('.micWave');if(el)el.style.setProperty('--vol',Math.min(1,vol*1.45).toFixed(2))
   },onLimit:()=>{if(live(id))stopMic()},onError:msg=>fail(id,new Error(msg))
  });
  try{
   const granted=device.start();changeStatus('request');
   await granted;
   if(!live(id)){device.cancel();return}
   changeStatus('record')
  }catch(e){fail(id,e)}
 }
 async function stopMic(){
  if(s.status!=='record'||!mic)return;
  const id=run,secs=Math.max(1,Math.min(180,Math.round((Date.now()-s.started)/1000)));
  try{
   const converting=mic.stop();changeStatus('asr');
   const blob=await converting;if(!live(id))return;
   mic=null;abort=new AbortController();
   const {text}=await call('transcribe',blob,abort.signal);
   if(!live(id))return;
   if(!text?.trim())throw new Error('没有听到清晰的日语，请重新录音。');
   abort=null;if(s.live)return handleTurn(text,secs);s.seconds=secs;s.draft=text.trim();s.source='语音转写';
   changeStatus('');
   if(s.auto&&!document.hidden&&Array.from(text).length<=1000)await submit(false);
   else{$('#aiText')?.focus({preventScroll:true});if(text.length>1000)notice('转写超过 1000 字，缩短后即可提交。')}
  }catch(e){fail(id,e)}
 }
 async function submit(early){
  if(s.status||s.report||Array.from(s.draft).length>1000)return;
  const answer=s.draft.trim(),turns=s.turns.slice();
  if(answer)turns.push({answer,question:question(),seconds:s.seconds,source:s.source||'文字回答'});
  if(!turns.length||(!answer&&!early))return;
  const isReview=early||turns.length>=s.cap;
  hush();const id=++run;
  if(isReview){completeReview(turns);return}
  abort=new AbortController();
  changeStatus(isReview?'review':'follow');
  try{
   const data=await call(s.status,{context:scope(),turns},abort.signal);
   if(!live(id))return;
   if((!isReview&&!data.question)||(isReview&&(!data.content||!data.language)))throw new Error('面试结果不完整，请重试。');
   abort=null;s.turns=turns;s.draft='';s.source='';s.seconds=0;s.status='';
   s.engine=data.engine;s.reason=data.reason||'';
   s.next=data.question;s.evidence=data.evidence||'';
   if(s.live){retries=0;readTurn();return}
   render();
   if(matchMedia('(max-width: 860px)').matches)$('.aiRun,.aiReview')?.scrollIntoView({block:'start'});
   else window.scrollTo(0,0);
   if(!isReview&&s.read&&document.visibilityState==='visible'&&!box.open)say('prompt')
  }catch(e){fail(id,e)}
 }
 function download(){
  const r=s.report,lines=['AI 日语面试复盘　'+s.completed+' JST',job(s.company)?.name||'通用面试',opening().title,''];
  for(const [i,t] of s.turns.entries())lines.push(pad(i+1)+'  '+t.question,t.answer,'');
  if(r.insight)lines.push('AI 面试官点评 · Qwen3',r.insight,'');else lines.push(r.pending?'基础复盘 · AI 点评尚未完成':'基础复盘','');
  lines.push('值得保留',r.strength,'','回答内容',r.content,'','日语表达',r.language,'');
  for(const c of r.corrections)lines.push('第 '+c.turn+' 题原话　'+c.before,'建议　'+c.after,c.why,'');
  if(r.example)lines.push('首题改写参考',r.example,'');
  lines.push('下一次练习',r.next,'','复盘根据文字分析，请核对事实和措辞。');
  dl('日语面试复盘-'+stamp().replace(/[ :]/g,'-')+'.txt','\uFEFF'+lines.join('\n'),'text/plain;charset=utf-8')
 }
 function open(id){
  const doOpen=()=>{
   resetOral();mock=null;
   if(id&&s?.report)reviewController?.abort();
   if(id||!s||!locked()&&!s.report&&!active())s=make(id||cur()?.id||'',id?0:oralId||1,s?.deep>=0?3:s?.cap,s?.read,s?.auto);
   speechMode='ai';view='practice';render();window.scrollTo(0,0)
  };
  if(id&&s&&locked()&&s.company!==id)return ask('切换目标企业？','这会清空当前 AI 面试的问答和复盘。',doOpen,'切换');
  if(s&&id===s.company&&locked())id='';
  doOpen()
 }
 function action(what,value){
  if(what==='open'||what==='company')return open(value);
  if(!s||!active())return;
  switch(what){
   case 'deepManage':if(!locked()&&!s.report)deepBank.manage(chooseGroup);break;
   case 'deepImport':$('#deepFile')?.click();break;
   case 'deepExport':return deepBank.backup();
   case 'deepRemove':return deepBank.remove(()=>chooseGroup(-1));
   case 'special':if(!group()&&!locked())chooseGroup(deepBank.preferred());break;
   case 'standard':if(group()&&!locked())chooseGroup(-1);break;
   case 'order':if(!locked()){s.ordered=value==='fixed';render()}break;
   case 'mode':if(!s.status){hush();voiceMode=value==='0';s.error='';render()}break;
   case 'pack':return installPack();
   case 'dialogue':return beginTalk();
   case 'pause':return pauseLive();
   case 'skipRead':if(s.status==='talk')listenTurn();break;
   case 'turnEnd':if(s.status==='listen')mic?.stop();else if(s.status==='record')stopMic();break;
   case 'again':if(!s.status){s.draft='';s.source='';s.seconds=0;beginTalk()}break;
   case 'models':return showModels();
   case 'load':if(!installing)$('#aiFile')?.click();break;
   case 'voice':if(!installing)setupFile(null,true);break;
   case 'done':box.close();paintHealth();controls();break;
   case 'switch':mode=mode==='quick'?'auto':'quick';if(mode==='quick')browserText.close();box.close();paintHealth();controls();break;
   case 'forgetModel':ask('移除浏览器模型？','移除 Qwen3 后仍可使用语义追问和基础复盘。不会删除你的手帖、日语题库或电脑上的模型文件。',async()=>{try{await browserText.forget();mode='auto';paintHealth();controls();toast('已移除 Qwen3')}catch{toast('模型未能移除，请稍后重试。')}},'移除模型');break;
   case 'start':return capture();
   case 'stop':return stopMic();
   case 'cancel':leave();render();break;
   case 'next':return submit(false);
   case 'finish':return submit(true);
   case 'download':download();break;
   case 'copy':copy(s.report.example);break;
   case 'play':return say(value);
   case 'count':if(!locked()){s.cap=Number(value);render()}break;
   case 'reset':ask('重新设置面试？','本轮问答和复盘会清空。需要保留时，请先导出复盘。',()=>{leave();reviewController?.abort();newRound();render();window.scrollTo(0,0)},'重新开始');break;
  }
 }
 document.addEventListener('input',e=>{
  if(e.target.id!=='aiText'||!s||s.status)return;
  s.draft=e.target.value;
  if(s.source)s.source='转写后编辑';
  if(!s.draft){s.seconds=0;s.source=''}
  notice(Array.from(s.draft).length>1000?'请将每题回答缩短到 1000 字以内。':'');
  controls()
 });
 document.addEventListener('change',e=>{
  if(!active()||!s)return;
  const t=e.target;
  if(t.id==='callVoice'){talkVoice=t.value;return}
  if(t.id==='talkDelay'){gap=+t.value;return}
  if(t.id==='replyType'){rapid=t.value==='fast';render();return}
  if(t.id==='aiRead'){s.read=t.checked;if(!s.read)hush();return}
  if(t.id==='aiAuto'){s.auto=t.checked;render();return}
  if(locked())return;
  if(t.id==='deepGroup')return chooseGroup(+t.value);
  if(t.id==='deepStart')return chooseGroup(s.deep,+t.value);
  if(t.id==='aiCompany'){hush();s.company=t.value;if(!s.n&&!s.company)s.n=1;render()}
  if(t.id==='aiTopic'){hush();s.n=Number(t.value);render()}
 });
 if('speechSynthesis' in window)speechSynthesis.addEventListener('voiceschanged',()=>{
  const sel=$('#callVoice'),list=fastInterview.voices();
  if(sel&&list.length)sel.innerHTML=opts(list.map(v=>[v.name,v.name.replace(/Microsoft | - Japanese.*| - 日本語.*| Online.*/g,'')]),talkVoice)
 });
 window.addEventListener('pagehide',()=>{setupAbort?.abort();leave();s=null});
 window.addEventListener('pageshow',e=>{if(e.persisted&&active())render()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&active()){
  if(s?.live||s?.status==='record'||s?.status==='request'||s?.status==='loading')interrupt();else hush()
 }});
 return {page,after,action,leave,forget,interrupt,removeJob}

})();


function settings(){
 let p=db.profile;
 dialog('我的手帖',`<div class="two">${fld('首页称呼',input('name',p.name,'required maxlength="15"'))}<div class="field"><span>日程时区</span><b>日本时间 (JST)</b></div></div>
 ${fld('个人背景',`<textarea rows="3" name="bio">${esc(p.bio)}</textarea>`)}${fld('我的就活轴',`<textarea rows="4" name="axis">${esc(p.axis)}</textarea>`)}
 <hr><h3>本机数据</h3>

 <div class="row">${btn('backup',ic('download',16)+'导出备份')}${btn('import',ic('upload',16)+'导入本机资料')}</div>
 ${privateControls()}`,f=>{
 if(!f.name.trim())return toast('请填写称呼');db.profile=f;finish('资料已保存')
 },'保存资料')
}
function backup(){let data=db;if(box.open&&$('dialog [name="axis"]'))data={...db,profile:Object.fromEntries(new FormData($('dialog form')))};dl('就活手帖-'+stamp().replace(/[: ]/g,'-')+'.json',JSON.stringify(data,null,2),'application/json')}
let activeMatch=0;
function searchResults(q){
 const hits=db.jobs.filter(j=>match(j,q));
 activeMatch=0;
 return hits.map((j,i)=>`<button class="btn plain result${i===0?' highlighted':''}" type="button" data-act="detail:${j.id}">${identity(j)}${badge(j)}${ic('right',16)}</button>`).join('')||'<p class="empty">没有匹配的企业，试试公司简称或职位。</p>'
}
function searchDialog(){
 dialog('搜索企业',searchField('',true)+'<div id="results">'+searchResults('')+'</div><small class="keys"><kbd>↑</kbd> <kbd>↓</kbd> 选择　<kbd>Enter</kbd> 打开　<kbd>Esc</kbd> 关闭</small>');
 box.classList.add('searchBox');
}
function updateRows(){if(view==='home')$('#jobs').innerHTML=jobPanel();else {$('#rows').innerHTML=rows();$('.groupTabs').innerHTML=buckets()}}
function act(action,a,b){
 let j=cur(),q=currentQ();
 if(action==='coach')return coachUI.action(a,b);
 if(speechMode==='ai'&&view==='practice'&&['oralMode','story','rehearse','todayMock','mockSetup','oral'].includes(action))coachUI.leave();
 switch(action){
 case 'close':box.close();break;
 case 'home':case 'jobs':case 'calendar':case 'practice':case 'es':case 'detail':go(action,a);break;
 case 'back':detailBack();break;
 case 'mode':displayMode=a;render();$('[data-act="mode:'+a+'"]')?.focus({preventScroll:true});break;
 case 'category':section=a;updateRows();$('[data-act="category:'+a+'"]')?.focus({preventScroll:true});break;
 case 'quick':quickMenu(a);break;
 case 'persona':showPersona(a);break;
 case 'copyTrait':copy(job(a).persona.samples[Number(b)].ja);break;
 case 'week':showWeek(a);break;
 case 'weekConfig':weekConfig();break;
 case 'weekPool':showPool();break;
 case 'logApply':logApply(a,b);break;
 case 'unlog':unlog(a);break;
 case 'editFit':editPersona(a);break;
 case 'copyFit':copyPersona(a);break;
 case 'fitRound':practicePersona(a);break;
 case 'settings':settings();break;
 case 'exitTemporary':exitTemporary();break;
 case 'blank':startBlank();break;
 case 'backup':backup();break;
 case 'import':$('#file').click();break;
 case 'alerts':alerts();break;
 case 'search':searchDialog();break;
 case 'sort':desc=!desc;updateRows();break;
 case 'reset':section='all';query='';filter=-1;render();break;
 case 'editJob':case 'newJob':editJob(a);break;
 case 'deleteJob':ask('删除这家企业？','将一并删除该企业的日程、待办、研究记录、企业版口语稿和全部 ES 版本。',()=>{db.jobs=db.jobs.filter(x=>x.id!==a);for(const key of Object.keys(db.speaking))if(key==='firm-'+a||key.startsWith('firm-'+a+':'))delete db.speaking[key];if(mock?.job?.id===a)mock=null;coachUI.removeJob(a);db.tasks=db.tasks.filter(t=>t.job!==a);save();go('jobs')},'确认删除');break;
 case 'study':go('detail',a);$('#study').scrollIntoView();break;
 case 'studyExport':dl(j.name+'-企业研究.txt',[j.name,j.role,j.group,j.url,j.note,j.ask,j.tip,...studyPrompts.map((p,i)=>p.title+'\n'+(j.study[i]||'')),...j.links.map(l=>l.join(' '))].join('\n\n'),'text/plain;charset=utf-8');break;
 case 'copyAsk':copy(j.ask);break;
 case 'posting':posting(a);break;
 case 'plan':researchPlan(j);break;
 case 'copyPlan':copy($('#planText').value);break;
 case 'newTask':editTask(null,a);break;
 case 'task':editTask(a);break;
 case 'openTask':{let t=task(a);act(t.action,t.job);break}
 case 'deleteTask':db.tasks=db.tasks.filter(t=>t.id!==a);finish('已删除待办');break;
 case 'clearTasks':ask('清除已完成的待办？','保留未完成事项，企业进度不变。',()=>{db.tasks=db.tasks.filter(t=>!t.done);finish()},'清除');break;
 case 'prev':case 'next':{let d=new Date(month+'-01T00:00:00Z');d.setUTCMonth(d.getUTCMonth()+(action==='prev'?-1:1));if(d.getUTCFullYear()<1900||d.getUTCFullYear()>9999)break;month=dateStr(d).slice(0,7);focusDate=month+'-01';render();break}
 case 'today':case 'allcal':case 'day':focusDate=action==='today'?today():action==='day'?a:month===today().slice(0,7)?today():month+'-01';month=focusDate.slice(0,7);if(view!=='calendar')go('calendar');else {let wasKey=document.activeElement?.matches('button:focus-visible');render();if(wasKey)$('[data-act="day:'+focusDate+'"]')?.focus({preventScroll:true})}break;
 case 'newDate':case 'event':editDate(a,b);break;
 case 'toggleDate':{let event=job(a).dates.find(d=>d.id===b);event.done=!event.done;finish(event.done?'已完成日程，企业阶段可在详情中修改':'日程已恢复');break}
 case 'deleteDate':ask('删除日程？','手帖中会移除此节点。',()=>{job(a).dates=job(a).dates.filter(d=>d.id!==b);finish()},'删除');break;
 case 'ics':ics();break;
 case 'editES':go('es',a,b);break;
 case 'question':qIndex=Number(a);render();break;
 case 'tip':case 'reference':side=action;render();break;
 case 'addQ':case 'editQ':editQ(action==='addQ');break;
 case 'deleteQ':ask('删除题目？','该题的回答和所有历史稿也将删除。',()=>{j.es.splice(qIndex,1);qIndex=0;finish()},'删除');break;
 case 'copyES':copy(q.text);break;
 case 'versions':versions();break;
 case 'restoreQ':{let old=q.history[a].text;if(q.text&&q.text!==old)q.history.unshift({label:'恢复前 '+stamp(),text:q.text});q.text=old;finish('已恢复此版本');break}
 case 'keep':if(!q.text.trim())toast('请先写下回答');else if(q.history[0]?.text===q.text)toast('这一版已经保存');else{q.history.unshift({label:stamp(),text:q.text});finish('已保留此版本')}break;
 case 'exportText':dl(j.name+'-ES.txt',j.name+'\n'+j.role+'\n\n'+j.es.map(q=>q.title+'\n\n'+q.text).join('\n\n'),'text/plain;charset=utf-8');break;
 case 'rehearse':go('practice',a);break;
 case 'story':mock=null;speechMode='stories';storyId=a;question=0;go('practice');break;
 case 'nextPrompt':question=(question+1)%stories.find(s=>s.id===storyId).questions.length;render();break;
 case 'timer':timer();break;
 case 'restart':stopTimer();showClock();break;
 case 'random':{let all=stories.flatMap(s=>s.questions.map((_,i)=>[s.id,i])).filter(([id,i])=>id!==storyId||i!==question);[storyId,question]=all[Math.floor(Math.random()*all.length)];render();break}
 case 'copyStory':copy(stories.find(s=>s.id===storyId).ja);break;
 default:oralAction(action,a,b);
 }
}
document.addEventListener('click',e=>{let el=e.target.closest('[data-act]');if(el)act(...el.dataset.act.split(':'))});
document.addEventListener('change',e=>{
 let el=e.target,v=el.value;
 if(el.dataset.stage){changeStage(el);return}
 if(el.id==='filter'){section='all';filter=Number(v);if(view==='jobs')$('#filter').parentElement.childNodes[1].textContent=filter<0?'筛选':stages[filter];updateRows()}
 if(el.id==='esJob')go('es',v);
 if(el.id==='stage'){const logged=markStage(cur(),Number(v));finish(logged?'已记录今日投递':'已更新阶段')}
 if(el.id==='allDates'){showAll=el.checked;render()}
 if(el.id==='file'){restoreFile(el.files[0]);el.value=''}
 if(el.dataset.task){task(el.dataset.task).done=el.checked;save();render();$('[data-task="'+el.dataset.task+'"]')?.focus({preventScroll:true})}
});
document.addEventListener('input',e=>{
 let el=e.target,v=el.value;
 if(el.id==='keyword'){query=v;updateRows()}
 if(el.id==='searchPop')$('#results').innerHTML=searchResults(v);
 if(el.id==='answer'){currentQ().text=v;counts();$('#saved').textContent=save()?(temporary?'已暂存到本标签页':'已保存到本机'):'保存失败，请导出'}
 if(el.dataset.study!==undefined){cur().study[Number(el.dataset.study)]=v;$('#studyCount').textContent=cur().study.filter(s=>s?.trim()).length+' / '+studyPrompts.length;save()}
 if(el.id==='practiceNote'){db.notes[storyId+'_'+question]=v;save()}
});
document.addEventListener('keydown',e=>{
 if(e.isComposing)return;
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!box.open){e.preventDefault();searchDialog()}
 if(e.target.id==='searchPop'){
  const found=Array.from(document.querySelectorAll('#results button'));
  if(!found.length)return;
  if(e.key==='Enter'){e.preventDefault();found[activeMatch]?.click()}
  if(['ArrowUp','ArrowDown'].includes(e.key)){
   e.preventDefault();found[activeMatch]?.classList.remove('highlighted');
   activeMatch=(activeMatch+found.length+(e.key==='ArrowDown'?1:-1))%found.length;
   found[activeMatch].classList.add('highlighted');found[activeMatch].scrollIntoView({block:'nearest'});
  }
 }
 if(e.target.matches('button.day')&&['ArrowUp','ArrowDown','ArrowRight','ArrowLeft'].includes(e.key)){
  e.preventDefault();
  const d=new Date(e.target.dataset.act.slice(4)+'T00:00Z');
  d.setUTCDate(d.getUTCDate()+({ArrowUp:-7,ArrowDown:7,ArrowLeft:-1,ArrowRight:1})[e.key]);
  const iso=dateStr(d);if(d.getUTCFullYear()>9999||d.getUTCFullYear()<1900)return;
  if(!$('[data-act="day:'+iso+'"]')){month=iso.slice(0,7);focusDate=iso;render()}
  $('[data-act="day:'+iso+'"]')?.focus()
 }
});
if(!saved&&!conflict)save();
render();
let lastTick=japan();
setInterval(()=>{let now=japan();if(now!==lastTick&&['home','calendar','jobs'].includes(view)&&!box.open&&!menuAnchor&&!document.activeElement?.matches('input,textarea,select,button:focus-visible')){lastTick=now;render()}},15000);


if(location.hash==='#ai'||location.hash==='#deep'){coachUI.action('open');if(location.hash==='#deep')coachUI.action(deepBank.count?'special':'deepManage')}