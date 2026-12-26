// blogcontents.js
//テキストレギュレーション
//テキストテンプレ　
// { type: "p", text: "これは最初の段落です。" class:""},
//class: ["large-space-1"]一段開ける　class: "large-space-2"二段開ける
//イメージテンプレ
//{ src: "https://youtu.be/ciqWFm4FjbQ?si=rLsYED3PpLmLdTTU", caption: "写真2", id: 2 },
//src:リンク(外部リンクOR相対リンク)| caption:写真の下に表示されるテキスト| id:ボタンと関連つけるための数字
//ボタンテンプレ  
// { "type": "button", "targetId": 5, "label": "写真3" }, 
// ここにPC版はイメージエリアの写真をスクロールするためのボタンが入る。モバイル版はここに写真が入る
//targetId:表示させるimagesのid | label:ボタンに表示するテキスト。書かなければimegesのcaptionが入る


//ハイパーリンク
//globalHyperlinks:は汎用的に使える。各post内のhyperlinkGroups:にセット名 ["basic"],を書くと反映される。他にもセットを作れば切り替え可能、複数割り当ても可能
//各ポスト内のpostHyperlinks:にリンクを設定するとこのポスト内でのみリンクが反映される。




export default
  {
    id: "032",
    category: "日記",
    title: 'こぼれちゃうよ',
    writer: "新",
    date: "2026-12-28",
    tag: ["連載", "日記"],
    samune: "../blog_img/spillover/thumbnail.webp",
    imageExtraSpace: "600",
    images: [
        { src: "../blog_img/spillover/thumbnail.webp", caption: "　", id: 1 },
        { src: "../blog_img/spillover/arata_profile.webp", caption: "プロフィール写真", id: 2 },
    ],
    textBlocks: [
      {type: "img-button", label: "サムネイル", targetId: "1"},
      {type: "skipbutton", id: "1", label: "ルール", mobile_label: "1"},
      {type: "h1", text: `ルール`},
      {type: "p", text: `・過去の記録から二日だけ選択し、並置する`, class: ["indent-1"]},
      {type: "p", text: `・タイトルの表記は「日時と天気」のみとする`, class: ["large-space-1","indent-1"]},
      {type: "divider"},
      {type: "skipbutton", id: "2", label: "9月12日 土曜", mobile_label: "2"},
      {type: "h1", text: `9月12日 土曜 雨`, class: ["large-space-1"]},
      {type: "p", text: `りんご バナナ 桃 スイカ ぶどう シャインマスカット あけび ラ・フランス`},
      {type: "p", text: `買った時期が少しずれた果物が並ぶ。キッチン横の棚にはりんごとバナナと桃がいて、昨夜等分にカットしたスイカは大きな平皿の上にきれいに並べられ、冷蔵庫の1段を占有している。ぶどうとシャインマスカットは袋に丁寧に包まれたまま、あけびとラ・フランスはまだ食べ頃ではなさそうなので野菜室に追いやる。この景色は夏の朝しか見られなくて、スイカを2切れとシャインマスカットを4粒もぎ取り、シンクの前に立ちながら口に運ぶ。それだけだと少し物足りなくてバナナを1本頬張る。`},
      {type: "p", text: `先月の末から東京では雨が続いており、今日で2週間も日の光を浴びていないことに気がつく。こんな雨の中わざわざ出かけようとも思えなくて、Netflixを開き『ロボット・ドリームズ』を再生する。明確な言葉を発さない映像は作業にも集中できるし、自分はひとりじゃないと思えて頼もしい。キャラクターの表情と動き、BGMで勝手に進む映像を無視するように集中していると、高揚感のあるイントロが流れてきてその途端私はタイピングの手を止めて画面に目を向ける。Earth, Wind & Fireの『September』。マンハッタンの公園で踊り始めた彼らは“Do you remember”と問いかける。この映画を一度映画館で観ている。12月31日の新宿、大晦日だった。いつもは人が多すぎて歩く速度まで他人に決められてしまう街で、みんなどこかへ帰ったとき、映画は記憶を語っていた。12月に9月21日のことを思い出している歌を聴いて、今日は9月12日か、と思った。`, class: ["large-space-2"]},
      {type: "skipbutton", id: "3", label: "12月5日 土曜", mobile_label: "3"},
      {type: "h1", text: `12月5日 土曜 晴れ`, class: ["large-space-1"]},
      {type: "p", text: `いつもと違うバスに乗って美容院に向かう。途中、ウバ茶を使用したミックスベリーティーを買い、飲みながら名前が呼ばれるまで待っていると、いつも担当してもらっている美容師に「美味しそうなの飲んでますねー」と言われながら席に案内された。普段何をよく飲むか、という話題になり、相変わらず私は飲みたいものが分からなくて、美容師はオレンジジュースかマンゴージュースしか飲まないと話す。そのどちらも無ければミルクティーを買うけど、正直妥協で飲んでるから嬉しくないらしい。`},
      {type: "p", text: `寒くなってくると、襟足が肩につくくらいまで伸ばした髪にパーマをあててふわふわにするのがここ数年のマイブームだったけど、今年はタイトな印象にしたくていつもより短くカットしてもらった。もう師走だってのに肌が少し透けるくらいのニットを着ていて、去年の今頃はどんな服装をしていたのか写真フォルダを見返すとたっぷりとしたダウンを着ていたことに驚く。たしかにもっと寒かったはずだけど、それも嘘じゃないかと思わせるようなやわらかい日差しが差し込んでくる。`},
      {type: "p", text: `昼食を食べ損ねたので、帰る途中ファミチキとツナマヨおにぎりを買った。バスを待っている間に全部食べ切れるか一人でタイムアタックを試みたけど、こういう時に限ってバスは定刻に到着する。結局ファミチキしか食べ切れず、おにぎりを抱えたまま乗車することになった。最寄りのバス停に着くまで座席でうとうとしていたら、サンタクロースの格好をした小さい女の子が2人、母親と一緒に乗ってきた。`},
      {type: "p", text: `「待ちに待った日がやってきた。」`},
      {type: "p", text: `落ち着いた口調と語尾の「た。」に、ふっと笑いそうになる。よろこびを獲得した瞬間に立ち会えた気がする。どこに向かっているのかは分からないけど、今この子たちは窓の外を見つめていて、振り返るにはまだ早い。`, class: ["large-space-2"]},
      {type: "h2", text: `バックナンバー`},
      {type: "a", text: `こぼれちゃうよ (2026-04-13)`, class: ["link-list"], link: "../blog/#005"},
      {type: "a", text: `こぼれちゃうよ (2026-05-11)`, class: ["link-list"], link: "../blog/#009"},
      {type: "a", text: `こぼれちゃうよ (2026-06-15)`, class: ["link-list"], link: "../blog/#014"},
      {type: "a", text: `こぼれちゃうよ (2026-07-13)`, class: ["link-list"], link: "../blog/#018"},
      {type: "a", text: `こぼれちゃうよ (2026-08-24)`, class: ["link-list"], link: "../blog/#024"},
      {type: "a", text: `こぼれちゃうよ (2026-09-14)`, class: ["link-list"], link: "../blog/#025"},
      {type: "a", text: `こぼれちゃうよ (2026-10-12)`, class: ["link-list"], link: "../blog/#029"},
      {type: "a", text: `こぼれちゃうよ (2026-11-23)`, class: ["link-list","large-space-1"], link: "../blog/#031"},
      {type: "divider"},
      {type: "skipbutton", id: "4", label: "筆者プロフィール", mobile_label: "4"},
      {type: "h1", text: `筆者プロフィール`},
      {type: "img-button", label: "プロフィール写真", targetId: "2"},
      {type: "p", text: `新`},
      {type: "a", text: `webサイト`, class: ["link-list"], link: "https://arata-new.jp/"},
      {type: "p", text: `グラフィックデザイナー`},
      {type: "p", text: `1998年岩手県生まれ。武蔵野美術大学造形学部基礎デザイン学科卒業。岡本健デザイン事務所を経て、現在はロゴデザイン、ブランディング、美術やファッション領域のグラフィックデザインワークを主に行う。パピコが好き。`, class: ["large-space-1"]},
      {type: "p", text: `banner design: 新`, class: ["footnote","large-space-1"]},
      {type: "divider"},
      {type: "p", text: `本記事、本サイトについてのお問い合わせは以下にお願いします。`},
      {type: "p", text: `nise.texture[a]gmail.com`},
      {type: "p", text: `*[a]は@に変更してください。`, class: ["footnote","large-space-1"]},
    ],

    postHyperlinks: [
      { word: "先月の末から東京では雨が続いて", href: "https://www.data.jma.go.jp/cpd/longfcst/monthly/202609/202609m.html" },
      { word: "ロボット・ドリームズ", href: "https://youtu.be/7zXF-qD1ybY?si=9H1wfA98w-u1GCLI" },
      { word: "September", href: "https://youtu.be/Gs069dndIYk?si=Su_g4NhEiGbC4R8U" },
      { word: "オレンジジュース", href: "https://price.w3g.jp/orange-juice" },
    ],

    // ③ この投稿で使いたい global のセット
    hyperlinkGroups: [""],
  };
