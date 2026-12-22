/* Chuyển ngôn ngữ 日本語 / Tiếng Việt cho toàn bộ site.
 * - Mặc định: tiếng Việt. Lựa chọn được lưu trong localStorage ("lang") và dùng chung cho mọi trang.
 * - Có thể mở thẳng bằng ?lang=vi hoặc ?lang=ja.
 * - Chữ nằm trong ảnh không dịch được; với các ảnh tiêu đề và ảnh món ăn, bản tiếng Việt
 *   hiện thêm một dòng chú thích.
 */
(function () {
  'use strict';
  // thư mục gốc của site, suy từ đường dẫn của chính file này (để tìm img-vi/ từ mọi trang)
  var SITE_ROOT = ((document.currentScript && document.currentScript.src) || '').replace(/assets\/js\/i18n\.js(\?.*)?$/, '');

  // ---------- Từ điển: tiếng Nhật -> tiếng Việt (so khớp nguyên cụm, đã gộp khoảng trắng) ----------
  var VI = {
    // Dùng chung
    'TOPページ': 'Trang chủ',
    'TOPへ戻る': 'Lên đầu trang',
    '運営会社': 'Đơn vị chủ quán', '開発': 'Phát triển bởi',
    '新時代': 'Shinjidai',
    '新時代44': 'Shinjidai 44',
    '株式会社ファッズ [ PHADS ]': 'Công ty PHAD\'S',
    // thanh menu trên cùng
    'トップ': 'Trang chủ', 'ご予約': 'Đặt bàn', '運営': 'Chủ quản', 'ブランド': 'Thương hiệu', 'テクノロジー': 'Công nghệ', 'メニュー': 'Danh mục', 'フォローする': 'Theo dõi', '店舗一覧': 'Danh sách quán',
    'フランチャイズ': 'Nhượng quyền',
    'ニュース': 'Tin tức',
    '続きを見る': 'Xem tiếp',
    // quán tại Việt Nam
    '店舗のご案内': 'Địa chỉ quán',
    '> 店舗のご案内': '> Địa chỉ quán',
    '新時代 サイゴン店': 'Shinjidai Sài Gòn',
    '地図を見る': 'Xem bản đồ',
    '店舗のご案内 | 新時代': 'Địa chỉ quán | Shinjidai',

    // Tiêu đề trang
    '新時代 / 新時代44・ブランド紹介 | 新時代': 'Shinjidai / Shinjidai 44 – Giới thiệu thương hiệu',
    '伝串 | 新時代': 'Dengushi | Shinjidai',
    '予約・店舗検索 | 新時代': 'Đặt chỗ & Tìm quán | Shinjidai',
    '伝串 新時代・フランチャイズ加盟店募集 | 新時代': 'Nhượng quyền Dengushi Shinjidai | Shinjidai',

    // ===== shinjidai.html =====
    '新時代の名物': 'Món đặc trưng của Shinjidai',
    '名物！伝串': 'Món đặc trưng! Dengushi',
    '新時代発祥の商品': 'Những món ra đời tại Shinjidai',
    '伝串': 'Dengushi – xiên da gà chiên',
    'どる焼き': 'Doru-yaki',
    '面倒くさいポテトサラダ': 'Salad khoai tây "cầu kỳ"',
    '海苔10倍磯部揚げ': 'Isobe-age gấp 10 lần rong biển',
    '元祖カレー串カツ': 'Kushikatsu cà ri nguyên bản',
    '台湾やっこ': 'Đậu phụ lạnh kiểu Đài Loan',
    'パリコロポテト': 'Khoai tây giòn Parikoro',
    'ぼって焼き': 'Botte-yaki',
    'プリンセス焼き': 'Princess-yaki',
    '生ビール': 'Bia tươi',
    'ハイボール': 'Highball',
    'ドリンクジョッキの金言': 'Những câu châm ngôn trên cốc bia',
    '金言ジョッキ': 'Cốc bia châm ngôn',
    '新時代の創業者佐野直史': 'Người sáng lập Shinjidai – Sano Naoshi',
    '豊田スタジアム': 'Sân vận động Toyota',
    '今月誕生日のお客様へ': 'Dành cho khách có sinh nhật trong tháng',
    '新時代の姉妹ブランド': 'Thương hiệu chị em của Shinjidai',
    '現在、お知らせはありません。': 'Hiện chưa có tin tức nào.',
    '新時代店舗一覧': 'Danh sách quán Shinjidai',
    '新時代44店舗一覧': 'Danh sách quán Shinjidai 44',
    '新時代公式Instagram': 'Instagram Shinjidai', '新時代公式Facebook': 'Fanpage Shinjidai', '新時代公式TikTok': 'TikTok Shinjidai',
    '新時代公式Twitter': 'Twitter chính thức của Shinjidai',
    'ファッズChannel': 'Kênh YouTube PHAD\'S',
    '▲「': '▲ “',
    '」': '”',

    // Châm ngôn
    '友達は人生で発見した宝物': 'Bạn bè là kho báu tìm thấy trong cuộc đời',
    '自分には何もないと思うことがどれほど贅沢なことなのか。既に宝物をいっぱい持っていると考えました。':
      'Nghĩ rằng mình chẳng có gì là một sự xa xỉ biết bao. Tôi nhận ra mình đã có rất nhiều kho báu rồi.',
    '人は楽しいところに集まる': 'Con người tụ về nơi vui vẻ',
    '人は集めようとしなくても楽しければ勝手に集まってくると考えました。':
      'Chẳng cần cố gắng thu hút, chỉ cần vui thì mọi người sẽ tự tìm đến.',
    'どうにかなるさ': 'Rồi mọi chuyện sẽ ổn thôi',
    '振り返ってみるとどうにもならなかったことが無いから今があると考えました。':
      'Nhìn lại, chưa có chuyện gì là không vượt qua được – nhờ vậy mới có ngày hôm nay.',
    'いいじゃん今日は新時代に来てるんだから': 'Có sao đâu, hôm nay mình đến Shinjidai mà',
    '新時代に仕事の愚痴を言いに来たんじゃない。楽しみに来たんだと考えました。':
      'Đến Shinjidai không phải để than phiền chuyện công việc, mà là để vui chơi.',
    'みんな同じ生きているんだ': 'Ai cũng đang sống như nhau',
    '自分だけ良ければいいなんて考えてはダメ、みんなで助け合っていかなければいけないと考えました。':
      'Không được nghĩ chỉ cần mình ổn là đủ – mọi người phải cùng nhau giúp đỡ.',
    '夢を語ろう': 'Hãy cùng nói về ước mơ',
    '夢を語っている時が1番楽しく１番かっこよく見えると考えました。':
      'Lúc nói về ước mơ là lúc ta vui nhất và trông ngầu nhất.',
    '深く沈むから高く浮き上がれる': 'Chìm càng sâu, bật càng cao',
    '強い反発を得られた時の方が、高く、より先へ、飛べると考えました。':
      'Khi có lực bật mạnh, ta có thể bay cao hơn và xa hơn.',
    '人生とは挑戦の繰り返しである': 'Cuộc đời là chuỗi thử thách nối tiếp nhau',
    '先が見えない時に先が見えないことこそが正しいことであると考えました。':
      'Khi không nhìn thấy phía trước, chính việc không nhìn thấy ấy mới là điều đúng đắn.',
    '本当の勝負はうまくいかなかった時だ': 'Cuộc đấu thật sự bắt đầu khi mọi việc không suôn sẻ',
    'うまくいっているときは誰でも前進する、うまくいかなかった時こそ前進できる人が勝利すると考えました。':
      'Khi thuận lợi thì ai cũng tiến lên được; người vẫn tiến lên khi gặp khó khăn mới là người chiến thắng.',
    '地道な努力が夢の実現の最短距離': 'Nỗ lực bền bỉ là con đường ngắn nhất đến ước mơ',
    'コツコツ、一歩一歩、これに勝るものはないということを確認しました。':
      'Kiên trì, từng bước một – không gì hơn được điều đó.',
    '納得するまでやったらいいじゃん': 'Cứ làm đến khi thấy hài lòng thì thôi',
    '挑戦にルールは無いと考えました。': 'Thử thách thì không có luật lệ nào cả.',
    '本気になれば知恵が出る 楽をすれば愚痴が出る': 'Nghiêm túc thì nảy ra trí tuệ, dễ dãi thì sinh ra than phiền',
    'ありがとう あなたがいたから みんなそう思ってる': 'Cảm ơn vì đã có bạn – ai cũng nghĩ như vậy',
    '僕の周りにいる人がみんな自信を持ってくれるといいと思いました。':
      'Mong rằng mọi người quanh tôi đều có thêm tự tin.',
    '人は人の役に立つために生まれてきた': 'Con người sinh ra để giúp ích cho người khác',
    'ゴールを見失ったときに考え方の指標としました。': 'Đây là kim chỉ nam mỗi khi tôi lạc mất mục tiêu.',
    '成功も失敗も一時の事 継続こそ勝利': 'Thành công hay thất bại đều chỉ nhất thời, bền bỉ mới là chiến thắng',
    'まだ新時代が2、3店舗しかない頃、書道家でもある新時代の創業者が書いた金言を壁に貼ったところ、':
      'Khi Shinjidai mới chỉ có 2–3 quán, người sáng lập – cũng là một nhà thư pháp – đã dán những câu châm ngôn do mình viết lên tường.',
    'お客様が「これいいね！」って言ってくれたことから、それ以来、全店に貼るようになっていきました。':
      'Khách hàng khen “Hay quá!”, và từ đó những câu này được dán ở tất cả các quán.',
    'やがてジョッキにも記し、今ではSNS等でも反響を頂いております。':
      'Về sau chúng được in lên cả cốc bia, và nay nhận được nhiều phản hồi trên mạng xã hội.',

    // ===== shinjidai_dengushi.html =====
    '伝串開発秘話': 'Câu chuyện phát triển món Dengushi',
    '■特許権侵害': '■ Xâm phạm quyền sáng chế',
    '「伝串（でんぐし）」に関する鶏皮串の調理方法については、新時代の創業者がその特許権（特許第６９４０２９４号・第７１８１３５７号）を有しています。従って、特許権者の許諾なしに、営業上、当該調理方法を使用し、又はその方法により生産した物を販売・譲渡することは、以下の特許権侵害行為にあたります（特許法第６８条、同第２条３項３号、同第１００条等）。特許権侵害が確認された場合、特許権者は侵害者に対して、':
      'Người sáng lập Shinjidai nắm giữ bằng sáng chế (Sáng chế số 6940294 và số 7181357) đối với phương pháp chế biến xiên da gà “Dengushi (伝串)”. Vì vậy, việc sử dụng phương pháp chế biến này cho mục đích kinh doanh, hoặc bán, chuyển nhượng sản phẩm làm ra bằng phương pháp đó mà không có sự cho phép của chủ sở hữu sáng chế, là hành vi xâm phạm quyền sáng chế (Điều 68, Điều 2 khoản 3 mục 3, Điều 100 Luật Sáng chế, v.v.). Khi xác nhận có hành vi xâm phạm, chủ sở hữu sáng chế có thể yêu cầu ',
    '製品の製造・販売の差止め': 'đình chỉ sản xuất và bán sản phẩm',
    '（特許法第１００条１項）、': ' (Điều 100 khoản 1 Luật Sáng chế), ',
    '侵害者が得た利益に基づく損害賠償請求': 'bồi thường thiệt hại dựa trên lợi nhuận mà người vi phạm thu được',
    '（民法第７０９条、特許法第１０２条２項）ができる他、': ' (Điều 709 Bộ luật Dân sự, Điều 102 khoản 2 Luật Sáng chế); ngoài ra người vi phạm còn là ',
    '処罰の対象': 'đối tượng bị xử phạt',
    'となります（特許法第１９６条等）。': ' (Điều 196 Luật Sáng chế, v.v.).',
    '■商標権侵害': '■ Xâm phạm quyền nhãn hiệu',
    '３、４、５段以上に積んだ「揚げ皮串」の写真（ピラミッド状又はこれに類似する形状）は新時代の創業者が著作権を持つ著作物です。従って、看板、メニュー表、ＷＥＢ、ＰＯＰ等において、「揚げ皮串をピラミッド状又はこれに類似する形状に積み上げた写真」の無断利用等は著作権侵害行為（著作権法第２１条、同第２３条、同第２７条等）にあたり、その侵害者には':
      'Ảnh “xiên da gà chiên” xếp chồng từ 3, 4, 5 tầng trở lên (hình kim tự tháp hoặc hình dạng tương tự) là tác phẩm mà người sáng lập Shinjidai giữ quyền tác giả. Vì vậy, việc tự ý sử dụng “ảnh xiên da gà chiên xếp thành hình kim tự tháp hoặc hình dạng tương tự” trên biển hiệu, thực đơn, website, POP, v.v. là hành vi xâm phạm quyền tác giả (Điều 21, 23, 27 Luật Bản quyền, v.v.), và người vi phạm có thể bị ',
    '１０年以下の懲役もしくは１０００万円以下の罰金': 'phạt tù đến 10 năm hoặc phạt tiền đến 10 triệu yên',
    '、又はこれらの併科が科せられることがあります（著作権法第１１９条１項）。さらに、侵害者の所属する法人に対しても、':
      ', hoặc cả hai (Điều 119 khoản 1 Luật Bản quyền). Ngoài ra, pháp nhân mà người vi phạm trực thuộc cũng có thể bị ',
    '３億円以下の罰金': 'phạt tiền đến 300 triệu yên',
    'が科せられることがあります（著作権法第１２４条１項）。': ' (Điều 124 khoản 1 Luật Bản quyền).',
    '■著作権侵害': '■ Xâm phạm quyền tác giả',
    '「伝串（でんぐし）」は特許庁の登録商標であり株式会社ファッズ（新時代の運営会社）がその商標権を有しています。従って、第三者によるこれと同一又は類似の使用は商標権侵害行為（商標法２５条、商標法３７条１項１号）に当たります。商標権侵害者には':
      '“Dengushi (伝串)” là nhãn hiệu đã đăng ký tại Cục Sáng chế Nhật Bản, và Công ty PHAD\'S (công ty vận hành Shinjidai) nắm giữ quyền nhãn hiệu này. Vì vậy, việc bên thứ ba sử dụng tên giống hoặc tương tự là hành vi xâm phạm quyền nhãn hiệu (Điều 25, Điều 37 khoản 1 mục 1 Luật Nhãn hiệu). Người xâm phạm quyền nhãn hiệu có thể bị ',
    '、又はこれらの併科が科せられることがあります（商標法第７８条、同法第７８条の２）。さらに、侵害者の所属する法人に対しても、':
      ', hoặc cả hai (Điều 78 và Điều 78-2 Luật Nhãn hiệu). Ngoài ra, pháp nhân mà người vi phạm trực thuộc cũng có thể bị ',
    'が科せられることがあります（商標法第８２条1項）。': ' (Điều 82 khoản 1 Luật Nhãn hiệu).',
    '■不正競争防止法違反': '■ Vi phạm Luật Phòng chống cạnh tranh không lành mạnh',
    '新時代の「伝串（でんぐし）」（揚げ皮串の外観、ピラミッド盛り、等）は、不正競争防止法２条１項１号の「商品等表示」として保護されているものと解します。同号の違反者には':
      '“Dengushi (伝串)” của Shinjidai (hình dáng xiên da gà chiên, cách bày hình kim tự tháp, v.v.) được hiểu là được bảo hộ như “chỉ dẫn hàng hóa” theo Điều 2 khoản 1 mục 1 Luật Phòng chống cạnh tranh không lành mạnh. Người vi phạm quy định này có thể bị ',
    '５年以下の懲役もしくは５００万円以下の罰金': 'phạt tù đến 5 năm hoặc phạt tiền đến 5 triệu yên',
    '、またはこれらの併科が科せられることがあります（不正競争防止法第２１条２項１号）。さらに、違反者の所属する法人に対しても、':
      ', hoặc cả hai (Điều 21 khoản 2 mục 1 Luật Phòng chống cạnh tranh không lành mạnh). Ngoài ra, pháp nhân mà người vi phạm trực thuộc cũng có thể bị ',
    'が科せられることがあります（不正競争防止法第２２条１項）。': ' (Điều 22 khoản 1 Luật Phòng chống cạnh tranh không lành mạnh).',
    '■損害賠償請求': '■ Yêu cầu bồi thường thiệt hại',
    'いずれの場合においても、当社は、違反者やその法人、又はその疑いのある業者、又は運営に関わった業者に対して、弁護士、弁理士を通じて、販売停止を求めております。その際、当社は、販売開始日まで遡り、以下の通り知的財産の権利侵害を含めた':
      'Trong mọi trường hợp, thông qua luật sư và luật sư sở hữu trí tuệ, công ty chúng tôi yêu cầu ngừng bán đối với người vi phạm, pháp nhân của họ, các doanh nghiệp bị nghi ngờ hoặc các bên tham gia vận hành. Khi đó, công ty có thể truy ngược về ngày bắt đầu bán và ',
    '損害賠償請求をすることができます': 'yêu cầu bồi thường thiệt hại, bao gồm cả thiệt hại do xâm phạm quyền sở hữu trí tuệ',
    '（不正競争防止法第４条、民法第７０９条、同第７１５条、会社法３５０条等）。':
      ' (Điều 4 Luật Phòng chống cạnh tranh không lành mạnh, Điều 709 và 715 Bộ luật Dân sự, Điều 350 Luật Công ty, v.v.).',

    // ===== message.html =====
    '> ファッズ創業者社長『佐野直史』': '> Nhà sáng lập, Chủ tịch PHAD\'S – Sano Naoshi',
    'ファッズの5カ年計画': 'Kế hoạch 5 năm của PHAD\'S',
    'さのなおしとは': 'Sano Naoshi là ai?',
    'もっと知りたい方はこちら': 'Muốn tìm hiểu thêm, xem tại đây',
    'インスタグラム': 'Instagram',
    '社長ブログ': 'Blog của Chủ tịch',
    'メディア': 'Truyền thông',
    'フェイスブック': 'Facebook',
    '【プロサッカー選手から経営者への転身】': '【Từ cầu thủ bóng đá chuyên nghiệp trở thành doanh nhân】',
    '30年以上前の1994年、高校を卒業したさのなおしは”世界一のサッカー大国ブラジルでプロになる”という大きな夢を持って単身ブラジルへ渡りプロ契約を掴み取った。これは日本人サッカー選手が海外に出る先駆けとなり、日本のサッカー界に大きく貢献するブラジル生活5年間だった。':
      'Năm 1994, hơn 30 năm trước, vừa tốt nghiệp cấp ba, Sano Naoshi một mình sang Brazil với ước mơ lớn “trở thành cầu thủ chuyên nghiệp tại cường quốc bóng đá số 1 thế giới” và đã giành được hợp đồng chuyên nghiệp. Đó là bước tiên phong cho cầu thủ Nhật Bản ra nước ngoài thi đấu, và 5 năm ở Brazil ấy đã đóng góp lớn cho bóng đá Nhật Bản.',
    '当時、スラム街の家族から受けた「食を通してのおもてなし」がプロサッカー選手引退後のさのなおしを飲食業界へ導くこととなる。':
      'Khi ấy, “sự hiếu khách qua bữa ăn” mà anh nhận được từ một gia đình ở khu ổ chuột đã dẫn Sano Naoshi đến với ngành ẩm thực sau khi giải nghệ.',
    'ファッズ誕生秘話': 'Câu chuyện ra đời của PHAD\'S',
    'へ': ' »',
    '【200店舗、年商300億円、個人投資総額60億円】': '【200 quán, doanh thu 30 tỷ yên/năm, tổng vốn đầu tư cá nhân 6 tỷ yên】',
    '新時代グループ株式会社ファッズの創業者であり、経営者であり、株主であるさのなおしは、ファッズ株の100%を所有しており、2025年現在、200店舗、年商300億円。これまでの出店投資総額60億円はさのなおし個人が負担。ファンド、キャピタル等の外部投資家は入っておらず、新時代グループは名実ともにさのなおしグループと言える。現在、「1000の街を元気にする(1000店舗)」道半ばである。':
      'Sano Naoshi là người sáng lập, người điều hành và cổ đông của Công ty PHAD\'S (tập đoàn Shinjidai), sở hữu 100% cổ phần. Tính đến năm 2025, tập đoàn có 200 quán với doanh thu 30 tỷ yên/năm. Toàn bộ 6 tỷ yên vốn đầu tư mở quán từ trước đến nay đều do cá nhân Sano Naoshi chi trả. Không có nhà đầu tư bên ngoài như quỹ hay công ty vốn, nên tập đoàn Shinjidai đúng là tập đoàn của Sano Naoshi cả trên danh nghĩa lẫn thực tế. Hiện tại, mục tiêu “làm sôi động 1000 thành phố (1000 quán)” mới đi được nửa chặng đường.',
    '【“経営センス”勝つためのリーダー】': '【“Tư duy kinh doanh” – Người lãnh đạo để chiến thắng】',
    'コロナ禍において国全体が営業を自粛する中、1人でも喜んでくれるお客様がいるのであればと営業を継続し、2年間で70店舗の新規出店を実現させたのはさのなおし本人。特に注目すべきは、秋葉原の隣接する2つの物件にどちらにも新時代を出店した逸話だ。隣同士の2物件、家賃は650万円/月と高額であり、更に2等立地と条件は悪い。常識ある経営者ならここに客単価2000円の飲食店を出店する判断には至らない。役員会でも出席者の大半がこの出店に猛反対する中、さのなおしはそれらの役員を解任し、自ら陣頭指揮をとってこの2物件にどちらも新時代を出店。非常識な感覚である。しかし、この秋葉原の新時代2店舗が年商10億円を生み出すモンスター店舗となった。さのなおしはそれを予見していた。':
      'Trong đại dịch COVID-19, khi cả nước tạm ngừng kinh doanh, Sano Naoshi vẫn mở cửa vì “chỉ cần còn một vị khách vui lòng”, và chính ông đã mở thêm 70 quán mới trong 2 năm. Đáng chú ý nhất là giai thoại ông mở Shinjidai ở cả hai mặt bằng sát nhau tại Akihabara. Hai mặt bằng cạnh nhau có tiền thuê lên tới 6,5 triệu yên/tháng, lại chỉ là vị trí hạng hai. Một nhà quản lý bình thường sẽ không quyết định mở quán ăn với mức chi tiêu 2.000 yên/khách ở đó. Khi phần lớn thành viên ban lãnh đạo phản đối kịch liệt, Sano Naoshi đã bãi nhiệm họ, tự mình chỉ huy và mở Shinjidai ở cả hai mặt bằng – một cảm quan khác thường. Thế nhưng, hai quán Shinjidai ở Akihabara này đã trở thành những “quán quái vật” với doanh thu 1 tỷ yên/năm. Sano Naoshi đã nhìn thấy trước điều đó.',
    '更に、新時代グループは創業からこの19年、全ての出店をさのなおしが承認し、業績不振で撤退した店舗は一つもない。':
      'Hơn nữa, trong 19 năm kể từ khi thành lập, mọi quán mới của tập đoàn Shinjidai đều do Sano Naoshi phê duyệt, và chưa có quán nào phải đóng cửa vì kinh doanh kém.',
    '【業態開発の神と言われる】': '【Được gọi là “thần phát triển mô hình kinh doanh”】',
    '伝串の「新時代」、伝串の「新時代44」、塩焼鳥の「鳥ぶら」、鴨料理の「とんぺら屋」、タイ政府認定タイ料理レストランの「スコンター」と5つのブランドを立ち上げ全てヒットさせている。':
      'Ông đã lập ra 5 thương hiệu và tất cả đều thành công: “Shinjidai” và “Shinjidai 44” với món Dengushi, “Toribura” với gà nướng muối, “Tonperaya” với các món vịt, và “Sukhontha” – nhà hàng Thái được Chính phủ Thái Lan chứng nhận.',
    '【外食からサッカーまで日本を席巻】': '【Làm mưa làm gió ở Nhật Bản, từ ngành ẩm thực đến bóng đá】',
    'さのなおしは、全国に200店舗を展開する外食チェーン「新時代グループ」を率いる株式会社ファッズの代表取締役社長である。元プロサッカー選手という経歴を持ちながら、引退後、飲食業界に挑戦。居酒屋や焼鳥店、タイ料理店などを展開し、わずか十数年で売上300億円を超える巨大グループを築き上げる。2023年には「外食アワード」を受賞し、まさに“プロスポーツからのセカンドキャリア成功例”としても各界から注目を集めている。':
      'Sano Naoshi là Giám đốc đại diện của Công ty PHAD\'S, đơn vị dẫn dắt chuỗi nhà hàng “tập đoàn Shinjidai” với 200 quán trên toàn quốc. Từng là cầu thủ bóng đá chuyên nghiệp, sau khi giải nghệ ông thử sức với ngành ẩm thực, mở các quán izakaya, quán yakitori, nhà hàng Thái… và chỉ trong hơn mười năm đã xây dựng một tập đoàn lớn với doanh thu trên 30 tỷ yên. Năm 2023, ông nhận giải “Gaishoku Award” (Giải thưởng ngành ẩm thực) và được nhiều giới chú ý như một “hình mẫu thành công trong sự nghiệp thứ hai sau thể thao chuyên nghiệp”.',
    'また、小学生400チームが出場する全国最大級のサッカー大会を主催し、スポーツ振興にも尽力。キングカズこと三浦知良選手のユニフォームスポンサーに1億円で名乗りを上げるなど、サッカー界を何度も賑わせてきた。':
      'Ông còn tổ chức một trong những giải bóng đá lớn nhất Nhật Bản với 400 đội học sinh tiểu học tham gia, góp sức phát triển thể thao, và nhiều lần gây chú ý trong làng bóng đá – chẳng hạn như đề nghị tài trợ áo đấu 100 triệu yên cho cầu thủ Miura Kazuyoshi, “King Kazu”.',
    'さらに最近では、名古屋駅前に黒漆の8階建てビルを構えるなど、不動産業界でも話題に。個人名「さのなおし」を登録商標として取得し、特許庁に認められるなどビジネスとブランディングの新たな在り方を体現。まさに、異業種を越境しながら価値を創り出す、唯一無二の事業家である。':
      'Gần đây, ông còn gây chú ý trong ngành bất động sản với tòa nhà 8 tầng sơn mài đen trước ga Nagoya. Ông đã đăng ký tên cá nhân “Sano Naoshi” làm nhãn hiệu và được Cục Sáng chế công nhận, thể hiện một cách làm kinh doanh và xây dựng thương hiệu mới. Ông thực sự là một doanh nhân có một không hai, tạo ra giá trị khi vượt qua ranh giới giữa các ngành.',

    // ===== shop_search (店舗一覧) =====
    '予約・店舗検索': 'Đặt chỗ & Tìm quán',
    '> 予約・店舗検索': '> Đặt chỗ & Tìm quán',
    'ブランド紹介': 'Giới thiệu thương hiệu',
    '新時代 / 新時代 44': 'Shinjidai / Shinjidai 44',
    '生串打ち 塩焼鳥 鳥ぶら': 'Toribura – Gà nướng muối xiên tươi',
    'タイ王国商務省認定レストラン スコンター': 'Sukhontha – Nhà hàng được Bộ Thương mại Thái Lan chứng nhận',
    'とんぺら屋': 'Tonperaya',
    '鳥ぶら': 'Toribura',
    'スコンター': 'Sukhontha',
    '企業情報': 'Thông tin công ty',
    '社長（ファッズグループ創業者）': 'Chủ tịch (Nhà sáng lập tập đoàn PHAD\'S)',
    'ファッズ誕生の軌跡': 'Hành trình ra đời của PHAD\'S',
    'ニュース': 'Tin tức',
    '全国少年少女サッカー大会『さのなおし杯』': 'Giải bóng đá thiếu niên toàn quốc “Cúp Sano Naoshi”',
    'フランチャイズ加盟店募集': 'Tuyển đối tác nhượng quyền',
    'お問い合わせ': 'Liên hệ',
    '採用情報はこちら': 'Thông tin tuyển dụng',
    '物件情報はこちら': 'Thông tin mặt bằng',
    '外食アワード受賞': 'Đoạt giải Gaishoku Award',
    '創業者社長佐野直史': 'Nhà sáng lập, Chủ tịch Sano Naoshi',
    'レジェンドマッチ開催': 'Tổ chức Legend Match',
    '業態を選んでください': 'Chọn thương hiệu',
    'エリアを選んでください。': 'Chọn khu vực',
    '全ての都道府県': 'Tất cả tỉnh/thành',
    '検 索': 'Tìm kiếm',
    '検索結果：': 'Kết quả tìm kiếm:',
    'の店舗一覧': '– danh sách quán',
    '住所': 'Địa chỉ',
    '営業時間': 'Giờ mở cửa',
    '駐車場': 'Bãi đỗ xe',
    '予約はこちら': 'Đặt chỗ',
    '詳細はこちら': 'Xem chi tiết',
    'JavascriptがOFFのため正しく表示されない可能性があります。': 'JavaScript đang tắt nên trang có thể hiển thị không đúng.',
    // Giờ mở cửa / bãi đỗ xe đặc biệt
    '24時間営業': 'Mở cửa 24 giờ',
    '施設内共有駐車場あり': 'Có bãi đỗ xe chung trong tòa nhà',
    '12月16日から土、日のみ': 'Từ 16/12: chỉ T7, CN',
    '31日～1月3日': '31/12 – 3/1',
    '12月31日～1月3日': '31/12 – 3/1',
    '12月12日～31日': '12/12 – 31/12'
  };

  // 47 tỉnh/thành
  var PREF = { '北海道': 'Hokkaido', '青森県': 'Aomori', '岩手県': 'Iwate', '宮城県': 'Miyagi', '秋田県': 'Akita', '山形県': 'Yamagata', '福島県': 'Fukushima', '茨城県': 'Ibaraki', '栃木県': 'Tochigi', '群馬県': 'Gunma', '埼玉県': 'Saitama', '千葉県': 'Chiba', '東京都': 'Tokyo', '神奈川県': 'Kanagawa', '新潟県': 'Niigata', '富山県': 'Toyama', '石川県': 'Ishikawa', '福井県': 'Fukui', '山梨県': 'Yamanashi', '長野県': 'Nagano', '岐阜県': 'Gifu', '静岡県': 'Shizuoka', '愛知県': 'Aichi', '三重県': 'Mie', '滋賀県': 'Shiga', '京都府': 'Kyoto', '大阪府': 'Osaka', '兵庫県': 'Hyogo', '奈良県': 'Nara', '和歌山県': 'Wakayama', '鳥取県': 'Tottori', '島根県': 'Shimane', '岡山県': 'Okayama', '広島県': 'Hiroshima', '山口県': 'Yamaguchi', '徳島県': 'Tokushima', '香川県': 'Kagawa', '愛媛県': 'Ehime', '高知県': 'Kochi', '福岡県': 'Fukuoka', '佐賀県': 'Saga', '長崎県': 'Nagasaki', '熊本県': 'Kumamoto', '大分県': 'Oita', '宮崎県': 'Miyazaki', '鹿児島県': 'Kagoshima', '沖縄県': 'Okinawa' };
  for (var k in PREF) VI[k] = PREF[k];
  // Từ điển cho các trang công ty và blog (assets/js/i18n-dict.js, nạp trước file này)
  var EXTRA = window.I18N_VI_EXTRA || {};
  for (var e in EXTRA) if (VI[e] == null) VI[e] = EXTRA[e];

  // Ảnh có chữ tiếng Nhật: chú thích tiếng Việt theo đúng chữ in trên ảnh
  // (alt gốc của trang không còn khớp với ảnh nên không dùng alt ở đây). Khóa = tên file ảnh.
  var CAPTIONS = {
    // ảnh tiêu đề mục (nền đỏ)
    'bana-06.png': ['head', 'Quán khởi nguồn của món xiên da gà chiên'],
    'bana-03.png': ['head', 'Những món chính ra đời tại Shinjidai'],
    'bana-07.png': ['head', 'Những câu châm ngôn trên cốc bia'],
    'bana-04.png': ['head', 'Người sáng lập tập đoàn Shinjidai – Sano Naoshi'],
    'bana-05.png': ['head', 'Thương hiệu chị em của Shinjidai'],
    // ảnh món ăn (nền tối)
    'dish01.jpg': ['photo', 'Tháp Dengushi 36 xiên – nhãn hiệu đã đăng ký'],
    'dish02.jpg': ['photo', 'Được yêu thích số 1: Doru-yaki nướng lửa than'],
    'dish03.jpg': ['photo', 'Được yêu thích số 2: Princess-yaki – lườn gà (harami) trắng ngần'],
    'dish04.jpg': ['photo', 'Được yêu thích số 3: “Món quà của thiên nhiên” – salad khoai tây'],
    'dish05.jpg': ['photo', 'Sashimi cuống rong biển tự nhiên vùng Sanriku – ủng hộ tái thiết'],
    'dish06.jpg': ['photo', 'Nấm đùi gà Nagano xào bơ'],
    'dish07.jpg': ['photo', 'Gà chiên karaage – hương vị không đổi từ ngày thành lập'],
    'dish08.jpg': ['photo', 'Khoai tây chiên của Shinjidai – giòn lạ, vị khác hẳn!'],
    'dish09.jpg': ['photo', 'Isobe-age thơm mùi rong biển xanh (aonori)'],
    'menu-bana-07.jpg': ['photo', 'Chuỗi quán toàn quốc đầu tiên ở Nhật phục vụ gà nội địa vô khuẩn'],
    'menu-bana-08.jpg': ['photo', 'Chuỗi quán toàn quốc đầu tiên ở Nhật bán bia giá 190 yên'],
    'menu-bana-09.jpg': ['photo', 'Chuỗi quán toàn quốc đầu tiên ở Nhật bán highball giá 150 yên']
  };

  // ---------- Dịch giờ mở cửa / bãi đỗ xe theo quy tắc ----------
  var DAY = { '月': 'T2', '火': 'T3', '水': 'T4', '木': 'T5', '金': 'T6', '土': 'T7', '日': 'CN' };
  function translateHours(s) {
    if (VI[s]) return VI[s];
    var t = s
      .replace(/(\d+)月(\d+)日/g, '$2/$1')
      .replace(/(\d+)時/g, '$1h')
      .replace(/翌\s*([\d:：h]+)/g, '$1 (hôm sau)')
      .replace(/(\d+)台/g, '$1 chỗ')
      .replace(/祝前日|祝前/g, '‹trước ngày lễ›')
      .replace(/祝日|祝/g, '‹ngày lễ›')
      .replace(/平日/g, '‹ngày thường›')
      .replace(/毎日/g, '‹Hằng ngày›')
      .replace(/終日/g, '‹Cả ngày›')
      .replace(/([月火水木金土日])曜/g, '$1')
      .replace(/[月火水木金土日]/g, function (c) { return '‹' + DAY[c] + '›'; })
      .replace(/なし|無し/g, 'Không')
      .replace(/あり/g, 'Có')
      .replace(/通常/g, 'Thông thường')
      .replace(/›\s*[、・•,，]?\s*‹/g, ', ')
      .replace(/[‹›]/g, '')
      .replace(/\s*・\s*/g, ', ')
      .replace(/：/g, ':')
      .replace(/（/g, ' (').replace(/）/g, ')')
      .replace(/^\s+|\s+$/g, '');
    if (/[\u3040-\u30ff\u3400-\u9fff]/.test(t)) return null;  // còn chữ Nhật thì giữ nguyên bản gốc
    return t.charAt(0).toUpperCase() + t.slice(1);
  }

  function translate(text, el) {
    var key = text.replace(/\s+/g, ' ').trim();
    if (!key) return null;
    if (VI[key] != null) return VI[key];
    var m = key.match(/^「(.+)」$/);                                // alt của châm ngôn: 「...」
    if (m && VI[m[1]]) return '“' + VI[m[1]] + '”';
    m = key.match(/^(\d+)件（(\d+)件-(\d+)件）$/);                   // 174件（1件-174件）
    if (m) return m[1] + ' quán (' + m[2] + '–' + m[3] + ')';
    if (/[（(]休業中[)）]|リニューアルオープン/.test(key))            // tên quán có ghi chú
      return key.replace(/[（(]休業中[)）]/, ' (Tạm nghỉ)').replace(/[（(](\d+)月(\d+)日リニューアルオープン[)）]/, ' (Khai trương lại $2/$1)');
    if (el && el.closest) {
      var box = el.closest('.item-container');
      var ttl = box && box.querySelector('.item-ttl');
      if (ttl && /営業時間|駐車場|Giờ mở cửa|Bãi đỗ xe/.test(ttl.getAttribute('data-ja') || ttl.textContent)) return translateHours(key);
    }
    // Câu có emoji ở đầu hoặc cuối (◾️, 📢, 🔥…): tra phần chữ ở giữa rồi giữ nguyên emoji
    var EMO = '(?:[\\u203c\\u2049\\u2190-\\u2bff\\ufe0f\\u200d ]|[\\ud83c-\\ud83e][\\udc00-\\udfff])+';
    var head = (key.match(new RegExp('^' + EMO)) || [''])[0];
    var tail = (key.slice(head.length).match(new RegExp(EMO + '$')) || [''])[0];
    if ((head || tail) && head.length + tail.length < key.length) {
      var mid = translate(key.slice(head.length, key.length - tail.length), el);
      if (mid != null) return head + mid + tail;
    }
    return translatePattern(key);
  }

  // ---------- Các mẫu lặp lại trên trang công ty / blog ----------
  function translatePattern(key) {
    var m;
    if ((m = key.match(/^ページ (\d+)$/))) return 'Trang ' + m[1];
    if ((m = key.match(/^(\d{4})年(\d{1,2})月(\d{1,2})日$/))) return m[3] + '/' + m[2] + '/' + m[1];
    if ((m = key.match(/^(\d{4})年(\d{1,2})月$/))) return 'Tháng ' + m[2] + '/' + m[1];
    if ((m = key.match(/^(\d{4})年$/))) return 'Năm ' + m[1];
    if ((m = key.match(/^(\d{1,2})月$/))) return 'Tháng ' + m[1];
    if ((m = key.match(/^Go to (?:the )?(.+?)( category)?( archives)?\.$/))) {   // title của breadcrumb
      var inner = translate(m[1]);
      return inner == null ? null : 'Đến ' + (m[3] ? 'lưu trữ ' : '') + inner;
    }
    // Tiêu đề kiểu "Bài viết | Tháng | Công ty" hay "Công ty » Bài viết": dịch từng đoạn
    if (/[|»]/.test(key)) {
      var hit = false;
      var parts = key.split(/(\s*[|»]\s*)/).map(function (p, i) {
        if (i % 2 || !p) return p;
        var t = translate(p);
        if (t != null) { hit = true; return t; }
        return p;
      });
      return hit ? parts.join('') : null;
    }
    return null;
  }

  // ---------- Ảnh có chữ: bản tiếng Việt nằm ở img-vi/<cùng đường dẫn> ----------
  var IMG_VI = [
    'img/shinjidai/bana-06.png',
    'img/shinjidai/bana-03.png',
    'img/shinjidai/bana-07.png',
    'img/shinjidai2/bana-04.png',
    'img/shinjidai/bana-05.png',
    'img/shinjidai/main-logo.png',
    'img/shinjidai/main-00pc.jpg',
    'img/shinjidai/main-04pc.jpg',
    'img/shinjidai/main-05pc.jpg',
    'img/shinjidai/footbana-01.png',
    'img/shinjidai/main-00sp.jpg',
    'img/shinjidai/main-04sp.jpg',
    'img/shinjidai/main-05sp.jpg',
    'img/shinjidai/footbana-02.png',
    'img/shinjidai/menu-bana-07.jpg',
    'img/shinjidai/menu-bana-08.jpg',
    'img/shinjidai/menu-bana-09.jpg',
    'img/shinjidai2/dish01.jpg',
    'img/shinjidai2/dish02.jpg',
    'img/shinjidai2/dish03.jpg',
    'img/shinjidai2/dish04.jpg',
    'img/shinjidai2/dish05.jpg',
    'img/shinjidai2/dish06.jpg',
    'img/shinjidai2/dish07.jpg',
    'img/shinjidai2/dish08.jpg',
    'img/shinjidai2/dish09.jpg',
    'img/shinjidai/birthday_bana_pc.png',
    'img/shinjidai/birthday_bana_sp.png',
    'img/dengushi/dengushi-bg-pc8.jpg',
    'img/dengushi/dengushi-bg-sp8.jpg',
    'img/dengushi/dengushi-bg-pc10b.jpg',
    'img/dengushi/dengushi-bg-sp10b.jpg',
    'img/dengushi/dengushi-bg2.jpg',
    'img/dengushi/dengushi-bg-pc11b.jpg',
    'img/dengushi/dengushi-bg-sp7b.jpg',
    'img/dengushi/dengushi-bg1.jpg',
    'img/dengushi/dengushi_youtube9H.png',
    'img/dengushi/dengushi_youtube12.png',
    'img/shinjidai2/dengushi_mohou11.png',
    'img/ceo/message-bg-sp3.jpg'
  ];
  // Ảnh nền CSS có chữ: [bộ chọn, đường dẫn ảnh gốc] -> bản tiếng Việt ở img-vi/
  var BG_VI = [];   // ví dụ: [['#top .u-mainv', 'assets/images/top/p_mainv.jpg']]
  var bgStyle = document.createElement('style');
  bgStyle.className = 'i18n-vi-bg';
  bgStyle.textContent = BG_VI.map(function (b) { return b[0] + '{background-image:url("' + SITE_ROOT + 'img-vi/' + b[1] + '") !important}'; }).join('');
  var swaps = [];   // [img, src gốc, src tiếng Việt]
  function collectImages() {
    document.querySelectorAll('img').forEach(function (img) {
      var src = img.getAttribute('src') || '';
      var m = src.match(/^((?:\.\.\/)*)(.*)$/);
      if (IMG_VI.indexOf(m[2]) < 0) return;
      swaps.push([img, src, m[1] + 'img-vi/' + m[2]]);
    });
  }

  // ---------- Áp dụng ----------
  var textOrig = new Map();   // text node -> chữ gốc
  var attrOrig = [];          // [el, attr, value]
  var titleOrig = document.title;
  var htmlLangOrig = document.documentElement.getAttribute('lang') || 'ja';

  function collect() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = w.nextNode())) {
      var p = n.parentNode;
      if (!p || /^(SCRIPT|STYLE)$/.test(p.nodeName) || (p.closest && p.closest('.i18n-switch'))) continue;
      if (!/[\u3000-\u30ff\u3400-\u9fff\uff00-\uffef]/.test(n.nodeValue)) continue;
      if (translate(n.nodeValue, p) != null) textOrig.set(n, n.nodeValue);
    }
    var els = document.querySelectorAll('[alt],[title],[placeholder]');
    for (var i = 0; i < els.length; i++) ['alt', 'title', 'placeholder'].forEach(function (a) {
      var v = els[i].getAttribute(a);
      if (v && translate(v) != null) attrOrig.push([els[i], a, v]);
    });
  }

  var caps = [];   // [img] — ảnh có alt tiếng Việt viết theo nội dung ảnh
  function addCaptions() {
    document.querySelectorAll('#contents img').forEach(function (img) {
      var src = img.getAttribute('src') || '';
      if (!/(^|\/)img\/shinjidai2?\//.test(src)) return;   // chỉ ảnh của trang Shinjidai (trang khác có ảnh trùng tên)
      var file = src.split('/').pop();
      var c = CAPTIONS[file];
      if (!c) return;
      caps.push([img]);
      // alt tiếng Việt lấy theo nội dung ảnh (alt gốc của trang không khớp ảnh)
      attrOrig = attrOrig.filter(function (r) { return !(r[0] === img && r[1] === 'alt'); });
      img.setAttribute('data-alt-vi', c[1]);
      img.setAttribute('data-alt-ja', img.getAttribute('alt') || '');
    });
  }
  function lead(s) { return (s.match(/^\s*/) || [''])[0]; }
  function trail(s) { return (s.match(/\s*$/) || [''])[0]; }

  // Phông tiếng Nhật (Meiryo, Noto Sans JP, Hiragino…) xếp dấu tiếng Việt bị lệch. Khi ở tiếng Việt,
  // chữ Latin/có dấu dùng phông hệ thống hỗ trợ tiếng Việt; chữ Nhật vẫn rơi về phông gốc.
  var viFont = document.createElement('style');
  viFont.className = 'i18n-vi-font';
  (function () {
    var range = 'U+0000-024F, U+0300-036F, U+1E00-1EFF, U+2000-206F, U+20AB';
    var fams = { sans: ['Noto Sans JP', 'メイリオ', 'Meiryo', 'Hiragino Kaku Gothic ProN', 'Hiragino Kaku Gothic Pro',
                        'ヒラギノ角ゴ Pro', 'ヒラギノ角ゴ ProN W3', 'Hiragino Sans', 'ＭＳ Ｐゴシック', 'MS PGothic', 'Yu Gothic', '游ゴシック'],
                 serif: ['Hiragino Mincho ProN', 'ヒラギノ明朝 ProN W3', 'HG明朝E', 'ＭＳ Ｐ明朝', 'ＭＳ 明朝', 'Yu Mincho', '游明朝'] };
    var src = { sans: { 400: 'local("Segoe UI"), local("SegoeUI"), local("Helvetica Neue"), local("Roboto"), local("Arial"), local("ArialMT")',
                        700: 'local("Segoe UI Bold"), local("SegoeUI-Bold"), local("Helvetica Neue Bold"), local("Roboto Bold"), local("Arial Bold"), local("Arial-BoldMT")' },
                serif: { 400: 'local("Times New Roman"), local("TimesNewRomanPSMT"), local("Noto Serif"), local("Georgia")',
                         700: 'local("Times New Roman Bold"), local("TimesNewRomanPS-BoldMT"), local("Noto Serif Bold"), local("Georgia Bold")' } };
    var css = '';
    ['sans', 'serif'].forEach(function (kind) {
      fams[kind].forEach(function (f) {
        [400, 700].forEach(function (w) {
          css += '@font-face{font-family:"' + f + '";src:' + src[kind][w] + ';font-weight:' + (w === 400 ? '100 500' : '600 900') + ';unicode-range:' + range + '}';
        });
      });
    });
    viFont.textContent = css;
  })();

  function apply(lang) {
    var vi = lang === 'vi';
    [viFont, bgStyle].forEach(function (st) { if (vi) document.head.appendChild(st); else if (st.parentNode) st.parentNode.removeChild(st); });
    textOrig.forEach(function (orig, node) {
      node.nodeValue = vi ? lead(orig) + translate(orig, node.parentNode) + trail(orig) : orig;
    });
    attrOrig.forEach(function (r) { r[0].setAttribute(r[1], vi ? translate(r[2]) : r[2]); });
    caps.forEach(function (p) { p[0].setAttribute('alt', p[0].getAttribute(vi ? 'data-alt-vi' : 'data-alt-ja')); });
    swaps.forEach(function (w) { w[0].setAttribute('src', vi ? w[2] : w[1]); });
    document.title = vi ? (translate(titleOrig) || titleOrig) : titleOrig;
    document.documentElement.setAttribute('lang', vi ? 'vi' : htmlLangOrig);
    document.documentElement.classList.toggle('lang-vi', vi);
    // nhãn của ô chọn khu vực được JS của trang tạo từ option đang chọn
    document.querySelectorAll('.js-select').forEach(function (sel) {
      var lab = sel.parentNode.querySelector('.js-select-label');
      if (lab && sel.selectedIndex >= 0) lab.textContent = sel.options[sel.selectedIndex].text;
    });
    document.querySelectorAll('.i18n-switch button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang ? 'true' : 'false');
    });
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }

  function addSwitch() {
    var css = document.createElement('style');
    css.textContent =
      '.i18n-switch{position:fixed;right:12px;top:6px;z-index:2147483000;display:flex;border-radius:999px;overflow:hidden;' +
      'box-shadow:0 2px 10px rgba(0,0,0,.3);background:#fff;padding:3px;gap:2px}' +
      '.i18n-switch button{all:unset;cursor:pointer;display:flex;padding:5px 8px;border-radius:999px;background:#fff}' +
      '.i18n-switch svg{display:block;width:26px;height:17px;border-radius:2px;box-shadow:0 0 0 1px rgba(0,0,0,.18);' +
      'opacity:.55;filter:grayscale(.5);transition:opacity .15s,filter .15s}' +
      '.i18n-switch button:hover svg{opacity:.8;filter:none}' +
      '.i18n-switch button[aria-pressed="true"]{background:#ececec}' +
      '.i18n-switch button[aria-pressed="true"] svg{opacity:1;filter:none}' +
      '.i18n-switch button:focus-visible{outline:2px solid #000;outline-offset:-2px}' +
      // trang 店舗一覧: nhãn & nút tiếng Việt dài hơn tiếng Nhật
      'html.lang-vi .item-ttl{white-space:nowrap;flex-shrink:0;letter-spacing:0;font-size:12px;text-align:center}' +
      'html.lang-vi .item-ttl.length-long{min-width:80px}' +
      'html.lang-vi .m-btn-common{letter-spacing:.5px;white-space:nowrap}';
    document.head.appendChild(css);
    var box = document.createElement('div');
    box.className = 'i18n-switch';
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', 'Language / 言語 / Ngôn ngữ');
    // cờ vẽ bằng SVG (emoji cờ không hiển thị trên Windows)
    var FLAG = {
      ja: '<rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="6" fill="#bc002d"/>',
      vi: '<rect width="30" height="20" fill="#da251d"/><polygon fill="#ff0" points="15,4 16.35,8.15 20.71,8.15 ' +
        '17.18,10.71 18.53,14.85 15,12.29 11.47,14.85 12.82,10.71 9.29,8.15 13.65,8.15"/>'
    };
    [['ja', '日本語'], ['vi', 'Tiếng Việt']].forEach(function (o) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('data-lang', o[0]);
      b.setAttribute('lang', o[0]);
      b.setAttribute('aria-label', o[1]);
      b.title = o[1];
      b.innerHTML = '<svg viewBox="0 0 30 20" aria-hidden="true">' + FLAG[o[0]] + '</svg>';
      b.addEventListener('click', function () { apply(o[0]); });
      box.appendChild(b);
    });
    // có thanh menu chung thì đặt nút vào trong thanh menu
    var slot = document.querySelector("#sj-header .sj-lang");
    if (slot) { slot.appendChild(box); return; }
    document.body.appendChild(box);
    placeSwitch(box);
    window.addEventListener('load', function () {
      placeSwitch(box);
      setTimeout(function () { placeSwitch(box); }, 3000); // trang chủ có màn hình mở đầu
    });
    var rt;
    window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { placeSwitch(box); }, 150); });
  }

  // Đặt nút ở góc phải trên; nếu ở đó có logo / nút / link của trang thì lùi sang trái chúng.
  function placeSwitch(box) {
    if (window.scrollY > 0) return; // chỉ đo khi đang ở đầu trang
    var gap = 12, W = document.documentElement.clientWidth;
    box.style.right = gap + 'px';
    for (var n = 0; n < 4; n++) {
      var s = box.getBoundingClientRect(), minLeft = Infinity;
      document.querySelectorAll('img,a,button,svg,input,[class*="logo"]').forEach(function (el) {
        if (box.contains(el) || (el.closest && el.closest('#sj-header'))) return; // thanh menu trên cùng đã chừa chỗ
        var r = el.getBoundingClientRect();
        if (r.width < 4 || r.height < 4 || r.width > W / 2) return;
        if (r.right <= s.left || r.left >= s.right || r.bottom <= s.top || r.top >= s.bottom) return;
        var cs = getComputedStyle(el);
        if (cs.visibility === 'hidden' || +cs.opacity === 0) return;
        if (r.left < minLeft) minLeft = r.left;
      });
      if (minLeft === Infinity) return;
      box.style.right = Math.ceil(W - minLeft + 8) + 'px';
    }
  }

  function init() {
    // ghi nhớ nhãn gốc để nhận diện ô "giờ mở cửa" cả khi đã dịch
    document.querySelectorAll('.item-ttl').forEach(function (t) { t.setAttribute('data-ja', t.textContent); });
    collect();
    addCaptions();
    collectImages();
    addSwitch();
    var q = (location.search.match(/[?&]lang=(ja|vi)\b/) || [])[1];
    var saved = null;
    try { saved = localStorage.getItem('lang'); } catch (e) {}
    apply(q || saved || 'vi');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
