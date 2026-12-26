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
    id: "033",
    category: "日記",
    title: 'もらったカギで開ける',
    writer: "小林玲衣奈",
    date: "2026-12-28",
    tag: ["連載", "日記"],
    samune: "../blog_img/opening-with-a-given-key/thumbnail.webp",
    imageExtraSpace: "600",
    images: [
        { src: "../blog_img/opening-with-a-given-key/thumbnail.webp", caption: "　", id: 1 },
        { src: "../blog_img/opening-with-a-given-key/koba_prof.webp", caption: "プロフィール写真", id: 2},
    ],
    textBlocks: [
      {type: "img-button", label: "サムネイル", targetId: "1"},
      {type: "skipbutton", id: "1", mobile_label: "1"},
      {type: "p", text: `住んでいるマンションの隣に、日本特殊陶業の社員向けレストランがある。私の住んでいる部屋の前の廊下から、レストランのカーテン越しにだけど、ちょうど店内の雰囲気を見ることができる。そういえば年末は2人客から大人数のパーティまで、よく賑わっているよなと思い出すと同時に、もう引っ越してきてからほとんど1年になるのかとか思った。信じられない。`, class: ["large-space-2"]},
      {type: "p", text: `朝早くに新幹線に乗る。1年ほど前にその友達に会いに行った時も朝早くに出かけて、6時50分ごろの新幹線に乗った。短い期間だけ書いていたブログに、新幹線の窓越しにその日が始まっていく様子を残してた。`},
      {type: "p", text: `おしゃべりをして、お茶して、散歩して。海がある街で、ソフトクリームを食べながら島に向かって出ていく船を見送った。地元で人気のお菓子屋さんの列に並ぶ。待っている間に、窓に書かれているメニューの「フロリダ」がどんなケーキなのかを一緒に想像する。`, class: ["large-space-2"]},
      {type: "p", text: `似合っているかはさておき、好きな服で出かけるのは気持ちがいい。短パンが好き。眼鏡が好き。オーバーめなシャツも好き。Tシャツはなるべくピチッとしたものを着たい。たまにmerry jennyを着てみたい日もある。`},
      {type: "p", text: `目的である歯医者に着いたので、もう音楽聴かなくてもいいかな、この曲が終わったらイヤホン外そう、と思って画面に目をやると、次の曲がふくろうずの「ごめんね」だったからイヤホンを外すのをやめた。その曲の次はMrs. GREEN APPLEだったからアプリをスライドして音楽を聴くのをやめた。`, class: ["large-space-2"]},
      {type: "p", text: `駅でエスカレーターに乗ってのぼっている時、後ろの女の子二人が話しているのを聞く。「ずっと自信ないしずっと余裕ない。」漫画みたいな言葉すぎると思った。すぐにスマホのメモ帳に書き留める。`, class: ["large-space-2"]},
      {type: "p", text: `母校の大学部の共学化が早まったニュースを知る。高校時代からの恩師はこのニュースを聞いて腹痛に襲われて、午前中は寝たきりだった。機会よりも優先されるべきものがある状況が寂しい。私がどんな気持ちになろうとも母校の経営状況を解決できるわけでもなく、仕方ないと思うからこそ複雑な気持ちになる。こういう切なさのことをずっと考えていたことを思い出す。`, class: ["large-space-2"]},
      {type: "p", text: `カレンダーをふと見ればもう残りの日数が少ない。新しいものに買い換える必要がある。安定せずずっと気持ちだけが置いてかれながら、2026年が終わっていく。`},
      {type: "p", text: `毎年11月ぐらいになると今年はまだ何も成し遂げていないような気がして、今年中にやりたいことをリストアップする。毎年大抵、溜まっている段ボールをせめて年内には捨てるとか、読みかけの本を読むとか、買ったままやっていないゲームをやるとか、買おうか悩んでいたものを買うとか。そして大抵、ほとんどはやりきれずに次の年に繰り越されていく。`},
      {type: "p", text: `ベランダに出している植物たちは、もらってきたポットのままで窮屈そうに育っている。水も頻繁にはあげていないが、陽が差し込む方向に向かって傾きながらたくましく伸びる。新しく植木鉢と土を2つずつ注文した。彼らにもすっきりとした気持ちで年を越して欲しいと思う。`, class: ["large-space-2"]},
      {type: "h1", text: `バックナンバー`},
      {type: "a", text: `もらったカギで開ける　2026-10-19`, class: ["link-list"], link: "../blog/#030"},
      {type: "a", text: `もらったカギで開ける　2026-09-20`, class: ["link-list"], link: "../blog/#027"},
      {type: "a", text: `もらったカギで開ける　2026-08-17`, class: ["link-list"], link: "../blog/#022"},
      {type: "a", text: `もらったカギで開ける　2026-07-20`, class: ["link-list"], link: "../blog/#019"},
      {type: "a", text: `もらったカギで開ける　2026-06-22`, class: ["link-list"], link: "../blog/#015"},
      {type: "a", text: `もらったカギで開ける　2026-05-18`, class: ["link-list"], link: "../blog/#010"},
      {type: "a", text: `もらったカギで開ける　2026-04-20`, class: ["link-list"], link: "../blog/#007"},
      {type: "divider"},
      {type: "skipbutton", id: "2", label: "筆者プロフィール", mobile_label: "2"},
      {type: "h1", text: `筆者プロフィール`},
      {type: "img-button", label: "プロフィール写真", targetId: "2"},
      {type: "p", text: `小林玲衣奈`},
      {type: "p", text: `ニセテクスチャメンバー`},
      {type: "p", text: `ここ2年ほど、10月になると紅白歌合戦の出演者を予想している。`, class: ["large-space-1"]},
      {type: "p", text: `banner design: 新`, class: ["footnote","large-space-1"]},
      {type: "divider"},
      {type: "p", text: `本記事、本サイトについてのお問い合わせは以下にお願いします。`},
      {type: "p", text: `nise.texture[a]gmail.com`},
      {type: "p", text: `*[a]は@に変更してください。`, class: ["footnote","large-space-1"]},
    ],

    postHyperlinks: [
      { word: "日本特殊陶業", href: "https://finance.yahoo.co.jp/quote/5334.T" },
      { word: "フロリダ", href: "https://kurumiya.jp/akashi-sweets/" },
      { word: "歯医者", href: "https://www.senga-dc-tsurumi.com/case/" },
      { word: "イヤホン", href: "https://jp.mercari.com/s/382431?srsltid=AY6E960IqDZ5YyYK50hzQFLMdUXh5Fs-jyWBPIR_iuXc8R1sCn-faFsh" },
      { word: "2026年", href: "https://shiitakeuranai.jp/half-yearly-horoscope/2026-h2/" },
      { word: "リストアップ", href: "https://note.com/search?q=%E3%82%84%E3%82%8A%E3%81%9F%E3%81%84%E3%81%93%E3%81%A8%E3%83%AA%E3%82%B9%E3%83%88&context=note&mode=search" },
      { word: "ポット", href: "https://www.nicovideo.jp/watch/sm31121760" },
    ],

    // ③ この投稿で使いたい global のセット
    hyperlinkGroups:  ["basic","owgk"],
  };
