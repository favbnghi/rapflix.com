// =====================================================================
//  movies.js  –  DANH SÁCH PHIM (chỉ cần sửa file này khi thêm phim)
//
//  CÁCH THÊM PHIM: tìm dòng "THÊM PHIM MỚI" bên dưới, dán khối phim { ... },
//  vào ngay dưới dòng đó. Nhớ có dấu phẩy sau dấu } của khối.
//
//  "yt"      : link hoặc mã video YouTube của phim đầy đủ (mã luôn đúng 11 ký tự,
//              nằm ngay sau youtu.be/ hoặc v=, TRƯỚC dấu ? hay &si=)
//  "trailer" , "teaser": link hoặc mã video trailer, teaser (tùy chọn)
//  "hero: true"        : đặt phim làm ảnh bìa lớn ở trang chủ (chỉ một phim)
//  Phim đầu tiên có video sẽ làm ảnh bìa nếu không phim nào có hero.
// =====================================================================
const MOVIES = [
  // >>> THÊM PHIM MỚI: dán khối phim { ... }, vào NGAY DƯỚI dòng này (nhớ có dấu phẩy sau dấu }) <<<
  {
    hero: true, yt: "Y-rmzh0PI3c", title: "Cosmos Laundromat: First Cycle", year: 2015, min: 12, genre: "Hoạt hình, Khoa học viễn tưởng, Hài kịch đen",
    desc: "Franck, một chú cừu buồn chán, gặp một người bán hàng kỳ lạ và được đề nghị những cuộc đời khác để thử.",
    credit: "“Cosmos Laundromat” © Blender Foundation, studio.blender.org, CC BY 4.0"
  },
  {
    trailer: "0HwDE0HXbqc", teaser: "yBUI5HEu8NQ", title: "Love Untangled", year: 2025, min: 119, genre: "Tình cảm, Hài hước, Hài lãng mạn",
    desc: "Một thiếu niên đang yêu lên kế hoạch chinh phục chàng trai được ngưỡng mộ nhất trường bằng cách thay đổi mái tóc xoăn thành thẳng — cho đến khi một học sinh mới chuyển đến làm thay đổi mọi thứ.",
    credit: "“Love Untangled” © Netflix."
  },
  {
    yt: "eRsGyueVLvQ", title: "Sintel", year: 2010, min: 15, genre: "Giả tưởng, Phiêu lưu, Chính kịch",
    desc: "Một cô gái đơn độc lên đường tìm lại con rồng nhỏ mà cô từng cứu và nuôi nấng. Hành trình dẫn cô đến những vùng đất xa xôi và một sự thật đau lòng.",
    credit: "“Sintel” © Blender Foundation, studio.blender.org, CC BY 3.0"
  },
  {
    yt: "aqz-KE-bpKQ", title: "Big Buck Bunny", year: 2008, min: 10, genre: "Hoạt hình, Hài hước, Gia đình",
    desc: "Chú thỏ khổng lồ hiền lành bị ba con gặm nhấm tinh nghịch chọc phá. Khi chúng đi quá xa, chú quyết định dạy cho chúng một bài học.",
    credit: "“Big Buck Bunny” © Blender Foundation, studio.blender.org, CC BY 3.0"
  },
  {
    yt: "R6MlUcmOul8", title: "Tears of Steel", year: 2012, min: 12, genre: "Khoa học viễn tưởng, Hành động, Chính kịch",
    desc: "Một nhóm chiến binh và nhà khoa học tại Amsterdam cố gắng cứu thế giới khỏi đội quân robot bằng cách quay ngược về quá khứ.",
    credit: "“Tears of Steel” © Blender Foundation, studio.blender.org, CC BY 3.0"
  },
  {
    yt: "OHOpb2fS-cM", title: "Tears of Steel - 4k version", year: 2013, min: 12, genre: "Khoa học viễn tưởng, Hành động, Chính kịch",
    desc: "Một nhóm chiến binh và nhà khoa học tại Amsterdam cố gắng cứu thế giới khỏi đội quân robot bằng cách quay ngược về quá khứ.",
    credit: "“Tears of Steel - 4k version (in HD)” © Blender Foundation, studio.blender.org, CC BY 3.0"
  },
  {
    yt: "TLkA0RELQ1g", title: "Elephants Dream", year: 2006, min: 11, genre: "Khoa học viễn tưởng, Hoạt hình",
    desc: "Hai nhân vật Proog và Emo khám phá một cỗ máy khổng lồ kỳ lạ. Bộ phim ngắn 3D đầu tiên được làm hoàn toàn bằng phần mềm mã nguồn mở.",
    credit: "“Elephants Dream” © Blender Foundation, studio.blender.org, CC BY 2.5"
  },
  {
    yt: "WhWc3b3KhnY", title: "Spring", year: 2019, min: 8, genre: "Giả tưởng, Hoạt hình, Phiêu lưu",
    desc: "Một cô bé chăn cừu cùng chú chó của mình đối mặt với các linh hồn cổ xưa để mùa xuân có thể trở lại.",
    credit: "“Spring” © Blender Foundation, studio.blender.org, CC BY 4.0"
  },
  {
    yt: "n6BvlDdH84E", trailer: "1pZcWrsqg5E", title: "Opened", year: 2022, min: 6, genre: "Hoạt hình, Hài hước, Kinh dị",
    desc: "Cậu bé nhân vật chính cực kỳ sợ và từ chối ăn rau. Trong trí tưởng tượng của cậu, những đĩa rau củ ở nhà lẫn ở căn-tin trường học biến thành những “quái vật” đáng sợ đang rình rập và tấn công mình.",
    credit: "“Opened” © Nathanich Chanttharojwong, Standard YouTube License."
  },
  {
    trailer: "39h7ZJbRcsw", title: "OVERGROWN", year: 2026, min: 0, genre: "Hoạt hình, Phiêu lưu, Sinh tồn",
    desc: "Xoay quanh hành trình sinh tồn của một cặp đôi gia đình kỳ lạ trong thế giới hoang dã mới. Cuộc phiêu lưu đưa họ vượt qua nhiều hiểm nguy, khám phá những điều kỳ diệu và trải qua sự thay đổi sâu sắc từ bên trong.",
    credit: "“OVERGROWN” © Blender Foundation, studio.blender.org, CC BY 4.0"
  },
  {
    yt: "l5OZu-IrXpw", title: "SINGULARITY", year: 2026, min: 7, genre: "Hoạt hình, Phiêu lưu, Giả tưởng",
    desc: "Lấy bối cảnh thuở sơ khai của vũ trụ khi các vì sao và thiên hà mới hình thành, một sinh vật vũ trụ nhỏ bé (Critter) bị mất đi ngôi nhà băng giá vì một hố đen khổng lồ. Cậu phải tìm đường lánh nạn cùng những sinh vật phát sáng khác dưới sự che chở của một thực thể vũ trụ khổng lồ giống sứa biển (The One).",
    credit: "“SINGULARITY” © Blender Foundation, studio.blender.org, CC BY 4.0"
  },
  {
    trailer: "4ECAaQkNAbc", teaser: "Ti5ymnPxSd0", title: "When Life Gives You Tangerines", totalEps: 16, year: 2025, runtime: "49–85 phút/tập", type: "bo", genre: "Lãng mạn, Đời sống, Chính kịch",
    desc: "Bộ phim kể về cuộc đời phiêu lưu và những thử thách của Ae-sun, một cô gái nghèo sinh ra ở Jeju năm 1951, mang ước mơ trở thành nhà thơ, và Gwan-sik, một chàng trai trẻ luôn trân trọng và yêu thương cô.",
    credit: "“When Life Gives You Tangerines” © Netflix."
  },
  {
    yt: "nCKwUB8EVbc", title: "CEREAL!", year: 2024, min: 2, type: "le", genre: "Hoạt hình, Hài hước, Giả tưởng",
    desc: "Xoay quanh câu chuyện một cô gái mua hộp ngũ cốc với mục đích tìm kiếm món quà tặng kèm là một chiếc nhẫn phép thuật bên trong.",
    credit: "“CEREAL!” © Xierra Cansino / Vancouver Film School."
  },
  {
    yt: "rbZ7BLfQrZE", title: "Burnout", year: 2023, min: 4, type: "le", genre: "Hoạt hình, Chính kịch, Tâm lý",
    desc: "Một nghệ sĩ, khi dồn toàn bộ năng lượng vào sự phát triển của tác phẩm nghệ thuật và hoàn toàn đắm chìm trong đó, cuối cùng lại bị chính điều ban đầu là nguồn cảm hứng của mình chi phối.",
    credit: "“Burnout” © Escena - Escuela de Animación y Artes creativas."
  },
  {
    trailer: "wl7uj7n7DoY", title: "The Body", totalEps: 8, year: 2026, runtime: "46-60 phút/tập", type: "bo", genre: "Kinh dị, Chính kịch, Tâm lý",
    desc: "Vào đêm Halloween năm 2004, một nhóm nữ sinh trường Công giáo tổ chức một bữa tiệc tại một tu viện bỏ hoang, uống thuốc lắc và thực hiện một nghi lễ giả thờ Satan, trong đó họ đùa cợt đề nghị hiến tế một trong những bạn cùng lớp làm vật hi sinh trinh nữ để giúp đội nhảy của họ giành được giải thưởng trong một cuộc thi. Sau khi cô gái rơi vào trạng thái hôn mê, những người khác bắt đầu trải nghiệm những gì họ tin là những ảo ảnh tiên tri về cô ấy, gây ra chứng cuồng loạn hàng loạt lan rộng khắp trường học và cộng đồng của họ.",
    credit: "“The Body” © Netflix."
  },
  {
    trailer: "SYF0MxHVAR0", teaser: "ErWfGyLp5h8", title: "The Great Flood", year: 2025, min: 108, type: "le", genre: "Khoa học viễn tưởng, Chính kịch, Sinh tồn",
    desc: "Một người mẹ và con trai đang vật lộn để sống sót sau khi một trận sóng thần nhấn chìm tòa nhà chung cư của họ.",
    credit: "“The Great Flood” © Netflix."
  },
  {
    trailer: "OJsERPNI3D0", teaser: "GiPePnmUR8I", title: "If Wishes Could Kill", totalEps: 8, year: 2026, runtime: "36-52 phút/tập", type: "bo", genre: "Siêu nhiên, Kinh dị, Bí ẩn",
    desc: "Tại trường trung học Seorin, một nhóm học sinh phát hiện ra Girigo, một ứng dụng di động tuyên bố có thể thực hiện điều ước của người dùng. Sau cái chết đột ngột của một bạn cùng lớp, họ phát hiện ra mối liên hệ giữa ứng dụng này và một loạt điềm báo siêu nhiên dự đoán cái chết của các học sinh khác. Yoo Se-ah, Lim Na-ri, Kim Geon-woo, Kang Ha-joon và Choi Hyeong-wook cố gắng ngăn chặn vòng luẩn quẩn của cái chết bằng cách điều tra nguồn gốc của ứng dụng.",
    credit: "“If Wishes Could Kill” © Netflix."
  },
  {
    trailer: "Sn2ZCxOxsN0", teaser: "Pv9aII3wd5c", title: "Dead-End Job", totalEps: 8, year: 2026, runtime: "33-44 phút/tập", type: "bo", genre: "Bí ẩn, Kinh dị, Giả tưởng",
    desc: "Hyuk-jun, một người đàn ông ngoài ba mươi tuổi, tình cờ gặp một công ty môi giới việc làm bí ẩn hứa hẹn công việc bán thời gian “hoàn hảo” với mức lương cao gấp gần 50 lần bình thường. Tuyệt vọng muốn thoát khỏi khoản nợ ngày càng chồng chất, anh đăng ký công việc bí mật này. Điều bắt đầu như một cơ hội thoát khỏi khó khăn nhanh chóng biến thành cơn ác mộng, kéo anh vào một môi trường làm việc kinh hoàng, địa ngục với những điều anh chưa từng tưởng tượng.",
    credit: "“Dead-End Job” © Netflix."
  },
  {
    trailer: "v6KNnhkLnnY", teaser: "p8w-mvmIykc", title: "Doctor X: Mafia in White", totalEps: 12, year: 2026, runtime: "60 phút/tập", type: "bo", genre: "Y tế, Đen tối, Hài kịch đen",
    desc: "Gye Su-jeong là một bác sĩ phẫu thuật khẳng định giá trị của mình thông qua tài năng phẫu thuật trong một thế giới mà tham nhũng và quan liêu thống trị hệ thống y tế. Thường được gọi là “con chó điên của phòng mổ”, cô đảm nhận những ca bệnh tưởng chừng như không thể vượt qua và vạch trần nạn tham nhũng tại Trung tâm Y tế Seonam thuộc Đại học Guseo danh tiếng.",
    credit: "“Doctor X: Mafia in White” © Netflix."
  },
  {
    trailer: "LdezlX84py0", teaser: "eaoy7O0SCn0", title: "Teach You a Lesson", totalEps: 10, year: 2026, runtime: "52-72 phút/tập", type: "bo", genre: "Hành động, Học đường, Hài hước",
    desc: "Trước tình trạng bạo lực học đường gia tăng và uy tín của giảng viên suy giảm, chính phủ Hàn Quốc thành lập Cục Bảo vệ Quyền Giáo dục (ERPB) theo Luật Bảo vệ Quyền Giáo viên, do Bộ trưởng Giáo dục Choi Gang-seok đứng đầu. Cục này được trao quyền pháp lý sử dụng mọi biện pháp, bao gồm cả vũ lực và áp lực tâm lý, để kỷ luật cả học sinh và giáo viên, cũng như cải cách hệ thống giáo dục. Thanh tra Na Hwa-jin của ERPB được cử đến nhiều cơ sở giáo dục khác nhau để phá bỏ các hệ thống phân cấp do học sinh hư hỏng thiết lập và giải quyết nạn tham nhũng trong quản lý. Cùng với điều tra viên lập dị Im Han-rim và sĩ quan đam mê công nghệ Bong Geun-dae, Hwa-jin sử dụng quyền miễn trừ được nhà nước cho phép để vô hiệu hóa các băng đảng học đường và lập lại trật tự.",
    credit: "“Teach You a Lesson” © Netflix."
  },
  {
    trailer: "P0ElxnFyfXY", title: "100 Days of Deception", totalEps: 16, year: 2026, runtime: "70 phút/tập", type: "bo", genre: "Lịch sử, Hành động, Lãng mạn",
    desc: "Lee Ga-kyung, kẻ móc túi và lừa đảo tài giỏi nhất Gyeongseong, mơ ước kiếm đủ tiền để trốn khỏi Chōsen và bắt đầu cuộc sống mới ở Hoa Kỳ. Trước đây, cô không thấy tương lai nào khi ở lại Chōsen và từng nghĩ đến việc tự tử, nhưng đã từ bỏ ý định sau khi xem tin tức về việc xây dựng tòa nhà Empire State. Cô đồng ý làm thông dịch viên bí mật tại Chính phủ Nhật Bản tại Hàn Quốc trong 100 ngày thay mặt cho phong trào độc lập, hy vọng tổ chức này có thể giúp cô hiện thực hóa giấc mơ chuyển đến Mỹ, trong khi Đạo luật Nhập cư năm 1924 vẫn còn hiệu lực. Tại đó, cô gặp Sato Hideo, còn được biết đến với tên Kim Tae-woong, một thông dịch viên ưu tú và là con nuôi của Tổng thanh tra Sato Shinichi. Khi cả hai vướng vào những bí mật và lòng trung thành ngầm trong chính quyền thuộc địa, cuộc sống của họ giao nhau giữa hoạt động gián điệp, nguy hiểm và cuộc đấu tranh ngày càng lớn mạnh cho độc lập của Hàn Quốc.",
    credit: "“100 Days of Deception” © Netflix."
  },
  {
    yt: "u9lj-c29dxI", title: "WING IT!", year: 2023, min: 4, genre: "Hài hước, Phiêu lưu, Gia đình",
    desc: "Câu chuyện xoay quanh Cat — một nhà phát minh nhí đầy tham vọng nhưng vụng về — cùng chú chó trung thành tên Dog. Cả hai cố gắng chế tạo một chiếc tên lửa tự chế để bay lên bầu trời, nhưng mọi thứ nhanh chóng biến thành một chuỗi thảm họa hài hước và hỗn loạn ngoài tầm kiểm soát.",
    credit: "“WING IT!” © Blender Foundation, studio.blender.org, CC BY 4.0"
  },
  {
    yt: "UXqq0ZvbOnk", title: "CHARGE", year: 2022, min: 4, genre: "Hành động, Khoa học viễn tưởng, Hoạt hình",
    desc: "Lấy bối cảnh một nhà máy điện bỏ hoang trong thế giới tương lai u ám, một người đàn ông lớn tuổi và nghèo khổ (Einar) đột nhập vào khu vực được canh gác nghiêm ngặt để đánh cắp các lõi pin năng lượng. Tuy nhiên, ông bị phát hiện và phải đối đầu sinh tử với một robot an ninh tối tân để giành giật nguồn sống.",
    credit: "“CHARGE” © Blender Foundation, studio.blender.org, CC BY 4.0"
  },
  {
    yt: "_cMxraX_5RE", title: "Sprite Fright", year: 2021, min: 10, genre: "Hài hước, Kinh dị, Giả tưởng",
    desc: "Lấy bối cảnh những năm 1980 tại một khu rừng ở Anh, một nhóm thiếu niên ồn ào và thiếu ý thức (do cô nàng Ellie cầm đầu) đi cắm trại và xả rác bừa bãi. Hành động này vô tình chọc giận các Sprite — những sinh vật nấm nhỏ bé trông có vẻ ngây thơ nhưng thực chất vô cùng tàn bạo khi bảo vệ thiên nhiên.",
    credit: "“Sprite Fright” © Blender Foundation, studio.blender.org, CC BY 4.0"
  },
  {
    yt: "PVGeM40dABA", title: "Coffee Run", year: 2020, min: 3, genre: "Hài hước, Phiêu lưu, Gia đình",
    desc: "Lấy bối cảnh một buổi sáng bận rộn ở Amsterdam, phim theo chân Tara — một cô gái đang chạy vội qua các con phố và ngõ hẻm để mua cà phê cho kịp giờ làm. Trong suốt hành trình đầy áp lực thời gian đó, cô liên tục gặp lại những mảnh ký ức ùa về qua từng góc phố, tạo nên một câu chuyện không lời thoại nhưng giàu cảm xúc về sự chia ly và những kỷ niệm cũ.",
    credit: "“Coffee Run” © Blender Foundation, studio.blender.org, CC BY 4.0"
  },
  {
    yt: "apiu3pTIwuY", title: "The Daily Dweebs", year: 2017, min: 4, genre: "Hài hước, Đời sống, Gia đình",
    desc: "Lấy bối cảnh vùng ngoại ô nước Mỹ những năm 1950, phim xoay quanh Dixey — một chú chó cưng đáng yêu nhưng ngốc nghếch. Chỉ trong vòng 60 giây ngắn ngủi, Dixey trải qua đủ mọi cung bậc cảm xúc từ háo hức, vui sướng đến sụp đổ và hụt hẫng chỉ vì những tình huống trớ trêu xoay quanh chiếc bát ăn của mình.",
    credit: "“The Daily Dweebs” © Blender Foundation, studio.blender.org, CC BY 4.0"
  },
  {
    yt: "mN0zPOpADL4", title: "Agent 327: Operation Barbershop", year: 2017, min: 4, genre: "Hài hước, Hành động, Gián điệp",
    desc: "Lấy bối cảnh tại một tiệm cắt tóc bình thường ở Amsterdam, đặc vụ vụng về nhưng dày dạn kinh nghiệm Hendrik IJzerbroot (Agent 327) nhận ra mình đã rơi vào một cái bẫy chết người. Ngay khi bước vào tiệm, ông bị tập kích bất ngờ bởi sát thủ nguy hiểm Boris Kloris cùng đồng bọn, mở màn cho một trận giao chiến nảy lửa tận dụng mọi dụng cụ cắt tóc xung quanh.",
    credit: "“Agent 327: Operation Barbershop” © Blender Foundation, studio.blender.org, CC BY 4.0"
  },
  {
    yt: "SkVqJ1SGeL0", title: "Caminandes 3: Llamigos", year: 2016, min: 4, genre: "Hài hước, Gia đình",
    desc: "Lấy bối cảnh vùng núi tuyết Patagonia lạnh giá vào mùa đông, chú lạc đà không bướu vụng về Koro vô tình gặp gỡ Oti — một chú chim cánh cụt Magellan tinh nghịch. Cả hai nhanh chóng lao vào một cuộc rượt đuổi đầy trớ trêu và hài hước để tranh giành những quả mọng đỏ cuối cùng trên cây giữa trời tuyết trắng.",
    credit: "“Caminandes 3: Llamigos” © Blender Foundation, studio.blender.org, CC BY 4.0"
  },
  {
    yt: "lqiN98z6Dak", title: "Glass Half ", year: 2015, min: 3, genre: "Hài hước, Đời sống, Tâm lý",
    desc: "Lấy bối cảnh bên trong một phòng triển lãm nghệ thuật hiện đại, phim xoay quanh cuộc tranh cãi nảy lửa giữa hai nhà phê bình nghệ thuật có tính cách hoàn toàn trái ngược nhau: một người theo chủ nghĩa lạc quan (luôn nhìn nhận mọi thứ tích cực) và một người theo chủ nghĩa bi quan (luôn soi mói và chỉ trích). Cả hai liên tục đối đầu để bảo vệ quan điểm của mình trước từng tác phẩm trưng bày.",
    credit: "“Glass Half ” © Blender Foundation, studio.blender.org, CC BY 4.0"
  },
  {
    yt: "Z4C82eyhwgU", title: "Caminandes 2: Gran Dillama", year: 2013, min: 2, genre: "Hài hước, Thiếu nhi, Gia đình",
    desc: "Trên thảo nguyên Patagonia rộng lớn, chú lạc đà không bướu Koro phát hiện những bụi cỏ xanh tươi ngon lành nằm ở phía bên kia một hàng rào điện. Nhìn thấy chú tatu (armadillo) dễ dàng chui qua rào mà không hề hấn gì, Koro tìm mọi cách bắt chước theo và liên tục nhận lấy những cú giật điện “nhớ đời” đầy hài hước.",
    credit: "“Caminandes 2: Gran Dillama” © Blender Foundation, studio.blender.org, CC BY 3.0"
  },
  {
    trailer: "jotnnMcKTBU", teaser: "A0niUtf-pXU", title: "Tantara", totalEps: 22, year: 2026, runtime: "50 phút/tập", genre: "Cổ trang, Chính kịch, Âm nhạc",
    desc: "Lấy bối cảnh ngành giải trí Hàn Quốc từ những năm 1960 đến 1980, câu chuyện kể về Min-ja, một phụ nữ theo đuổi sự nghiệp âm nhạc sau khi lớn lên trong nghèo khó. Cô được người bạn thời thơ ấu Dong-gu đồng hành, cùng bước chân vào ngành công nghiệp giải trí và vượt qua những biến động của thời đại. Sự nghiệp của họ gắn liền với Gil-yeo, một nhà soạn nhạc nổi tiếng với việc phát hiện ra nhiều nghệ sĩ thành công, và Min-hui, một người quen thời thơ ấu theo đuổi con đường riêng trong ngành. Câu chuyện cũng có sự xuất hiện của mẹ Min-hui, Yang-ja, người cố gắng trở thành ca sĩ trong khi phải đối mặt với những khó khăn về tài chính và xã hội của thời kỳ đó.",
    credit: "“Tantara” © Netflix."
  },
  {
    trailer: "A0GqKTgSpuE", teaser: "O9me3C9y8Xo", title: "Boyfriend on Demand", totalEps: 10, year: 2026, runtime: "50-68 phút/tập", genre: "Hài hước, Lãng mạn, Khoa học viễn tưởng",
    desc: "Kiệt sức vì những áp lực công việc, nhà sản xuất webtoon Seo Mi-rae tìm cách thoát khỏi sự phức tạp của các mối quan hệ đời thực thông qua một ứng dụng thực tế ảo trả phí. Dịch vụ này cho phép cô sống trong một thế giới kỹ thuật số, nơi cô có thể tương tác với nhiều đối tác ảo được lập trình để trở thành người lý tưởng của cô. Tuy nhiên, ranh giới giữa tình yêu ảo và thực tế nghề nghiệp của cô bắt đầu mờ nhạt khi cô ngày càng đắm chìm trong thế giới ảo đó.",
    credit: "“Boyfriend on Demand” © Netflix."
  },
  {
    trailer: "AGh-CwbKMlM", title: "Perfect Crown", totalEps: 12, year: 2026, runtime: "72-73 phút/tập", genre: "Hài hước, Lãng mạn, Hài lãng mạn",
    desc: "Lấy bối cảnh một chế độ quân chủ lập hiến thế kỷ 21, Seong Hui-ju là một người thừa kế giàu có của một tập đoàn chaebol, người tìm cách vượt qua sự kỳ thị xã hội về thân phận thường dân, chưa kết hôn của mình bằng cách đề nghị một hợp đồng hôn nhân với Đại hoàng tử I-an. Trong khi I-an phải đối mặt với áp lực chính trị từ Thái hậu Yoon Yi-rang để kết hôn và dập tắt những tin đồn về tham vọng lên ngôi của mình, cuộc hôn nhân của anh với Hui-ju vấp phải sự phản đối dữ dội từ hoàng gia, Thủ tướng Min Jeong-woo và công chúng hoài nghi. Khi cặp đôi phải vượt qua những nghi thức cung đình cứng nhắc và những lời đe dọa về thể chất nhắm vào Hui-ju, liên minh giao dịch của họ dần dần biến thành một mối tình lãng mạn thực sự, tập trung vào cuộc đấu tranh chung của họ để phá bỏ các hệ thống phân cấp xã hội và bảo vệ lẫn nhau khỏi những ràng buộc của thể chế.",
    credit: "“Perfect Crown” © Disney+ / MBC TV."
  },
  {
    trailer: "hXGozmNBwt4", teaser: "IwS0d1KPgy8", title: "The Ancestral Home", year: 2025, min: 117, genre: "Hài hước, Tâm linh, Chính kịch",
    desc: "Phim xoay quanh gia đình họ Huỳnh với nghề bán bánh xèo truyền thống. Cô cháu gái Mỹ Tiên chào đời ngay khi cha cô rời khỏi trần thế. Lớn lên trong bầu không khí u uất của một ngôi nhà nặng gánh quá khứ, Mỹ Tiên tiếp tục đối diện với nỗi đau khi anh trai Gia Minh – niềm hy vọng của dòng họ, cũng bất ngờ ra đi trong một vụ tai nạn. Sống trong một gia tộc trọng nam khinh nữ, Mỹ Tiên bị bủa vây bởi những lời dị nghị, rằng cô là nguyên nhân gây nên cái chết của cha và anh.",
    credit: "“The Ancestral Home” © 17 Production / CJ HK Entertainment."
  },
  {
    yt: "TnMrrg9ssXA", trailer: "ydaCggwv0Zc", title: "Hẻm Cụt", year: 2022,
    episodes: [
      { name: "Tập 1 | TIẾNG LÀNH ĐỒN XA", yt: "JHLMP_iQWGo" },
      { name: "Tập 2 | NGƯỜI VĂN MINH", yt: "xPrIFCTHicw" },
      { name: "Tập 3 | GIA ĐÌNH, GIA ĐÌNH", yt: "vLfB38iI2lA" },
      { name: "Tập 4 | THẾ GIỚI TRÊN MÔI", yt: "YBN6_nKStZg" },
      { name: "Tập 5 | TRANH THỦ YÊU THƯƠNG", yt: "l3LpC22F2Ww" },
      { name: "Tập FULL", yt: "TnMrrg9ssXA" }
    ],
    totalEps: 5, min: 200, genre: "Hài hước, Tâm lý, Đời sống, Gia đình",
    desc: "Phim nói về cuộc sống, tính cách của nhiều người sống chung tại một con hẻm. Sáu Ngọt (Trấn Thành) làm nghề bán chè, khó tính, nhiều chuyện, hay soi xét người khác.",
    credit: "“Hẻm Cụt” © Trấn Thành Town / A Tô Film Group."
  },
  {
    yt: "oA-BhGNK7qw", trailer: "jluSu8Rw6YE", teaser: "PDp4Ic8ZGUM", title: "Dad, I'm Sorry", year: 2021,
    episodes: [
      { name: "Tập 1", yt: "Lz8nvVp3MNE" },
      { name: "Tập 2", yt: "UYgH1TJGXGU" },
      { name: "Tập 3", yt: "q3GTCsRLzhA" },
      { name: "Tập 4", yt: "idOvtFZ7I4U" },
      { name: "Tập 5", yt: "RoxTuNvji3Q" },
      { name: "Tập FULL", yt: "oA-BhGNK7qw" }
    ],
    totalEps: 5, min: 128, genre: "Hài hước, Chính kịch, Gia đình",
    desc: "Tại một xóm lao động nghèo tại Sài Gòn, có bốn anh em Giàu, Sang, Phú và Quý. Trong đó, Ba Sang là cha đơn thân, một mình nuôi hai con Quắn và Bù Tọt. Quắn là một YouTuber kiếm tiền từ những lượt xem trên YouTube. Anh ta có sở thích sưu tập những món hàng hiệu đắt tiền. Sống gần nhà cha con ông Sang là bà Cẩm Lệ, chủ một cửa hiệu may đồ. Bà Lệ tỏ ra rất thân thiết với gia đình ông Sang và thường xuyên giúp đỡ họ.",
    credit: "“Dad, I'm Sorry” © Trấn Thành Town / Galaxy Studio / HKFilm."
  },
  {
    yt: "orvlp8ikMsA", trailer: "eI09E8-fYHs", title: "Cuc's Uncle", year: 2022, min: 90, genre: "Hài hước, Tâm lý, Gia đình, Tình cảm",
    desc: "Câu chuyện kể về Dì Hai - là một người mẹ chờ con gái của mình về ăn Tết. Dì Hai sống cùng với đứa em trai của mình, mọi người hay gọi là Cậu Út (Huỳnh Lập thủ vai). Dì Hai hay gọi Cậu Út là Cậu con Cúc. Tuy vai vế là Cậu, nhưng tâm hồn luôn trẻ trung, năng động và có chút tưng tưng. Với mái tóc thề dài đen mượt, cùng với bộ râu lúng phúng, tạo hình của Cậu Út rất lãng tử nhưng đôi khi cũng không kém phần quyến rũ. Bảo (Duy Khánh thủ vai) vừa xem cậu Út là mẹ, vừa xem là ba, vừa xem cậu Út là Cậu và vừa xem là bạn, vì tuổi của cả hai không quá xa nhau. Và cuối cùng, Cúc là ai? Cúc có chịu về hay không? Cúc có lí do gì mà không dám về quê 2 năm qua. “Cậu Út Cậu Con Cúc” sẽ cho khán giả câu trả lời, một câu chuyện vừa hài hước, vừa sâu sắc về tình cảm gia đình trong thời buổi dịch bệnh vào dịp Tết.",
    credit: "“Cuc's Uncle” © Huỳnh Lập / 17 Production."
  },
  {
    yt: "vw9lxgqsuIs", trailer: "QFiU12j20UI", title: "Cuc's Uncle 2", year: 2023,
    episodes: [
      { name: "Tập FULL", yt: "vw9lxgqsuIs" },
      { name: "Ngoại Truyện", yt: "pFv43WykSWw" }
    ],
    min: 99, genre: "Hài hước, Tâm lý, Gia đình, Tình cảm",
    desc: "Với câu nói “Tết tới, mọi người có bị áp lực khi phải kiếm thật nhiều tiền cho gia đình không?” là câu hỏi không còn của riêng ai nữa.",
    credit: "“Cuc's Uncle 2” © Huỳnh Lập / 17 Production."
  },
  {
    yt: "eNgBeQqgbKo", trailer: "5mV7lcn7oRw", title: "Cuc's Uncle 3", year: 2024, min: 138, genre: "Hài hước, Tâm lý, Gia đình, Tình cảm",
    desc: "Câu chuyện kể về quá trình đi tìm giá trị bản thân của Cậu Út qua việc kiếm nhiều tiền với nhiều chông gai thử thách và vấp ngã. Cuối cùng cậu Út có nhận ra được giá trị của bản thân đối với gia đình hay không, có đủ điều kiện cưới Mợ Thơ hay không khi cả hai đang bị cấm cản. Bộ phim sẽ là tấm gương phản ánh rõ nét tâm lý chung của thể hệ trẻ trên con đường đi tìm giá trị bản thân trong xã hội khắc nghiệt này.",
    credit: "“Cuc's Uncle 3” © Huỳnh Lập / 17 Production."
  },
  {
    yt: "0DVVomZLJQs", trailer: "QJ1re6OzRR0", title: "Cuc's Uncle 4", year: 2025, min: 117, genre: "Hài hước, Tâm lý, Gia đình, Tình cảm",
    desc: "Phần 4 của Cậu Út xoay quanh cuộc sống hậu hôn nhân của Cậu Út và Mợ Thơ, tưởng chừng là một kết thúc viên mãn, nhưng không nhờ Sui gia hai bên lục đục, làm dâu không được, ở rể càng khó hơn, mâu thuẫn ngày một gây gắt giữa hai bên gia đình. Bên cạnh đó sự xuất hiện của Du - người yêu của Cúc lại càng cho mọi chuyện vốn rối nay một rối hơn. Với những sự thật khủng khiếp đằng sau chàng trai này cũng sẽ tạo nhiều bất ngờ cho người xem.",
    credit: "“Cuc's Uncle 4” © Huỳnh Lập / 17 Production."
  },
  {
    yt: "aw6rLeAo4gk", trailer: "qhgo0r0WBVY", title: "Cuc's Uncle 5", year: 2025, min: 155, genre: "Hài hước, Tâm lý, Gia đình, Tình cảm",
    desc: "Cuộc sống hôn nhân có phần “bừa bộn” của cậu Út có thể cải thiện được chút nào không sau nhiều biến cố của gia đình. Sự chào đời của đứa bé cũng làm nên bao phiền toái của Cậu Út khi quá nhiều ý kiến xung quanh chỉ dạy Cậu và Mợ cách nuôi con. Từ đó Cậu Út phải thực hiện một “kế hoạch” mong tìm được nhiều tiền để có cuộc sống tốt hơn cho đứa con đầu lòng của mình.",
    credit: "“Cuc's Uncle 5” © Huỳnh Lập / 17 Production."
  },
  {
    yt: "kwYGEaZxrDc", trailer: "AOffM6HZxzU", teaser: "hzlqYCbUIuw", title: "Gia đình Cục Súc", year: 2021,
    episodes: [
      { name: "Tập 1", yt: "cVXTzkdGN90" },
      { name: "Tập 2", yt: "SWhv1p1_uUg" },
      { name: "Tập 3", yt: "W409CXA8Drw" },
      { name: "Tập 4", yt: "65okDAm3IwM" },
      { name: "Tập 5", yt: "xr_9RpBf6bw" },
      { name: "Tập 6", yt: "MnotadcASzw" },
      { name: "Tập 7", yt: "_obcYLJFe6o" },
      { name: "Tập 8", yt: "v48mivx0YpY" },
      { name: "Tập 9", yt: "To_2DTAmcCo" },
      { name: "Tập 10", yt: "tGHA3McpW20" },
      { name: "Tập 11", yt: "sNCNDxOdcAU" },
      { name: "Tập FULL", yt: "kwYGEaZxrDc" }
    ],
    totalEps: 11, min: 341, genre: "Hài hước, Đời sống, Gia đình",
    desc: "GIA ĐÌNH CỤC SÚC xoay quanh gia đình ông Bảy Cục (Võ Tấn Phát) là một ông chú khó tính, có vợ là bà Bảy Súc (Minh Dự) và có hai đứa con gái Ngọc Quạu & Ngọc Quọ (Ngọc Phước & Ngọc Hoa). Gia đình Bảy Cục là hộ nghèo, kinh doanh nhỏ trên một vựa ve chai cũng nhỏ nằm ven thành thị. Điểm đặc biệt của gia đình này là rất hay quạu, cái gì cũng quạu mà quạu thì hay chửi. Với sự quạu quọ bất bình thường của những thành viên trong gia đình công thêm sự tập trung ồn ào của vựa ve chai nên gia đình ông bà Bảy luôn đón nhận những chuyện bất thường.",
    credit: "“Gia đình Cục Súc” © Võ Tấn Phát."
  },
  {
    yt: "CuwAafEPe40", trailer: "sqvOmjbE53c", title: "Gia đình Cục Súc đón Tết 2026", year: 2026, min: 137, genre: "Hài hước, Đời sống, Gia đình",
    desc: "GIA ĐÌNH CỤC SÚC xoay quanh gia đình ông Bảy Cục (Võ Tấn Phát) là một ông chú khó tính, có vợ là bà Bảy Súc (Minh Dự) và có hai đứa con gái Ngọc Quạu & Ngọc Quọ (Ngọc Phước & Ngọc Hoa). Gia đình Bảy Cục là hộ nghèo, kinh doanh nhỏ trên một vựa ve chai cũng nhỏ nằm ven thành thị. Điểm đặc biệt của gia đình này là rất hay quạu, cái gì cũng quạu mà quạu thì hay chửi. Với sự quạu quọ bất bình thường của những thành viên trong gia đình công thêm sự tập trung ồn ào của vựa ve chai nên gia đình ông bà Bảy luôn đón nhận những chuyện bất thường.",
    credit: "“Gia đình Cục Súc đón Tết 2026” © Võ Tấn Phát."
  },
  {
    yt: "b8ht8FzcBKc", title: "Gia đình Cục Súc 2", year: 2022, min: 117, genre: "Hài hước, Đời sống, Gia đình",
    desc: "GIA ĐÌNH CỤC SÚC xoay quanh gia đình ông Bảy Cục (Võ Tấn Phát) là một ông chú khó tính, có vợ là bà Bảy Súc (Minh Dự) và có hai đứa con gái Ngọc Quạu & Ngọc Quọ (Ngọc Phước & Ngọc Hoa). Gia đình Bảy Cục là hộ nghèo, kinh doanh nhỏ trên một vựa ve chai cũng nhỏ nằm ven thành thị. Điểm đặc biệt của gia đình này là rất hay quạu, cái gì cũng quạu mà quạu thì hay chửi. Với sự quạu quọ bất bình thường của những thành viên trong gia đình công thêm sự tập trung ồn ào của vựa ve chai nên gia đình ông bà Bảy luôn đón nhận những chuyện bất thường.",
    credit: "“Gia đình Cục Súc 2” © Võ Tấn Phát."
  },
  {
    yt: "jV4itYTI8wo", title: "Gia đình Cục Súc 3", year: 2022, min: 137, genre: "Hài hước, Đời sống, Gia đình",
    desc: "GIA ĐÌNH CỤC SÚC xoay quanh gia đình ông Bảy Cục (Võ Tấn Phát) là một ông chú khó tính, có vợ là bà Bảy Súc (Minh Dự) và có hai đứa con gái Ngọc Quạu & Ngọc Quọ (Ngọc Phước & Ngọc Hoa). Gia đình Bảy Cục là hộ nghèo, kinh doanh nhỏ trên một vựa ve chai cũng nhỏ nằm ven thành thị. Điểm đặc biệt của gia đình này là rất hay quạu, cái gì cũng quạu mà quạu thì hay chửi. Với sự quạu quọ bất bình thường của những thành viên trong gia đình công thêm sự tập trung ồn ào của vựa ve chai nên gia đình ông bà Bảy luôn đón nhận những chuyện bất thường.",
    credit: "“Gia đình Cục Súc 3” © Võ Tấn Phát."
  },
  {
    yt: "enLK4lIgB0s", teaser: "o5GIAAu0nto", title: "Gia đình Cục Súc đón Tết", year: 2022, min: 137, genre: "Hài hước, Đời sống, Gia đình",
    desc: "GIA ĐÌNH CỤC SÚC xoay quanh gia đình ông Bảy Cục (Võ Tấn Phát) là một ông chú khó tính, có vợ là bà Bảy Súc (Minh Dự) và có hai đứa con gái Ngọc Quạu & Ngọc Quọ (Ngọc Phước & Ngọc Hoa). Gia đình Bảy Cục là hộ nghèo, kinh doanh nhỏ trên một vựa ve chai cũng nhỏ nằm ven thành thị. Điểm đặc biệt của gia đình này là rất hay quạu, cái gì cũng quạu mà quạu thì hay chửi. Với sự quạu quọ bất bình thường của những thành viên trong gia đình công thêm sự tập trung ồn ào của vựa ve chai nên gia đình ông bà Bảy luôn đón nhận những chuyện bất thường.",
    credit: "“Gia đình Cục Súc đón Tết” © Võ Tấn Phát."
  },
  {
    yt: "U3ScHadoJ_U", trailer: "gRK6oVDrjP0", title: "Gia đình Cục Súc đón Tết 2", year: 2024, min: 76, genre: "Hài hước, Đời sống, Gia đình",
    desc: "GIA ĐÌNH CỤC SÚC xoay quanh gia đình ông Bảy Cục (Võ Tấn Phát) là một ông chú khó tính, có vợ là bà Bảy Súc (Minh Dự) và có hai đứa con gái Ngọc Quạu & Ngọc Quọ (Ngọc Phước & Ngọc Hoa). Gia đình Bảy Cục là hộ nghèo, kinh doanh nhỏ trên một vựa ve chai cũng nhỏ nằm ven thành thị. Điểm đặc biệt của gia đình này là rất hay quạu, cái gì cũng quạu mà quạu thì hay chửi. Với sự quạu quọ bất bình thường của những thành viên trong gia đình công thêm sự tập trung ồn ào của vựa ve chai nên gia đình ông bà Bảy luôn đón nhận những chuyện bất thường.",
    credit: "“Gia đình Cục Súc đón Tết 2” © Võ Tấn Phát."
  },
  {
    trailer: "EX6clvId19s", teaser: "VweAKEjYw8c", title: "Mai", year: 2024, min: 131, genre: "Tình cảm, Tâm lý",
    desc: "Mai là một cô gái sinh ra trong một gia đình bất hạnh, cô đã từng trải qua một bi kịch không thể kinh khủng hơn. Khi đang ở độ tuổi đẹp nhất của một người con gái, Mai phải làm đủ mọi việc để kiếm tiền hòng tồn tại giữa thành phố hoa lệ. Từ đây, số phận đưa đẩy khiến cô trở thành một cô gái mát-xa. Tất nhiên, khác với những người đồng nghiệp, Mai chỉ “bán nghệ chứ không bán thân”. Tuy nhiên, công việc này vẫn khiến cô chịu nhiều điều tiếng khi bị xem như gái bán hoa. Cuộc đời Mai bất ngờ rẽ sang hướng khác khi cô gặp Trùng Dương – gã hàng xóm có biệt danh là Sâu sống đối diện căn phòng trọ của cô. Trái ngược với Mai, Dương lại là chàng công tử sinh ra ở vạch đích, chuyển ra ngoài sống chỉ để tìm kiếm cảm hứng sáng tác theo đam mê của mình. Anh sống cuộc đời phóng túng, là tay “sát gái” và quyết tâm chiếm lấy Mai sau một lời thách đố với tay bạn thân.",
    credit: "“Mai” © Trấn Thành Town / CJ HK Entertainment."
  },
  {
    trailer: "0H368WGBb_I", title: "Bunnie!!", year: 2026, min: 127, genre: "Lãng mạn, Giật gân, Chính kịch",
    desc: "Hải Linh là một nữ người dẫn chương trình nổi tiếng của talk show về tình yêu Chị bờ vai, gây thiện cảm với công chúng nhờ hình ảnh dịu dàng và những lời khuyên tỉnh táo dành cho các tâm hồn lạc lối. Trong chương trình, cô là biểu tượng của sự thấu hiểu và cân bằng trong các mối quan hệ, còn ngoài đời thì cô có một cuộc hôn nhân viên mãn với Thế Phong – một doanh nhân thành đạt, luôn thể hiện tình yêu và sự ủng hộ dành cho cô. Thế nhưng, biến cố bắt đầu ập đến khi Nhật Hạ xuất hiện với tư cách khách mời trong chương trình. Câu chuyện tình yêu đầy uẩn khúc, rối ren của Hạ với Trần Trung Kim không chỉ gây chấn động trường quay mà còn vô tình chạm đến những bí mật trong chính cuộc sống của Hải Linh. Từ một người quen đứng ở vị trí tư vấn, Hải Linh dần bị kéo vào vòng xoáy của sự thật, từ đây cô buộc phải đối diện với những sự thật ngỡ ngàng có thể làm lung lay mọi niềm tin mà cô từng nắm giữ.",
    credit: "“Bunnie!!” © Trấn Thành Town / Galaxy Studio / HKFilm."
  },
  {
    trailer: "Dh8wBxUv3Is", teaser: "3Gmo0EXHyKg", title: "The One Piece", totalEps: 7, year: 2027, runtime: "42-45 phút/tập", genre: "Phiêu lưu, Kỳ ảo, Khoa học viễn tưởng",
    desc: "Bộ truyện tập trung vào Monkey D. Luffy—một chàng trai trẻ có sức mạnh từ cao su sau khi vô tình ăn phải Trái Ác Quỷ Gomu-Gomu—người đã lên đường từ East Blue để tìm kho báu cuối cùng của Vua Hải Tặc Gol D. Roger đã khuất được gọi là “One Piece”, và tiếp quản danh hiệu trước đây của ông. Luffy giương buồm trở thành thuyền trưởng của Băng Hải Tặc Mũ Rơm, và được tham gia bởi Roronoa Zoro, một kiếm sĩ và cựu thợ săn tiền thưởng; Nami, một miêu tặc và hoa tiêu bị ám ảnh bởi tiền; Usopp, một tay bắn tỉa và kẻ nói dối bệnh hoạn; và Sanji, một đầu bếp đa tình nhưng hào hiệp. Họ có được một con tàu, Going Merry[Jp 16]—sau đó được thay thế bằng Thousand Sunny—và tham gia vào các cuộc đối đầu với những tên hải tặc khét tiếng. Khi Luffy và phi hành đoàn của mình bắt đầu cuộc phiêu lưu, những người khác tham gia phi hành đoàn sau này trong loạt truyện, bao gồm Tony Tony Chopper, một bác sĩ tuần lộc được nhân cách hóa; Nico Robin, một nhà khảo cổ học và cựu sát thủ Baroque Works; Franky, một thợ đóng tàu cyborg; Brook, một nhạc công dạng bộ xương và kiếm sĩ; và Jimbei, một người cá dạng cá mập voi và cựu thành viên Thất Vũ Hải trở thành người lái tàu của họ. Cùng nhau, họ chạm trán với những tên hải tặc khác, thợ săn tiền thưởng, các tổ chức tội phạm, những người cách mạng, điệp viên bí mật, nhà khoa học, những người lính của Chính Phủ Thế Giới có đạo đức mơ hồ, cùng nhiều bạn bè và kẻ thù khác, khi họ lênh đênh trên biển để theo đuổi ước mơ của mình.",
    credit: "“The One Piece” © Netflix."
  },
  {
    trailer: "glgmAwRDP8s", title: "Swapped", year: 2026, min: 102, genre: "Phiêu lưu, Kỳ ảo, Hài hước, Hoạt hình",
    desc: "Người Pookoo là một chủng tộc sinh vật giống loài lười, sống trong một thung lũng ngập nước, nơi sinh sống của nhiều loài lai giữa động vật và thực vật. Một chú Pookoo trẻ tuổi đầy sáng tạo tên là Ollie rất tò mò về những sinh vật khác sống trong thung lũng, bất chấp những lời cảnh báo của cha mẹ và bà ngoại. Bà kể cho Ollie nghe một câu chuyện về việc các sinh vật trong thung lũng từng sống hòa thuận với nhau nhờ những sinh vật khổng lồ giống voi cây gọi là Dzo, những người đã ban cho họ những chiếc kén ma thuật giúp họ biến hình và hiểu nhau hơn. Tuy nhiên, một con Sói Cây, kẻ đã khủng bố thung lũng và căm ghét sự bình yên mà Dzo mang lại, đã đánh cắp một chiếc kén để trở thành Sói Lửa. Sau đó, hắn đã giết bốn con Dzo và gây ra một vụ sạt lở đá, tạo ra một con đập lớn chặn dòng sông, làm ngập lụt thung lũng và ngăn cản những con Dzo còn sống sót quay trở lại. Từ đó, các loài không còn tương tác với nhau nữa.",
    credit: "“Swapped” © Netflix."
  },
  {
    trailer: "vCFvoCM_RTM", teaser: "T_p1px4Nmxc", title: "Castaway Diva", totalEps: 12, year: 2023, runtime: "75-80 phút/tập", genre: "Âm nhạc, Lãng mạn, Hài hước, Đời sống",
    desc: "Phim tập trung vào mối quan hệ hỗ trợ lẫn nhau giữa hai người phụ nữ với những ước mơ ca hát dang dở. Nhân vật Seo Mok Ha (Park Eun Bin) bị lạc và mắc kẹt trên một hòn đảo hoang suốt 15 năm sau khi cố gắng vượt biển để đi dự thính thử giọng làm ca sĩ. Sau khi được giải cứu, cô phải đối mặt với việc thích nghi với xã hội hiện đại và theo đuổi lại giấc mơ của mình.",
    credit: "“Castaway Diva” © Netflix."
  },
  {
    trailer: "G-s-Ox2NgTk", teaser: "RbtqclbT4hU", title: "Believer 2", year: 2023, min: 114, genre: "Hành động, Hình sự, Tâm lý",
    desc: "Phim tiếp nối sau cuộc chiến đẫm máu ở phần 1: thanh tra Won Ho (Cho Jin Woong) tiếp tục điều tra tổ chức ma túy lớn nhất châu Á và truy tìm ông trùm giấu mặt Lee, kẻ vẫn còn ân oán dang dở với anh. Điểm khởi đầu là việc Rak - tay cò ma túy từng hợp tác với Won Ho - đột ngột mất tích sau cuộc đụng độ tại ga Yongsan, buộc Won Ho phải tìm nguyên nhân và lần theo tổ chức của Ngài Lee.",
    credit: "“Believer 2” © Netflix."
  },
  {
    trailer: "ytFg_4EdmNQ", title: "Strong Girl Nam-soon", totalEps: 16, year: 2023, runtime: "60-64 phút/tập", genre: "Hành động, Hài hước, Tội phạm",
    desc: "Gang Nam-soon (Lee Yoo-mi) mất tích ở Mông Cổ khi còn nhỏ. Ở Mông Cổ, cô phát hiện ra mình sở hữu sức mạnh siêu phàm. Khi trưởng thành, cô đến Hàn Quốc để tìm kiếm cha mẹ và tìm thấy mẹ mình là Hwang Geum-joo (Kim Jung-eun), một nữ doanh nhân tỷ phú, và bà ngoại là Gil Joong-gan (Kim Hae-sook) ở quận Gangnam. Cuối cùng, Nam-soon, mẹ và bà của cô vướng vào một vụ án ma túy mà thám tử Gang Hee-sik (Ong Seong-wu) đang điều tra tại một công ty tên là Doogo do Ryu Shi-oh (Byeon Woo-seok) điều hành.",
    credit: "“Strong Girl Nam-soon” © Netflix."
  },
  {
    trailer: "pS2sfsQuBNg", teaser: "l9TWxWs80Pk", title: "A Time Called You", totalEps: 12, year: 2023, runtime: "46-76 phút/tập", genre: "Du hành thời gian, Lãng mạn, Kỳ ảo",
    desc: "A Time Called You là câu chuyện về Jun-hee, người vẫn đang đau buồn vì mất bạn trai Yeon-jun vào năm 2023, một năm sau khi anh qua đời. Bằng cách nào đó, cô du hành ngược thời gian về năm 1998 và tỉnh dậy trong cơ thể của một người khác, Min-ju 18 tuổi. Khi cô điều hướng thực tại mới này, cô gặp Si-heon, người có vẻ ngoài giống hệt bạn trai đã khuất của cô, làm tăng thêm sự phức tạp về mặt cảm xúc trong hành trình của cô.",
    credit: "“A Time Called You” © Netflix."
  },
  {
    trailer: "WscxU8_awkI", title: "King the Land", totalEps: 16, year: 2023, runtime: "66-77 phút/tập", genre: "Hài hước, Lãng mạn, Hài lãng mạn",
    desc: "Khách sạn vương giả kể một câu chuyện về Goo Won (Lee Jun-ho), người thừa kế của The King Group, một tập đoàn khách sạn sang trọng, người bị rơi vào một cuộc chiến thừa kế, và Cheon Sa-rang (Im Yoon-ah), một nữ nhân viên khách sạn luôn nở nụ cười trên môi cho đến khi gặp Goo Won.",
    credit: "“King the Land” © Netflix."
  },
  {
    trailer: "rI55SRM6uhs", title: "The Uncanny Counter", totalEps: 16, year: 2020, runtime: "70 phút/tập", genre: "Kỳ ảo, Huyền bí, Giật gân",
    desc: "Tại một thành phố hư cấu Jungjin, một nhóm người săn quỷ được gọi “Bộ đếm”, họ làm nhiệm vụ tìm kiếm và trục xuất những linh hồn ác quỷ thoát khỏi thế giới bên kia để có được sự bất tử. Những linh hồn ác quỷ tìm kiếm và chiếm hữu vật chủ của mình là những người địa phương, những tên sát nhân hoặc những người bạo lực muốn giết người, khuyến khích vật chủ giết người và hấp thụ linh hồn của nạn nhân. Những người có thể tham gia hội săn quỷ là những người đã từng hôn mê, họ đứng giữa ranh giới sự sống và cái chết, họ liên kết với linh hồn cộng sự từ Yung, chiếm hữu và mang lại cho họ cơ thể và ý thức hoàn toàn khỏe mạnh cùng với sức mạnh siêu phàm và khả năng siêu nhiên. Ba thành viên của nhóm “Bộ đếm” là Ga Mo-tak (Yoo Jun-sang), Do Ha-na (Kim Se-jeong) và Chu Mae-ok (Yeom Hye-ran). Họ cùng nhau làm việc tại quán Mì Của Chị, và cũng là nơi ẩn náu của họ.",
    credit: "“The Uncanny Counter” © OCN."
  },
  {
    trailer: "LOXTIrTcwVk", title: "The Uncanny Counter 2", totalEps: 12, year: 2023, runtime: "70 phút/tập", genre: "Kỳ ảo, Huyền bí, Giật gân",
    desc: "Tại một thành phố hư cấu Jungjin, một nhóm người săn quỷ được gọi “Bộ đếm”, họ làm nhiệm vụ tìm kiếm và trục xuất những linh hồn ác quỷ thoát khỏi thế giới bên kia để có được sự bất tử. Những linh hồn ác quỷ tìm kiếm và chiếm hữu vật chủ của mình là những người địa phương, những tên sát nhân hoặc những người bạo lực muốn giết người, khuyến khích vật chủ giết người và hấp thụ linh hồn của nạn nhân. Những người có thể tham gia hội săn quỷ là những người đã từng hôn mê, họ đứng giữa ranh giới sự sống và cái chết, họ liên kết với linh hồn cộng sự từ Yung, chiếm hữu và mang lại cho họ cơ thể và ý thức hoàn toàn khỏe mạnh cùng với sức mạnh siêu phàm và khả năng siêu nhiên. Ba thành viên của nhóm “Bộ đếm” là Ga Mo-tak (Yoo Jun-sang), Do Ha-na (Kim Se-jeong) và Chu Mae-ok (Yeom Hye-ran). Họ cùng nhau làm việc tại quán Mì Của Chị, và cũng là nơi ẩn náu của họ.",
    credit: "“The Uncanny Counter 2” © tvN."
  },
  {
    trailer: "POHjn5U8Unw", title: "Unlocked", year: 2023, min: 117, genre: "Tội phạm, Tâm lý, Kinh dị, Giật gân",
    desc: "Phim xoay quanh Lee Na Mi (Chun Woo Hee) - nhân viên tiếp thị bình thường, gắn chặt cuộc sống với chiếc điện thoại. Sau một đêm say sưa với bạn bè, cô ngủ quên trên xe buýt và làm rơi máy. Kẻ nhặt được là Jun Yeong (Im Si Wan) - một tay sát nhân hàng loạt, không danh tính, không điện thoại riêng. Hắn cố tình làm hỏng máy, dụ Na Mi đến tiệm sửa để lấy lại, rồi âm thầm cài phần mềm gián điệp vào đó. Từ đây mọi bí mật của cô bị hắn nắm trong tay, và hắn lần lượt cắt đứt các mối quan hệ của cô từ bố, đồng nghiệp đến cô bạn thân.",
    credit: "“Unlocked” © Netflix."
  },
  {
    trailer: "MjIm27-goAs", title: "Extraordinary Attorney Woo", totalEps: 16, year: 2022, runtime: "70-75 phút/tập", genre: "Pháp lý",
    desc: "Nữ luật sư kỳ lạ Woo Young Woo kể câu chuyện về Woo Young-woo, một luật sư mắc chứng rối loạn phổ tự kỷ, làm việc tại một công ty luật lớn. Cô ấy có chỉ số IQ cao 164, trí nhớ siêu phàm và cách suy nghĩ sáng tạo, tuy nhiên chỉ số EQ thấp và kỹ năng xã hội của cô bị mai một.",
    credit: "“Extraordinary Attorney Woo” © Netflix."
  },
  {
    trailer: "Q2KY5rsbsHA", title: "My Liberation Notes", totalEps: 16, year: 2022, runtime: "60-68 phút/tập", genre: "Chính kịch, Tâm lý, Lãng mạn",
    desc: "Phim là câu chuyện về ba chị em ruột và một người lạ bí ẩn mong muốn được “giải phóng” khỏi cuộc sống bực bội của họ. Lấy bối cảnh ở làng Sanpo, một nơi mà nhiều người rời đi hơn là chuyển đến, ba chị em Yeom, Mi Jung, Chang Hee và Ki Jung đều muốn thoát khỏi một cuộc sống bị tắc nghẽn bởi 'không có câu trả lời'. Một ngày nọ, một người đàn ông bí ẩn tên là ông Goo đột nhiên chuyển đến khu phố của họ. Anh ta là một kẻ say xỉn và có vẻ như anh có nhiều gánh nặng và bí mật.",
    credit: "“My Liberation Notes” © Netflix."
  },
  {
    trailer: "EeSN1zRTp84", title: "The Parades", year: 2024, min: 132, genre: "Chính kịch, Kỳ ảo, Tâm lý, Lãng mạn",
    desc: "Người mẹ đơn thân Minako tỉnh dậy trên bãi biển hoang tàn sau một trận động đất lớn và điên cuồng đi tìm cậu con trai thất lạc của mình.",
    credit: "“The Parades” © Netflix."
  },
  {
    trailer: "rOYh4Kk3MBI", title: "House of Ninjas", totalEps: 8, year: 2024, runtime: "51-55 phút/tập", genre: "Chính kịch, Hành động, Gia đình, Giật gân",
    desc: "Câu chuyện xoay quanh gia tộc Tawara—những hậu duệ ninja (shinobi) cuối cùng tại Nhật Bản thời hiện đại đã “rửa tay gác kiếm” suốt 6 năm sau bi kịch mất đi người con trai cả.",
    credit: "“House of Ninjas” © Netflix."
  },
  {
    trailer: "kn_nZ3_M1s8", title: "The Apothecary Diaries", totalEps: 24, year: 2024, runtime: "22-24 phút/tập", genre: "Cổ trang, Trinh thám, Bí ẩn, Hài lãng mạn",
    desc: "Lấy bối cảnh ở một quốc gia hư cấu dựa trên Đế quốc Trung Hoa trong thời nhà Đường, và thường tham chiếu đến kiến thức gần hơn với triều đại nhà Minh, bộ truyện kể về Miêu Miêu, một cô gái trẻ làm việc như một dược sĩ trong một khu đèn đỏ, người đã bị bắt cóc và bán cho Cung điện Hoàng gia như một người hầu bị bắt làm nô lệ. Cô vẫn giữ được tính cách tò mò và lập dị của mình và có kế hoạch làm việc ở đó cho đến khi hai năm phục vụ của cô kết thúc. Sau khi biết rằng những đứa con mới sinh và các phi tần của hoàng đế bị bệnh nặng, cô bắt đầu điều tra nguyên nhân. Sử dụng kinh nghiệm của mình với tư cách là một dược sĩ, cô đã giải quyết thành công bí ẩn về căn bệnh của họ. Mặc dù cô định giữ ẩn danh, hành động của cô đã thu hút sự chú ý của Nhâm Thị, một hoạn quan có ảnh hưởng. Sau đó, cô đảm nhận việc giải quyết những bí ẩn cho triều đình.",
    credit: "“The Apothecary Diaries” © Netflix."
  },
  {
    trailer: "4QO5_PEHwcE", title: "Frieren: Beyond Journey's End", totalEps: 28, year: 2024, runtime: "24-26 phút/tập", genre: "Chính kịch, Phiêu lưu, Kỳ ảo",
    desc: "Nhiều thập kỷ sau khi nhóm của cô đánh bại Quỷ vương, đám tang của một người bạn cũ đã đưa phù thủy yêu tinh Frieren vào cuộc hành trình khám phá bản thân.",
    credit: "“Frieren: Beyond Journey's End” © Netflix."
  },
  {
    trailer: "NIsXgYoHlB8", teaser: "qPSydet6BaI", title: "The Glory 2", totalEps: 8, year: 2023, runtime: "51-55 phút/tập", genre: "Chính kịch, Trả thù, Giật gân",
    desc: "Một cựu nạn nhân của bạo lực học đường tìm cách trả thù những kẻ bắt nạt mình sau khi nhận công việc giáo viên chủ nhiệm tại trường tiểu học của con của kẻ bắt nạt.",
    credit: "“The Glory 2” © Netflix."
  },
  {
    trailer: "IOONLFwpfh0", teaser: "TSHpLSU6EgY", title: "The Glory", totalEps: 8, year: 2022, runtime: "51-55 phút/tập", genre: "Chính kịch, Trả thù, Giật gân",
    desc: "Một cựu nạn nhân của bạo lực học đường tìm cách trả thù những kẻ bắt nạt mình sau khi nhận công việc giáo viên chủ nhiệm tại trường tiểu học của con của kẻ bắt nạt.",
    credit: "“The Glory” © Netflix."
  },
  {
    trailer: "2_FxPYVHTns", teaser: "AXPzXkPvoeQ", title: "My Demon", totalEps: 16, year: 2023, runtime: "70 phút/tập", genre: "Kỳ ảo, Lãng mạn, Hài lãng mạn",
    desc: "Bộ phim là câu chuyện về cuộc hôn nhân hợp đồng giữa nữ thừa kế của một tập đoàn Do Do-hee (Kim Yoo-jung) và Jeong Gu-won (Song Kang), một con quỷ tạm thời mất đi sức mạnh của mình. Nhờ sự mất mát nhất thời này mà họ đã có những phút giây hạnh phúc bên nhau. Trải qua nhiều sóng gió, cuối cùng thì họ có thể sống những ngày tháng hạnh phúc bên nhau.",
    credit: "“My Demon” © Netflix."
  },
  {
    trailer: "50kLmhGpt1s", teaser: "M9GJ4tq59-g", title: "Alchemy Of Souls", totalEps: 20, year: 2022, runtime: "60 phút/tập", genre: "Kỳ ảo, Lãng mạn, Lịch sử, Hành động",
    desc: "Lấy bối cảnh một đất nước hư cấu tên là Daeho không tồn tại trong lịch sử, bộ phim nói về tình yêu và sự trưởng thành của những pháp sư trẻ khi họ vượt qua số phận nghiệt ngã nhờ một phép thuật được gọi là “thuật hoàn hồn”, cho phép linh hồn nhập vào cơ thể người khác. Phim kể về câu chuyện của một sát thủ tên là Naksu có linh hồn vô tình bị mắc kẹt bên trong cơ thể yếu ớt của Mu-deok - người hầu của Jang Uk.",
    credit: "“Alchemy Of Souls” © Netflix."
  },
  {
    trailer: "tirvbACXiH0", teaser: "D_0gjgW_iFo", title: "Alchemy Of Souls 2", totalEps: 10, year: 2023, runtime: "60 phút/tập", genre: "Kỳ ảo, Lãng mạn, Lịch sử, Hành động",
    desc: "Ba năm sau thảm kịch khiến Mu-deok chạy loạn và giết hại những người vô tội, do Jin Mu lên kế hoạch, Jang Uk, người đã trở về từ cõi chết nhờ viên băng thạch quyền năng bên trong cơ thể, trở thành một kẻ săn lùng tàn nhẫn những kẻ hoàn hồn và ngày càng trở nên cô lập do quá đau lòng trước cái chết của người mình yêu—Naksu. Sau đó, anh gặp người thừa kế bí ẩn của Jinyowon, Jin Bu-yeon, người giống Naksu.",
    credit: "“Alchemy Of Souls 2” © Netflix."
  },
  {
    trailer: "FKj6ItKum6k", teaser: "VgzrPBDeGoY", title: "20th Century Girl", year: 2022, min: 119, genre: "Chính kịch, Lãng mạn, Đời sống",
    desc: "Bộ phim lấy bối cảnh năm 1999 kể về cuộc sống của nữ sinh trung học Na Bo-ra (Kim Yoo-jung). Trước khi sang Mỹ phẫu thuật tim, người bạn thân Yeon-du (Roh Yoon-seo) nhờ cô tìm hiểu Baek Hyun-jin (Park Jung-woo),. Bo-ra đồng ý và lên kế hoạch tiếp cận Hyun-jin. Bo-ra nhanh chóng bị bạn thân của Hyun-jin - Poong Woon-ho (Byeon Woo-seok) phát hiện. Nhờ vào sự giúp sức của Woon-ho, cô nhanh chóng lấy được mọi thông tin của đối phương. Cũng từ lúc này Bo-ra chợt nhận ra mình có tình cảm với Woon-ho.",
    credit: "“20th Century Girl” © Netflix."
  },
  {
    trailer: "q0KVndy_O3E", title: "Scarlet Heart Ullavee", year: 2026,
    episodes: [
      { name: "Tập 1 [1/5]", yt: "hVb9oHwYDqk" },
      { name: "Tập 1 [2/5]", yt: "N28DnwOsIWM" },
      { name: "Tập 1 [3/5]", yt: "2GvmVs0Jjew" },
      { name: "Tập 1 [4/5]", yt: "vNwhz3ASC8M" },
      { name: "Tập 1 [5/5]", yt: "vCeznP721jI" },
      { name: "Tập 2 [1/5]", yt: "O3nvK_gcoDQ" },
      { name: "Tập 2 [2/5]", yt: "XMeRzBBgzzI" },
      { name: "Tập 2 [3/5]", yt: "8lbZD6V0fY0" },
      { name: "Tập 2 [4/5]", yt: "DoY-xzJMwd4" },
      { name: "Tập 2 [5/5]", yt: "XqJ-tZ_36Gw" }
    ], totalEps: 18, runtime: "60-74 phút/tập", genre: "Lịch sử, Lãng mạn, Bi kịch, Kỳ ảo",
    desc: "Được đưa xuyên thời gian bởi một chuỗi sự kiện bí ẩn, Na Boon (Tontawan Tantivejakul) từ thời hiện đại thấy mình tỉnh dậy trong thân xác của Fong Nuan, một nữ quý tộc trẻ sống ở Ullavee, một vương quốc cổ đại giáp biên giới Trung Quốc, Lan Na và Myanmar. Khi cô phải vật lộn để thích nghi với những phong tục và chuẩn mực xã hội xa lạ của thời đại, cô bị cuốn vào một cuộc đấu tranh quyền lực khốc liệt giữa các hoàng tử đối địch tranh giành ngai vàng. Giữa những âm mưu chốn cung đình và những liên minh thay đổi, cô thấy mình ngày càng bị thu hút bởi các hoàng tử, phải cân bằng giữa tình yêu và những hiểm nguy của chính trị cung đình.",
    credit: "“Scarlet Heart Ullavee” © GMMTV."
  },
  {
    trailer: "whry_7Bh1a8", title: "Oxytoxin", year: 2026, totalEps: 10, runtime: "50-54 phút/tập", genre: "Chính kịch, Lãng mạn",
    desc: "Tại trường Saint Cecilia, một trường nữ sinh, luật lệ và trật tự được đặt lên hàng đầu, ngoại trừ “Toxxxxin”, băng nhóm học sinh nổi tiếng của trường. Đứng đầu băng nhóm là Aidao (Nonthakarn Kaewobchoey), con gái của một chính trị gia có thế lực, cùng với Gale (Jittanan Sirisamrit), Chelsea (Yosita Wasuphiruk) và Meimei (Sabsima Payakharn), những kẻ được biết đến rộng rãi trong trường. Bước ngoặt bắt đầu khi Aidao gặp Junjai (Chanitsiri Ratananimit), một học sinh được học bổng, người đã bị bắt nạt đến mức suy sụp nhưng lại có ngoại hình giống hệt cô gái trong mộng của Aidao. Aidao kéo Junjai vào nhóm của họ, biến cô từ một nạn nhân thành một nữ hoàng mới, giúp cô theo đuổi ước mơ trở thành người mẫu và nhà thiết kế. Nhưng thực tế không tươi đẹp như trong mơ của họ. Các cô gái phải đối mặt với những thử thách đáng gờm, bao gồm cả những trò chơi chính trị của người lớn, thế lực đen tối của gia đình họ và áp lực xã hội sẵn sàng hủy hoại tất cả chỉ bằng một cái búng tay.",
    credit: "“Oxytoxin” © GMMTV / Netflix."
  },
  {
    trailer: "1c3FJXZBmIk", teaser: "2i25asQZvmM", title: "The Gifted", year: 2018,
    episodes: [
      { name: "Tập 1 [1/4]", yt: "fwNfV6A1jn8" },
      { name: "Tập 1 [2/4]", yt: "gOUaNmG2fXg" },
      { name: "Tập 1 [3/4]", yt: "tgte9el0xGA" },
      { name: "Tập 1 [4/4]", yt: "KZO7-OYJe48" },
      { name: "Tập 2 [1/4]", yt: "Q-ph5EZ16LQ" },
      { name: "Tập 2 [2/4]", yt: "myMAcBcNUkY" },
      { name: "Tập 2 [3/4]", yt: "H00WnILSmYI" },
      { name: "Tập 2 [4/4]", yt: "7TmvnkArEaE" },
      { name: "Tập 3 [1/4]", yt: "e6XaUC8zoBY" },
      { name: "Tập 3 [2/4]", yt: "UeJDGqbSpJg" },
      { name: "Tập 3 [3/4]", yt: "C1RhZjysg3A" },
      { name: "Tập 3 [4/4]", yt: "EHpRrqSTe_M" },
      { name: "Tập 4 [1/4]", yt: "BKFGi3H1GHg" },
      { name: "Tập 4 [2/4]", yt: "MARk4Yl-yOI" },
      { name: "Tập 4 [3/4]", yt: "xBO_k6QXJrA" },
      { name: "Tập 5 [1/4]", yt: "o4lezBSG2TA" },
      { name: "Tập 5 [2/4]", yt: "zzcGdpKKc4I" },
      { name: "Tập 5 [3/4]", yt: "JCuquUjVCRk" },
      { name: "Tập 5 [4/4]", yt: "zpUckJV8XVY" },
      { name: "Tập 6 [1/4]", yt: "hYC5mhr2K1g" },
      { name: "Tập 6 [2/4]", yt: "dmVS6ZC1Yho" },
      { name: "Tập 6 [3/4]", yt: "MniPFIzNRwA" },
      { name: "Tập 6 [4/4]", yt: "HCdDduqUfVs" },
      { name: "Tập 7 [3/4]", yt: "ALManawU5GM" },
      { name: "Tập 7 [4/4]", yt: "lQ4Jq-IE43g" },
      { name: "Tập 8 [1/4]", yt: "Ylg-OrCLEQI" },
      { name: "Tập 8 [3/4]", yt: "PDnAYJ2gfrM" },
      { name: "Tập 8 [4/4]", yt: "Bzfx8ua-Upc" },
      { name: "Tập 9 [1/4]", yt: "dS4jNeUJJYY" },
      { name: "Tập 9 [2/4]", yt: "W8XFm5joZyE" },
      { name: "Tập 9 [3/4]", yt: "NaN4W0eLQZM" },
      { name: "Tập 9 [4/4]", yt: "1gt5SP9008g" },
      { name: "Tập 10 [1/4]", yt: "vgL9lauwIdE" },
      { name: "Tập 10 [2/4]", yt: "suWudD3hPlU" },
      { name: "Tập 10 [3/4]", yt: "HyT9ncONYTU" },
      { name: "Tập 10 [4/4]", yt: "074Q6m5r-6k" },
      { name: "Tập 11 [1/4]", yt: "FgbcH7ymWgA" },
      { name: "Tập 11 [2/4]", yt: "R5-aU9jnK6I" },
      { name: "Tập 11 [3/4]", yt: "PbKy2ReUS6M" },
      { name: "Tập 11 [4/4]", yt: "jjw-7-_NVZc" },
      { name: "Tập 12 [1/4]", yt: "YCYfgJ2FD3g" },
      { name: "Tập 12 [2/4]", yt: "WHvbSCRF91k" },
      { name: "Tập 12 [3/4]", yt: "9oVCI7RJaPQ" },
      { name: "Tập 12 [4/4]", yt: "ZJTVoO7k2uA" },
      { name: "Tập 13 [1/4]", yt: "HdiDLRoe2so" },
      { name: "Tập 13 [2/4]", yt: "eFnbuQWaERI" },
      { name: "Tập 13 [3/4]", yt: "azth1RCdnMg" },
      { name: "Tập 13 [4/4]", yt: "VtlUMEIXEZI" }
    ],
    totalEps: 13, runtime: "50 phút/tập", genre: "Học đường, Siêu nhiên",
    desc: "Ở trường trung học Ritdha có một hệ thống phân cấp lớp học dựa trên điểm số của các học sinh, lớp càng cao thì càng được hưởng nhiều đặc quyền. Pang, nhân vật chính, là một học sinh lớp 10 thuộc lớp VIII, lớp thấp nhất trong hệ thống cấp bậc và gần như không có cơ hội được thăng cấp. Mọi chuyện bắt đầu khi Pang tham dự kỳ thi xếp lớp của trường, đây là một cơ hội cho các học sinh lớp thấp được thăng lớp lên lớp cao hơn. Và Pang được thăng lên lớp Gifted - lớp đặc biệt nhất, đứng đầu toàn trường, mỗi khóa chỉ có một số ít các học sinh được gia nhập. Sau khi học tại lớp một thời gian, Pang cảm thấy có điều gì đó kỳ lạ về lớp Gifted. Cậu và các học sinh lớp Gifted đã khám phá ra những năng lực tiềm ẩn bên trong họ, đây chính là một trong số những bí mật của lớp Gifted. Pang và các học sinh Gifted khác phải trải qua một quá trình để phát triển năng lực bản thân, khám phá bí mật đằng sau lớp Gifted và dỡ bỏ hệ thống phân cấp lớp học đang gây ra nhiều sự bất công giữa các học sinh trong trường qua nhiều thế hệ.",
    credit: "“The Gifted” © GMMTV / GMM 25."
  },
  {
    trailer: "wB-F9hvQKRU", teaser: "q-BnsfyemnY", title: "The Gifted: Graduation", year: 2020,
    episodes: [
      { name: "Tập 1 [1/4]", yt: "GVM0gMs_Rp4" },
      { name: "Tập 1 [2/4]", yt: "7EtuveXThP4" },
      { name: "Tập 1 [3/4]", yt: "qZ6Tfd7l3NU" },
      { name: "Tập 1 [4/4]", yt: "pZzGIVssqhQ" },
      { name: "Tập 2 [1/4]", yt: "M8zGHD10u6k" },
      { name: "Tập 2 [2/4]", yt: "H8bO0lT5Fm0" },
      { name: "Tập 2 [3/4]", yt: "biWCTmMj8tg" },
      { name: "Tập 2 [4/4]", yt: "cpi4BU3rF9o" },
      { name: "Tập 3 [1/4]", yt: "J-pX8mCH7lo" },
      { name: "Tập 3 [2/4]", yt: "rRep30Z591A" },
      { name: "Tập 3 [3/4]", yt: "zPQZCBBgXIk" },
      { name: "Tập 3 [4/4]", yt: "luSTykfcbpA" },
      { name: "Tập 4 [1/4]", yt: "B7FW7p7frdk" },
      { name: "Tập 4 [2/4]", yt: "udRc12YOqoU" },
      { name: "Tập 4 [3/4]", yt: "fGX629vcFM8" },
      { name: "Tập 4 [4/4]", yt: "WdJG81pOWk0" },
      { name: "Tập 5 [1/4]", yt: "ofo2kwTNnx8" },
      { name: "Tập 5 [2/4]", yt: "qxGCvVVZP_c" },
      { name: "Tập 5 [3/4]", yt: "0cpUJLR0g_k" },
      { name: "Tập 5 [4/4]", yt: "usOgQyxUbFU" },
      { name: "Tập 6 [1/4]", yt: "pKV_E6CGUjY" },
      { name: "Tập 6 [2/4]", yt: "G4p32Qhi0FE" },
      { name: "Tập 6 [3/4]", yt: "5thWZpUdqpw" },
      { name: "Tập 6 [4/4]", yt: "DjZOXunnp8w" },
      { name: "Tập 7 [1/4]", yt: "DYu8uCybMEY" },
      { name: "Tập 7 [2/4]", yt: "YFtcthIk4bM" },
      { name: "Tập 7 [3/4]", yt: "iS2sk2nucjk" },
      { name: "Tập 7 [4/4]", yt: "xLcKjVlM_w8" },
      { name: "Tập 8 [1/4]", yt: "aOv6ZO6PfOE" },
      { name: "Tập 8 [2/4]", yt: "cuKtKya-mVU" },
      { name: "Tập 8 [3/4]", yt: "NEaWvM7sopE" },
      { name: "Tập 8 [4/4]", yt: "XCjALnCX9Oo" },
      { name: "Tập 9 [1/4]", yt: "gwF-BfmCC1E" },
      { name: "Tập 9 [2/4]", yt: "EncY92_us0w" },
      { name: "Tập 9 [3/4]", yt: "03pZWjgcUgU" },
      { name: "Tập 9 [4/4]", yt: "mDq1QOfEdwc" },
      { name: "Tập 10 [1/4]", yt: "zsu5BubdFj8" },
      { name: "Tập 10 [2/4]", yt: "nuk6C1vIrP8" },
      { name: "Tập 10 [3/4]", yt: "PBSpHAT7n3A" },
      { name: "Tập 10 [4/4]", yt: "6nkTpLhgiBE" },
      { name: "Tập 11 [1/4]", yt: "LHwsGl_IZ6Q" },
      { name: "Tập 11 [2/4]", yt: "-8TIScoJ2SU" },
      { name: "Tập 11 [3/4]", yt: "R6YBYX8uxXo" },
      { name: "Tập 11 [4/4]", yt: "zV3Qvf01NVI" },
      { name: "Tập 12 [1/4]", yt: "gA32oY3AK8Y" },
      { name: "Tập 12 [2/4]", yt: "-Cs0ZGw-hcM" },
      { name: "Tập 12 [3/4]", yt: "BJnix_vwd0U" },
      { name: "Tập 12 [4/4]", yt: "YLnaXzSlPRM" },
      { name: "Tập 13 [1/4]", yt: "6GMkrOfTTB0" },
      { name: "Tập 13 [2/4]", yt: "mXYNHFf1sUQ" },
      { name: "Tập 13 [3/4]", yt: "b30LrCA22c0" },
      { name: "Tập 13 [4/4]", yt: "OT4-K1Jes9g" }
    ],
    totalEps: 13, runtime: "50 phút/tập", genre: "Học đường, Siêu nhiên",
    desc: "Lấy bối cảnh hai năm sau phần 1. Một năm trước, trong khi Hiệu trưởng Supot đang họp với Bộ Giáo dục, một vụ đánh bom đã xảy ra ngay tại phòng họp này. Hung thủ được cho là lớp Gifted khóa 15, vì vậy Bộ đã ra lệnh đóng cửa lớp Gifted. Thế nhưng hung thủ thật sự không phải lớp Gifted mà là một nhóm học sinh khác, và trong trận đánh bom này Namtarn đã bị thương nặng và phải ra nước ngoài điều trị. Sau khi lấy lại được ký ức, Pang cùng Wave và toàn thể lớp Gifted khóa 15 tiếp tục cuộc chiến chống lại thầy Hiệu trưởng Supot và hệ thống cấp bậc lớp dựa trên điểm số đã gây ra nhiều sự bất công suốt bao năm qua trong trường. Thế nhưng khi kế hoạch đã thành, họ lại vô tình phát hiện ra một bí mật to lớn hơn liên quan đến kế hoạch thật sự của Hiệu trưởng Supot. Cùng sự giúp sức của các học sinh Gifted khóa 16, bao gồm Time, Grace và Third, liệu họ có thành công hay không?",
    credit: "“The Gifted: Graduation” © GMMTV / GMM 25."
  },
  {
    trailer: "QbU4B3r2uvA", title: "Blacklist", year: 2019,
    episodes: [
      { name: "Tập 1 [1/4]", yt: "VcLBOlLUlTk" },
      { name: "Tập 1 [2/4]", yt: "6N0RaRwK2pQ" },
      { name: "Tập 1 [3/4]", yt: "DGQNLl8UdfI" },
      { name: "Tập 1 [4/4]", yt: "K_wwE7yYMLE" },
      { name: "Tập 2 [1/4]", yt: "TKNKEsWApiA" },
      { name: "Tập 2 [2/4]", yt: "VaVqwGAOx7Q" },
      { name: "Tập 2 [3/4]", yt: "1Wx_ZDjQY7g" },
      { name: "Tập 2 [4/4]", yt: "5_Olb78rSaU" },
      { name: "Tập 3 [1/4]", yt: "g192l5BxlmI" },
      { name: "Tập 3 [2/4]", yt: "bBb8xXU6GLo" },
      { name: "Tập 3 [3/4]", yt: "0C9pK2FI170" },
      { name: "Tập 3 [4/4]", yt: "UVQgHMvSoSo" },
      { name: "Tập 4 [1/4]", yt: "CTMhzzpG4PQ" },
      { name: "Tập 4 [2/4]", yt: "6fxCgxJdZ2k" },
      { name: "Tập 4 [3/4]", yt: "oxgIRs8NiI0" },
      { name: "Tập 4 [4/4]", yt: "z_5nmvjsCwg" },
      { name: "Tập 5 [1/4]", yt: "2aYEyjXT5y0" },
      { name: "Tập 5 [2/4]", yt: "ng4CqnG-u6M" },
      { name: "Tập 5 [3/4]", yt: "VgPc_UKm-ZQ" },
      { name: "Tập 5 [4/4]", yt: "hyfAMpKZvKk" },
      { name: "Tập 6 [1/4]", yt: "fVFODLCt_hc" },
      { name: "Tập 6 [2/4]", yt: "TQMYFoplL40" },
      { name: "Tập 6 [3/4]", yt: "z-9D973pP7g" },
      { name: "Tập 6 [4/4]", yt: "L22TpHE_dpo" },
      { name: "Tập 7 [1/4]", yt: "SZfemENPYDc" },
      { name: "Tập 7 [2/4]", yt: "3xnyTiEJ2zk" },
      { name: "Tập 7 [3/4]", yt: "V8t7iHGeVyQ" },
      { name: "Tập 7 [4/4]", yt: "RAInSa1s_Yo" },
      { name: "Tập 8 [1/4]", yt: "Ec6UT2qsrgw" },
      { name: "Tập 8 [2/4]", yt: "pq9rVt7Jp48" },
      { name: "Tập 8 [3/4]", yt: "aRzUZPW86sI" },
      { name: "Tập 8 [4/4]", yt: "F8m8US0l0e8" },
      { name: "Tập 9 [1/4]", yt: "s5LAR4GTDW0" },
      { name: "Tập 9 [2/4]", yt: "pxrZ1BGI0wc" },
      { name: "Tập 9 [3/4]", yt: "kEzO3qTX2k0" },
      { name: "Tập 9 [4/4]", yt: "a7BrkCaMT-Q" },
      { name: "Tập 10 [1/4]", yt: "K6sn1MfK1rQ" },
      { name: "Tập 10 [2/4]", yt: "4deR42jrS9A" },
      { name: "Tập 10 [3/4]", yt: "aL-QnTJ3ovw" },
      { name: "Tập 10 [4/4]", yt: "kHXlnupiBf4" },
      { name: "Tập 11 [1/4]", yt: "K5zLQ9Psuzw" },
      { name: "Tập 11 [2/4]", yt: "nFayn0JBrZA" },
      { name: "Tập 11 [3/4]", yt: "XZZfDwzfqGc" },
      { name: "Tập 11 [4/4]", yt: "TdqxuCniGKk" },
      { name: "Tập 12 [1/4]", yt: "2W0WyE2ukhU" },
      { name: "Tập 12 [2/4]", yt: "5M_Z9p9q1WQ" },
      { name: "Tập 12 [3/4]", yt: "cPHSbEYpJtE" },
      { name: "Tập 12 [4/4]", yt: "0pzmHc3QRpU" }
    ],
    totalEps: 12, runtime: "50 phút/tập", genre: "Chính kịch, Hành động, Lãng mạn",
    desc: "Akeanan là một ngôi trường không chỉ nổi tiếng về thành tích giáo dục và thể thao mà còn về những bí mật của nó. Bí ẩn xung quanh sự biến mất của Fah (Ploy Sornarin), một học sinh của trường, đã khiến em trai của cô là Traffic (Korapat Kirdpan) đến học tại Akeanan. Tại Lớp 10/6, anh đã gặp Andrew (Wachirawit Ruangwiwat), Highlight (Pawat Chittsawangdee), Title (Sattabut Laedeke), Jim Bae (Kanaphan Puitrakul) và Bantad (Thanatsaran Samthonglai). Họ đều là thành viên của một nhóm bí mật được gọi là “Blacklist” với mục tiêu là điều tra những sự việc bí ẩn xảy ra trong trường học này. Traffic đã được giáo viên của trường mời tham gia nhóm nói trên. Ngoài việc tìm hiểu những gì đã xảy ra với Fah, “Blacklist” cũng sẽ khám phá một số bí mật đen tối của Akeanan.",
    credit: "“Blacklist” © GMMTV / GMM 25."
  },
  {
    trailer: "VJTDTI_Tol8", title: "Payback", year: 2026, totalEps: 10, runtime: "43 phút/tập", genre: "Chính kịch, Lãng mạn, Báo thù",
    desc: "Chuyển thể từ webtoon nổi tiếng cùng tên của Hàn Quốc, kể về Sun – chàng trai giao hàng mang quá khứ đau thương quyết định dấn thân vào showbiz để trả thù người yêu cũ đã phản bội mình. Tại công ty giải trí, anh gặp gỡ và nảy sinh mối quan hệ phức tạp với vị giám đốc quyền lực Jay.",
    credit: "“Payback” © iQIYI."
  },
  {
    trailer: "jAn35FB8Ecs", title: "Coroner's Diary", year: 2025,
    episodes: [
      { name: "Tập 1 [VIETSUB]", yt: "KFNYnKrdn8A" },
      { name: "Tập 1 [THUYẾT MINH]", yt: "CEZYQQEBjb4" },
      { name: "Tập 2 [VIETSUB]", yt: "Er2qJ3RS_C0" },
      { name: "Tập 2 [THUYẾT MINH]", yt: "STdLh_fFVt8" },
      { name: "Tập 3 [VIETSUB]", yt: "bP-uDUzvmZs" },
      { name: "Tập 3 [THUYẾT MINH]", yt: "X6C4ItLRgQM" },
      { name: "Tập 4 [VIETSUB]", yt: "UYg1n_frqVM" },
      { name: "Tập 4 [THUYẾT MINH]", yt: "YIdLxj3-Png" }
    ],
    totalEps: 38, runtime: "42 phút/tập", genre: "Chính kịch, Cổ trang, Lãng mạn, Trinh thám",
    desc: "Thẩm Hoản - con gái Đại Lý Tự khanh Thẩm Nghị - sống sót sau vụ án diệt môn của gia đình, phải ẩn thân dưới thân phận Tần Hoản, cửu tiểu thư nhà họ Tần ở Kinh Châu, và trở thành nữ ngỗ tác (pháp y cổ đại) vừa phá án vừa tìm sự thật về cái chết oan của cha.",
    credit: "“Coroner's Diary” © iQIYI."
  },
  {
    trailer: "BHOI8Jf6hNk", title: "The Wanted Detective", year: 2025,
    episodes: [
      { name: "Tập 1 [VIETSUB]", yt: "fbkw160SJq8" },
      { name: "Tập 1 [THUYẾT MINH]", yt: "ZROMry6xhGM" },
      { name: "Tập 2 [VIETSUB]", yt: "-vvg9bwdEnA" },
      { name: "Tập 2 [THUYẾT MINH]", yt: "_kbD8mGmYUY" }
    ],
    totalEps: 36, runtime: "44 phút/tập", genre: "Trinh thám, Cổ trang, Bí ẩn, Võ hiệp",
    desc: "Tiêu Tề Minh — thần thám lừng danh của Đại Tề — bị gài bẫy mang tội sát hại sư phụ và phản quốc đúng ngày cưới, buộc phải bỏ trốn. Ba năm sau, anh trở lại kinh thành dưới thân phận mới Tiêu Bắc Minh, cùng sư muội Chung Tuyết Mạn và nhóm đồng đội lần theo manh mối phá giải hàng loạt kỳ án, từng bước vạch trần tổ chức Dạ Sát và âm mưu đứng sau.",
    credit: "“The Wanted Detective” © iQIYI."
  },
  {
    trailer: "jhw2AeVpqWk", title: "A Lonely Hero's Journey", year: 2025,
    episodes: [
      { name: "Tập 1 [VIETSUB]", yt: "QJpap54ZdK8" },
      { name: "Tập 1 [THUYẾT MINH]", yt: "G_OwNHab2BU" },
      { name: "Tập 2 [VIETSUB]", yt: "7AGUjLgOPws" },
      { name: "Tập 2 [THUYẾT MINH]", yt: "6phTm_5-0D8" },
      { name: "Tập 3 [VIETSUB]", yt: "o2Tz8xdbLXE" },
      { name: "Tập 3 [THUYẾT MINH]", yt: "f02eV4X8Wrc" },
      { name: "Tập 4 [VIETSUB]", yt: "eSLIv2ogvn0" },
      { name: "Tập 4 [THUYẾT MINH]", yt: "G8Egqn_m2Pc" },
      { name: "Tập 5 [VIETSUB]", yt: "KFOZby4LS48" },
      { name: "Tập 5 [THUYẾT MINH]", yt: "Ex1wc4WvXGE" },
      { name: "Tập 6 [THUYẾT MINH]", yt: "UT91pWcS0AQ" },
      { name: "Tập 7 [THUYẾT MINH]", yt: "oNxtA_mH5uY" },
      { name: "Tập 8 [THUYẾT MINH]", yt: "95RWB8coxmE" },
      { name: "Tập 9 [THUYẾT MINH]", yt: "0lHzdK7Ot8g" },
      { name: "Tập 10 [THUYẾT MINH]", yt: "itZMNJ2J2bA" },
      { name: "Tập 11 [THUYẾT MINH]", yt: "5crSigQj4vo" },
      { name: "Tập 12 [THUYẾT MINH]", yt: "2j-dhJgE9vY" },
      { name: "Tập 13 [THUYẾT MINH]", yt: "ektXp9r_SeM" },
      { name: "Tập 14 [THUYẾT MINH]", yt: "2rVmTY_v1RM" },
      { name: "Tập 15 [THUYẾT MINH]", yt: "cCp0a-6ydJo" },
      { name: "Tập 16 [THUYẾT MINH]", yt: "Zm-QhagMl74" },
      { name: "Tập 17 [THUYẾT MINH]", yt: "YZrG9P9gcKI" },
      { name: "Tập 18 [THUYẾT MINH]", yt: "JV40NwpHels" },
      { name: "Tập 19 [THUYẾT MINH]", yt: "gWRUHoHOgik" },
      { name: "Tập 20 [THUYẾT MINH]", yt: "GLnxeh_8nBQ" },
      { name: "Tập 21 [THUYẾT MINH]", yt: "9-2eX_2sVvU" },
      { name: "Tập 22 [THUYẾT MINH]", yt: "vaTJYnCBQKw" },
      { name: "Tập 23 [THUYẾT MINH]", yt: "PEj1GcSq0TY" },
      { name: "Tập 24 [THUYẾT MINH]", yt: "15-uDlfhAx8" },
      { name: "Tập 25 [THUYẾT MINH]", yt: "DN89_cTlXJ0" },
      { name: "Tập 26 [THUYẾT MINH]", yt: "x8_oG3gJk6o" },
      { name: "Tập 27 [THUYẾT MINH]", yt: "pFsgTeH80N4" },
      { name: "Tập 28 [THUYẾT MINH]", yt: "uWrFP4bzcXY" },
      { name: "Tập 29 [THUYẾT MINH]", yt: "5KDfnS1adsI" },
      { name: "Tập 30 [THUYẾT MINH]", yt: "Ud8w8G5g6No" },
      { name: "Tập 31 [THUYẾT MINH]", yt: "mDubj4aIqEA" },
      { name: "Tập 32 [THUYẾT MINH]", yt: "Av5lYpHTxmw" },
      { name: "Tập 33 [THUYẾT MINH]", yt: "KkJveSo_RdI" },
      { name: "Tập 34 [THUYẾT MINH]", yt: "QESfeVU7XDM" },
      { name: "Tập 35 [THUYẾT MINH]", yt: "ag0QDNbYUc4" },
      { name: "Tập 36 [THUYẾT MINH]", yt: "n3T5QvFUjlo" }
    ],
    totalEps: 36, runtime: "45 phút/tập", genre: "Chính kịch, Tâm lý, Gián điệp, Lịch sử",
    desc: "Cô Châu kể về hành trình Cố Dị Trung – một thiếu gia kiến trúc sư tại Tô Châu thời kháng Nhật – bị vu oan phản bội nên phải dấn thân vào hàng ngũ đặc vụ địch để nằm vùng, vừa đấu trí với kẻ thù xảo quyệt vừa âm thầm bảo vệ tổ chức và tìm ra nội gián thực sự.",
    credit: "“A Lonely Hero's Journey” © iQIYI."
  },
  {
    trailer: "szzi23Xh8TI", title: "Yunchu's Vengeance", year: 2026,
    episodes: [
      { name: "Tập 1 [VIETSUB]", yt: "KOZQH7HQXBU" },
      { name: "Tập 1 [THUYẾT MINH]", yt: "p7ge8Fq4ak8" },
      { name: "Tập 2 [VIETSUB]", yt: "dNzuYybDirI" },
      { name: "Tập 2 [THUYẾT MINH]", yt: "ZlvMBxwNVzQ" },
      { name: "Tập 3 [VIETSUB]", yt: "dzdaoahqtUI" },
      { name: "Tập 3 [THUYẾT MINH]", yt: "wZbl6Q4TOwc" },
      { name: "Tập 4 [VIETSUB]", yt: "BaiWqpu6XbU" },
      { name: "Tập 4 [THUYẾT MINH]", yt: "SAXLPtyTYJ0" },
      { name: "Tập 5 [THUYẾT MINH]", yt: "XRCFG8lRFBw" }
    ],
    totalEps: 24, runtime: "44 phút/tập", genre: "Cổ trang, Trùng sinh, Báo thù",
    desc: "Ở kiếp trước, Vân Sơ vốn là tiểu thư xuất thân từ gia đình quyền quý nhưng lại chấp nhận hạ mình gả cho một người đàn ông xuất thân hàn môn. Cô hết lòng vun vén, che chở nhà phu quân trước mọi sóng gió, nhưng đổi lại là sự phản bội, bị đầu độc và thảm kịch cả gia tộc bị tàn sát đẫm máu. Cô thề rằng nếu có kiếp sau, chắc chắn sẽ khiến những kẻ phản bội chịu nỗi đau gấp trăm lần. Cô cố gắng hết sức thoát khỏi vòng lặp số phận vô tận, tái sinh trở lại, dùng sự dịu dàng làm lưỡi kiếm, dùng sự lạnh lùng làm lá chắn, từng bước tính kế, âm thầm khuấy đảo sóng gió chốn triều đình. Cô muốn những kẻ đã lừa dối mình phải trả giá bằng máu, đồng thời giành lại quyền làm chủ số phận, sống một cuộc đời thực sự thuộc về mình giữa thời loạn thế.",
    credit: "“Yunchu's Vengeance” © iQIYI."
  },
  {
    trailer: "UCTSqqHeMHw", teaser: "9fJAmDxhD4M", title: "Mousetrap", year: 2026, totalEps: 10, runtime: "49-64 phút", genre: "Bí ẩn, Giật gân",
    desc: "Je Moon-Jae, một tiểu thuyết gia từng có một thành công lớn nhiều năm trước, đã không rời khỏi căn hộ của mình kể từ khi bị chấn thương tâm lý do mẹ anh lái xe lao xuống biển, khiến cả mẹ và cha anh thiệt mạng. Mắc chứng sợ không gian rộng và phải dùng thuốc, Moon-Jae bằng lòng để người bạn thời đại học Son Su-Hyun quản lý toàn bộ cuộc sống của mình: tài khoản ngân hàng, đơn thuốc, thậm chí cả giấy tờ nhà đất. Mọi chuyện đổ bể vào ngày dấu vân tay của anh không còn mở khóa được điện thoại nữa. Chỉ vài giờ sau, anh phát hiện ra căn hộ của mình đã bị bán mất, giấy tờ tùy thân của anh đã được người khác đăng ký lại một cách lặng lẽ hai tháng trước, và một tay môi giới bạo lực tên Noja, người tin rằng Moon-jae đã biến mất cùng số tiền hắn biển thủ ba năm trước, đang truy lùng anh. Bị dồn vào đường cùng trong một con hẻm, Moon-jae đối mặt với lý do của tất cả mọi chuyện: một người đàn ông mang khuôn mặt giống hệt anh.",
    credit: "“Mousetrap” © Netflix."
  },
  {
    trailer: "D6gwMcL9OVM", teaser: "D0kt6A8ZaKI", title: "The Art of Sarah", year: 2026, totalEps: 8, runtime: "39-51 phút", genre: "Bí ẩn, Giật gân",
    desc: "Sarah Kim, một người phụ nữ đã tạo dựng một danh tính giả dựa trên sự giàu có, địa vị xã hội, và cuộc sống của cô bị đảo lộn khi một thi thể được cho là của cô được tìm thấy trong cống ngầm bên dưới một khu phố thượng lưu ở Seoul. Thám tử Park Mu-Gyeong điều tra vụ án và phát hiện ra rằng Sarah không có bất kỳ giấy tờ tùy thân rõ ràng nào, dẫn đến việc anh ta phát hiện ra những điểm bất nhất trong lý lịch của cô và bằng chứng cho thấy cô đã sống dưới nhiều danh tính khác nhau. Khi cuộc điều tra tiến triển, cuộc sống giả tạo của Sarah bắt đầu sụp đổ, hé lộ hậu quả của sự lừa dối lâu dài và đặt ra những câu hỏi về danh tính, sự thật và khả năng tự tạo dựng bản thân.",
    credit: "“The Art of Sarah” © Netflix."
  },
  {
    trailer: "Wndx_3B0lgc", teaser: "I1UxljDVUzk", title: "Our Sticky Love", year: 2026, totalEps: 12, runtime: "51-67 phút", genre: "Lãng mạn, Hài hước, Hài lãng mạn",
    desc: "Trong khi truy tìm một băng đảng tội phạm Hàn Quốc do một ông trùm quyền lực cầm đầu, nữ công tố viên Go Eun-sae vướng vào một sự cố khiến cô bị mất trí nhớ ngược dòng. Sau đó, cô gặp Jang Tae-ha, một cựu vô địch quyền anh trẻ tuổi nay đã trở thành thành viên băng đảng và đang làm huấn luyện viên ở một thị trấn nhỏ. Tae-ha nhận ra Eun-sae là mối tình đầu của mình, nhưng vì cô không nhớ gì về quá khứ, anh ta giả vờ là bạn trai của cô để bảo vệ cô, dẫn đến việc cả hai chuyển đến sống chung.",
    credit: "“Our Sticky Love” © Netflix."
  },
  {
    trailer: "tPAHynPDHbo", title: "My Royal Nemesis", year: 2026, totalEps: 14, runtime: "70 phút", genre: "Lãng mạn, Giả tưởng, Hài lãng mạn",
    desc: "Trong thời Joseon, Kang Dan-shim vươn lên từ xuất thân thấp kém để trở thành phi tần hạng nhất nhờ mưu mẹo chính trị. Bà nổi tiếng là một nhân vật tai tiếng trong triều đình. Thầm yêu Thái tử Cheongheon (Yi Hyeon), em trai của vua Anjong (Yi Jae), Dan-shim dính líu vào cuộc thanh trừng các đối thủ chính trị của Anjong. Vào năm thứ sáu triều đại của Anjong, nhà vua ra lệnh xử tử bà bằng thuốc độc, sayak. Khi bà qua đời, một nghi lễ của thầy cúng trùng hợp với hiện tượng băng giá giữa mùa hè và nhật thực toàn phần.",
    credit: "“My Royal Nemesis” © Netflix / SBS TV."
  },
  {
    trailer: "2W9wOtwEWE8", title: "We Are All Trying Here", year: 2026, totalEps: 12, runtime: "70 phút", genre: "Hài kịch đen, Đời sống, Tâm lý, Bi kịch",
    desc: "“Group of Eight” là một nhóm bạn làm phim quen nhau từ thời sinh viên năm nhất và năm cuối trong câu lạc bộ điện ảnh của trường đại học. Từ đó, họ đã xây dựng được sự nghiệp thành công trong ngành – tất cả trừ Hwang Dong-man. Một đạo diễn đầy tham vọng nhưng đã hai mươi năm chưa ra mắt phim nào. Để che giấu điều đó, anh ta thường xuyên lấn át mọi người trong các cuộc trò chuyện và đưa ra những lời chỉ trích gay gắt. Anh ta cố gắng đóng vai trò người hướng dẫn, nhưng những lời nói liên tục của anh ta khiến mọi người mệt mỏi. Hành vi này khiến bạn bè anh ta cảm thấy thất vọng. Mặc dù Hwang đang vật lộn với cảm giác thất bại của chính mình, bạn bè anh vẫn tiếp tục ủng hộ anh.",
    credit: "“We Are All Trying Here” © Netflix / JTBC."
  },
  {
    trailer: "tNZG1aLBATY", title: "Can This Love Be Translated?", year: 2026, totalEps: 12, runtime: "51-67 phút", genre: "Lãng mạn, Hài hước, Hài lãng mạn",
    desc: "Ju Ho-jin là một phiên dịch viên đa ngôn ngữ tài giỏi, vô tình gặp gỡ Cha Mu-hee, một nữ diễn viên chưa nổi tiếng, trong chuyến đi đến Nhật Bản khi cả hai đều đang gặp khủng hoảng tình cảm. Tại đây, Mu-hee đã chụp lén Ho-jin và đăng lên mạng xã hội, đây là sợi dây liên kết duy nhất giữa họ sau chuyến đi. Sau đó, Mu-hee bất ngờ trở nên nổi tiếng toàn cầu nhờ một bộ phim về xác sống, nhưng sự nổi tiếng này cũng khiến cô rơi vào trạng thái tâm lý bất ổn, luôn bị ám ảnh bởi vai diễn “Do Ra Mi”.",
    credit: "“Can This Love Be Translated?” © Netflix."
  },
  {
    trailer: "62WcqUVFxS8", teaser: "r--u88qbwMQ", title: "Dear X", year: 2025, totalEps: 12, runtime: "60-70 phút", genre: "Chính kịch, Bi kịch, Giật gân",
    desc: "Lớn lên, Baek Ah-jin phải đối mặt với sự ngược đãi và bỏ rơi. Ngay từ sớm, cô đã học cách che giấu cảm xúc và thao túng mọi việc để có lợi cho bản thân. Đó là cách cô có thể sống sót và sau này biến tham vọng của mình thành con đường dẫn đến thành công. Khi trưởng thành, cô trở thành một nữ diễn viên triển vọng, vẻ đẹp, tài năng và sự quyến rũ của cô che đậy một khát vọng danh vọng và quyền lực tàn nhẫn. Bên cạnh cô từ thuở nhỏ là Yoon Jun-seo. Anh yêu thương và bảo vệ cô vô điều kiện và tin rằng sự tận tâm của mình có thể cứu cô. Khi hành động của Ah-jin ngày càng trở nên đen tối, Jun-seo bắt đầu tự hỏi liệu mình đang giúp đỡ hay đang tiếp tay cho cô. Một người khác cũng bị ảnh hưởng bởi quá khứ bi thảm là Kim Jae-oh, người trở nên thân thiết với Ah-jin. Anh đóng vai trò là cái bóng của cô, hỗ trợ và bảo vệ cô, đồng thời cũng tham gia sâu vào những đấu tranh đạo đức của cô. Cô vươn lên đỉnh cao sự nghiệp giữa sự cạnh tranh từ Im Re-na, một nữ diễn viên đối thủ và cựu thần tượng. Sự hiện diện và sự quan tâm của Re-na đối với Jun-seo đã tạo ra căng thẳng và sự cạnh tranh, làm phức tạp thêm mối quan hệ giữa Ah-jin, Jun-seo và Jae-oh. Trong hành trình của Ah-jin giữa thế giới giải trí, quyền lực và sự phản bội, những mưu mẹo của cô đã tạo nên một mạng lưới bí mật và lòng trung thành luôn thay đổi. Những người yêu thương hoặc tin tưởng cô, bao gồm cả Jun-seo và Jae-oh, đều bị cuốn vào vòng xoáy hỗn loạn đó.",
    credit: "“Dear X” © TVING."
  },
  {
    trailer: "BCN3rBLSJQk", teaser: "ZClbs4CWRBk", title: "Head Over Heels", year: 2025, totalEps: 12, runtime: "70 phút", genre: "Lãng mạn, Kỳ ảo",
    desc: "Bộ phim thuộc thể loại lãng mạn, kỳ ảo. Câu chuyện xoay quanh Seong-ah, một cô đồng có khả năng nhìn thấu tương lai. Cô nỗ lực thay đổi định mệnh nghiệt ngã để bảo vệ mối tình đầu của mình là Bae Gyeon-woo.",
    credit: "“Head Over Heels” © tvN."
  },
  {
    trailer: "njsHoZ482PQ", title: "Detective Kien: The Golden Curse", year: 2027, min: 0, genre: "Trinh thám, Bí ẩn, Tâm lý, Chính kịch",
    desc: "Khi điều tra cái chết bí ẩn của một kỹ nữ tại tửu lầu Thanh Trúc, Thám tử Kiên (Quốc Huy) vô tình phát hiện một lời nguyền chết chóc gắn liền với một thỏi vàng cổ đang khiến kinh thành nhuốm máu.",
    credit: "“Detective Kien: The Golden Curse” © Galaxy Studio / Amazon Prime Video / 3388 Films."
  },
  {
    trailer: "QiXNbEKF3U0", teaser: "foQAoNUWyr0", title: "Detective Kien: The Headless Horror", year: 2025, min: 131, genre: "Trinh thám, Bí ẩn, Giật gân, Kinh dị",
    desc: "Lấy bối cảnh Việt Nam thời nhà Nguyễn khoảng 200 năm trước, Thám tử Kiên: Kỳ án không đầu theo chân công sai Kiên đến một ngôi làng miền núi hẻo lánh theo lời mời của bà Hai Mẫn để điều tra vụ mất tích bí ẩn của cô cháu gái tên Nga. Tại đây, Kiên vô tình bị cuốn vào chuỗi án mạng kinh hoàng với hàng loạt thi thể không đầu dạt bờ sông suốt nhiều năm, vốn bị người dân đồn thổi là do ác quỷ Ma Da báo oán. Phớt lờ sự thờ ơ của quan huyện địa phương và các lời đồn tâm linh, Kiên cùng Hai Mẫn tự mình lần theo manh mối, từng bước bóc tách những mâu thuẫn ngầm của các gia tộc trong làng để lật mở âm mưu thâm độc của con người ẩn sau bức màn ma quái.",
    credit: "“Detective Kien: The Headless Horror” © Galaxy Studio / Amazon Prime Video / 3388 Films."
  },
  {
    trailer: "sejNoY-1BWc", teaser: "KSipDn7z3zw", title: "Inherit", year: 2026, min: 129, genre: "Kinh dị, Tâm linh",
    desc: "50 năm sau ngày mất tích, Woranart bất ngờ trở về nhà mà không hề già đi dù chỉ một ngày. Ở tuổi ngoài 80, bà xuất hiện trước gia đình với diện mạo của một người phụ nữ ngoài 30 tuổi - xinh đẹp, quyến rũ và mang đến cảm giác bất an khó lý giải. Nhưng bà không trở về một mình: lời nguyền truyền kiếp cũng theo chân bà xâm nhập vào gia đình. Như con rết độc hại âm thầm len lỏi, lời nguyền dần thao túng cuộc sống của từng thành viên, kéo tất cả vào vòng xoáy của một quá khứ, tội lỗi bị chôn vùi mà không ai có thể trốn chạy. Và mục tiêu tiếp theo của lời nguyền từ “Độc Phụ” Woranart chính là cô cháu gái 18 tuổi - Oui, người được chọn để trở thành “kẻ kế thừa”.",
    credit: "“Inherit” © CJ HK Entertainment / CJ ENM Vietnam / Mockingbird Pictures."
  },
  {
    trailer: "pTG-TmB6cE8", title: "Case Closed: The Counterfeit Case of Ultra 30", year: 2027, min: 93, genre: "Hoạt hình, Trinh thám, Bí ẩn, Tội phạm",
    desc: "Cả nước Nhật đang xôn xao trước sự kiện phát hành tờ tiền giấy mệnh giá 10.000 yên mẫu mới. Conan cùng Ran, tiến sĩ Agasa và Đội thám tử nhí có chuyến tham quan Nhà máy Nagano thuộc Cục In ấn Tiền tệ Nhật Bản.",
    credit: "“Case Closed: The Counterfeit Case of Ultra 30” © CJ CGV Việt Nam."
  },
  {
    trailer: "QeaDg8oqCj4", title: "Running Man Việt Nam 2026: Về Nhà", year: 2026, min: 181, genre: "Truyền hình thực tế, Tài liệu, Vận động",
    desc: "Mở đầu tại bảo tàng ký ức, 7 thành viên gồm Trấn Thành, Ninh Dương Lan Ngọc, Liên Bỉnh Phát, Anh Tú Atus, Quang Trung, Quân A.P và Quang Tuấn cùng nhìn lại chặng đường đã qua trước khi nhận nhiệm vụ bí mật từ Quản gia (Lê Nhân). Dàn cast phải vận dụng cả thể lực lẫn chiến thuật để vượt qua loạt trò chơi kinh điển được làm mới, các màn đối kháng trực tiếp và chặng đua xé bảng tên quyết định. Đằng sau cuộc truy tìm danh hiệu Quán quân còn là câu chuyện xúc động về tình cảm cha con, những tâm nguyện dang dở và khoảnh khắc cả 7 anh em ngồi lại tâm sự để khép lại mùa giải một cách lắng đọng.",
    credit: "“Running Man Việt Nam 2026: Về Nhà” © CJ CGV Việt Nam."
  },
  {
    trailer: "uCXi2yUYpb8", title: "Running Man Việt Nam Mùa 3: Con Rối Tự Do", year: 2026, min: 161, genre: "Truyền hình thực tế, Tài liệu, Giật gân, Hài hước",
    desc: "Dàn thành viên gồm Trấn Thành, Ninh Dương Lan Ngọc, Liên Bỉnh Phát, Anh Tú Atus, Quang Trung, Quang Tuấn, Quân A.P và Lê Nhân bước vào cuộc đua mang màu sắc ẩn dụ xoay quanh chủ đề Tiền – Tài – Sắc – Danh để tìm người thắng chung cuộc (trong đó Anh Tú Atus là người chiến thắng).",
    credit: "“Running Man Việt Nam Mùa 3: Con Rối Tự Do” © CJ CGV Việt Nam."
  },
  {
    trailer: "Qa5kFRxBkNw", teaser: "Di310WS8zLk", title: "Wednesday Addams", year: 2022, totalEps: 8, runtime: "48-60 phút", genre: "Hài kịch đen, Kinh dị, Siêu nhiên, Giả tưởng",
    desc: "Wednesday bị đuổi khỏi trường trung học Nancy Reagan sau khi dùng cá piranha làm trọng thương kẻ bắt nạt em trai Pugsley của mình. Cô chuyển đến trường cũ của cha mẹ, Học viện Nevermore, một trường nội trú dành cho “những kẻ bị ruồng bỏ”, nằm ngoài Jericho, Vermont. Wednesday gặp gỡ và hình thành những mối quan hệ căng thẳng hoặc không chắc chắn với một số người ở trường mới, bao gồm Hiệu trưởng Weems, bạn cùng phòng người sói Enid Sinclair, quản lý ký túc xá Marilyn Thornhill, cư dân thị trấn Tyler Galpin và những người khác. Cô cũng phát hiện ra gián điệp của mình, một bàn tay không có thân thể biết suy nghĩ tên là Thing, và giành được lòng trung thành của hắn. Trong khi cố gắng trốn thoát khỏi trường, Wednesday suýt bị một bạn cùng lớp giết chết, người này viện dẫn một lời tiên tri rằng Wednesday sẽ phá hủy Nevermore. Để ngăn chặn nỗi sợ hãi lớn nhất của mình là phải chịu trách nhiệm cho điều gì đó khủng khiếp, Wednesday quyết định ở lại trường để điều tra các vụ giết người địa phương và lời tiên tri.",
    credit: "“Wednesday Addams” © Netflix."
  },
  {
    trailer: "03u4xyj0TH4", teaser: "uQx8jKiIDTI", title: "Wednesday: Season 2", year: 2025, totalEps: 8, runtime: "59-69 phút", genre: "Hài kịch đen, Kinh dị, Siêu nhiên, Giả tưởng",
    desc: "Wednesday dành cả mùa hè để rèn luyện khả năng ngoại cảm của mình, sử dụng nó để bắt giữ một kẻ giết người hàng loạt. Tự nguyện trở lại trường lần đầu tiên, cô được chào đón như một người hùng ở Nevermore, điều này khiến cô khá khó chịu. Wednesday gặp lại Enid, người mà giờ đây cô thừa nhận coi là bạn, nhưng lại có linh cảm rằng mình sẽ phải chịu trách nhiệm cho cái chết của Enid. Wednesday bắt đầu nỗ lực cứu mạng bạn cùng phòng nhưng lại mất khả năng ngoại cảm. Enid bị bắt cóc và suýt bị giết bởi kẻ theo dõi Wednesday năm ngoái, Agnes DeMille, người bắt đầu hỗ trợ Wednesday trong cuộc điều tra. Cuộc điều tra dẫn Wednesday đến một trại tâm thần địa phương, nơi cô vô tình giải thoát Tyler, người đã đẩy cô ra khỏi cửa sổ và khiến cô rơi vào trạng thái hôn mê.",
    credit: "“Wednesday: Season 2” © Netflix."
  },
  {
    trailer: "2fl7lk4EC2c", title: "Under the Queen's Umbrella", year: 2022, totalEps: 16, runtime: "73 phút", genre: "Hài kịch đen, Hư cấu, Lịch sử",
    desc: "Phim lấy bối cảnh một giai đoạn giả tưởng trong triều đại Joseon, theo chân Trung điện nương nương (do Kim Hye-soo thủ vai) trong hành trình cố gắng rèn giũa các con của bà là những vị Đại quân từ những kẻ chuyên gây rắc rối trở thành những ứng cử viên sáng giá cho ngôi vị Thế tử.",
    credit: "“Under the Queen's Umbrella” © Netflix / tvN."
  },
  {
    trailer: "cBq6p5lMxvg", title: "Pluto", year: 2024, yearText: "2024 - 2025",
    episodes: [
      { name: "Tập 1 [1/4]", yt: "dObc3WRi6TU" },
      { name: "Tập 1 [2/4]", yt: "R917TJeA-c4" },
      { name: "Tập 1 [3/4]", yt: "kNgQ_BdQovQ" },
      { name: "Tập 1 [4/4]", yt: "8vc0dR-RzzM" },
      { name: "Tập 2 [1/4]", yt: "vTyujSvkj-U" },
      { name: "Tập 2 [2/4]", yt: "YHIlgMAROUo" },
      { name: "Tập 2 [3/4]", yt: "KRv6_ERKxQ0" },
      { name: "Tập 2 [4/4]", yt: "ySm3SWfgVxQ" },
      { name: "Tập 3 [1/4]", yt: "gRJ0Sta8a7M" },
      { name: "Tập 3 [2/4]", yt: "y48VBVL9WCg" },
      { name: "Tập 3 [3/4]", yt: "GlfTc0zptuw" },
      { name: "Tập 3 [4/4]", yt: "_g-irx8fNIQ" },
      { name: "Tập 4 [1/4]", yt: "-oaTxC9wY6A" },
      { name: "Tập 4 [2/4]", yt: "ZEzr6RE7QK0" },
      { name: "Tập 4 [3/4]", yt: "wvEaAqQ_YY4" },
      { name: "Tập 4 [4/4]", yt: "oujCbMwDkW8" },
      { name: "Tập 5 [1/4]", yt: "Ae_0oz7jxVc" },
      { name: "Tập 5 [2/4]", yt: "Ej4siaZz9t8" },
      { name: "Tập 5 [3/4]", yt: "64tKe5JbM4s" },
      { name: "Tập 5 [4/4]", yt: "ct98x2A1szg" },
      { name: "Tập 6 [1/4]", yt: "cpoStplMTsY" },
      { name: "Tập 6 [2/4]", yt: "OFoFQOFqVXw" },
      { name: "Tập 6 [3/4]", yt: "AoCYvUdPpbw" },
      { name: "Tập 6 [4/4]", yt: "8LNJlT8maCA" },
      { name: "Tập 7 [1/4]", yt: "D1MJSvbKZBc" },
      { name: "Tập 7 [2/4]", yt: "KSdCQaQzb18" },
      { name: "Tập 7 [3/4]", yt: "RCAXPJmuvuU" },
      { name: "Tập 7 [4/4]", yt: "LyjElHtHdpA" },
      { name: "Tập 8 [1/4]", yt: "Yq0fM6JhAHw" },
      { name: "Tập 8 [2/4]", yt: "mU8hthsa2j0" },
      { name: "Tập 8 [3/4]", yt: "ASGBRtv6TGI" },
      { name: "Tập 8 [4/4]", yt: "n6PlV7Wi0lM" },
      { name: "Tập 9 [1/4]", yt: "VXm8zPxC67I" },
      { name: "Tập 9 [2/4]", yt: "bl4cDPzp4Xg" },
      { name: "Tập 9 [3/4]", yt: "nE-nFeplq1c" },
      { name: "Tập 9 [4/4]", yt: "NuyBNTu6ZgY" },
      { name: "Tập 10 [1/4]", yt: "avVjQtZecEs" },
      { name: "Tập 10 [2/4]", yt: "UqrvgCN6DU8" },
      { name: "Tập 10 [3/4]", yt: "RIwgZHTZtaw" },
      { name: "Tập 10 [4/4]", yt: "r7r6siKq5R0" },
      { name: "Tập 11 [1/4]", yt: "zRlp_ZAFQZU" },
      { name: "Tập 11 [2/4]", yt: "lrjXhDzziJc" },
      { name: "Tập 11 [3/4]", yt: "cwaLsG_ngyU" },
      { name: "Tập 11 [4/4]", yt: "Ala-dlpnxTY" },
      { name: "Tập 12 [1/4]", yt: "B9AeWzwZnsA" },
      { name: "Tập 12 [2/4]", yt: "y0x-k7nKuGM" },
      { name: "Tập 12 [3/4]", yt: "lX5cSFWasbU" },
      { name: "Tập 12 [4/4]", yt: "YTCxPAR5yiQ" }
    ],
    totalEps: 12, runtime: "55 phút", genre: "Lãng mạn, Chính kịch, Ngược tâm, Bí ẩn",
    desc: "Ai-oon buộc phải chia tay với May, bạn gái của chị gái song sinh Oaboom, theo yêu cầu cuối cùng của Oaboom trước khi cô gặp tai nạn vào ngày cưới. Tuy nhiên, khi Ai-oon gặp May, cô nhận ra rằng May bị mù. Hơn nữa, nụ hôn của May khiến trái tim Ai-oon rung động theo những cách mà cô chưa từng cảm nhận trước đây. Tất cả điều này khiến Ai-oon từ chối chia tay với cô ấy, thay vào đó bày tỏ tình yêu của mình và giả vờ là chị gái song sinh giống hệt của cô ấy. Vấn đề này sẽ không đơn giản, vì mối quan hệ này bắt đầu bằng sự lừa dối.",
    credit: "“Pluto” © GMMTV / GMM 25 / Viu."
  },
  {
    trailer: "mdOlxH11WnQ", title: "23.5", year: 2024,
    episodes: [
      { name: "Tập 1 [1/4]", yt: "" },
      { name: "Tập 1 [2/4]", yt: "" },
      { name: "Tập 1 [3/4]", yt: "" },
      { name: "Tập 1 [4/4]", yt: "" },
      { name: "Tập 2 [1/4]", yt: "" },
      { name: "Tập 2 [2/4]", yt: "" },
      { name: "Tập 2 [3/4]", yt: "" },
      { name: "Tập 2 [4/4]", yt: "" },
      { name: "Tập 3 [1/4]", yt: "" },
      { name: "Tập 3 [2/4]", yt: "" },
      { name: "Tập 3 [3/4]", yt: "" },
      { name: "Tập 3 [4/4]", yt: "" },
      { name: "Tập 4 [1/4]", yt: "" },
      { name: "Tập 4 [2/4]", yt: "" },
      { name: "Tập 4 [3/4]", yt: "" },
      { name: "Tập 4 [4/4]", yt: "" },
      { name: "Tập 5 [1/4]", yt: "" },
      { name: "Tập 5 [2/4]", yt: "" },
      { name: "Tập 5 [3/4]", yt: "" },
      { name: "Tập 5 [4/4]", yt: "" },
      { name: "Tập 6 [1/4]", yt: "" },
      { name: "Tập 6 [2/4]", yt: "" },
      { name: "Tập 6 [3/4]", yt: "" },
      { name: "Tập 6 [4/4]", yt: "" },
      { name: "Tập 7 [1/4]", yt: "" },
      { name: "Tập 7 [2/4]", yt: "" },
      { name: "Tập 7 [3/4]", yt: "" },
      { name: "Tập 7 [4/4]", yt: "" },
      { name: "Tập 8 [1/4]", yt: "" },
      { name: "Tập 8 [2/4]", yt: "" },
      { name: "Tập 8 [3/4]", yt: "" },
      { name: "Tập 8 [4/4]", yt: "" },
      { name: "Tập 9 [1/4]", yt: "" },
      { name: "Tập 9 [2/4]", yt: "" },
      { name: "Tập 9 [3/4]", yt: "" },
      { name: "Tập 9 [4/4]", yt: "" },
      { name: "Tập 10 [1/4]", yt: "" },
      { name: "Tập 10 [2/4]", yt: "" },
      { name: "Tập 10 [3/4]", yt: "" },
      { name: "Tập 10 [4/4]", yt: "" },
      { name: "Tập 11 [1/4]", yt: "" },
      { name: "Tập 11 [2/4]", yt: "" },
      { name: "Tập 11 [3/4]", yt: "" },
      { name: "Tập 11 [4/4]", yt: "" },
      { name: "Tập 12 [1/4]", yt: "" },
      { name: "Tập 12 [2/4]", yt: "" },
      { name: "Tập 12 [3/4]", yt: "" },
      { name: "Tập 12 [4/4]", yt: "" },
      { name: "Tập Đặc Biệt [1/4] | 23.5 Special (Khi Trái Đất Bắt Đầu Nghiêng 23.5 Độ)", yt: "QoI3f44_LuE" },
      { name: "Tập Đặc Biệt [2/4] | 23.5 Special (Khi Trái Đất Bắt Đầu Nghiêng 23.5 Độ)", yt: "aREJIxEfov8" },
      { name: "Tập Đặc Biệt [3/4] | 23.5 Special (Khi Trái Đất Bắt Đầu Nghiêng 23.5 Độ)", yt: "4L9nVvZb8VM" },
      { name: "Tập Đặc Biệt [4/4] | 23.5 Special (Khi Trái Đất Bắt Đầu Nghiêng 23.5 Độ)", yt: "XD5C177zLBg" }
    ],
    totalEps: 12, runtime: "45 phút", genre: "Lãng mạn, Hài lãng mạn",
    desc: "Ongsa bắt đầu cuộc sống trung học mới với tư cách là một học sinh chuyển trường vụng về, nhưng mọi thứ nhanh chóng thay đổi khi Ongsa sử dụng tên Instagram là Earth để nói chuyện với bạn cùng lớp Sun, một trong những cô gái nổi tiếng nhất trường. Tuy nhiên, tên người dùng của Ongsa khiến Sun tin rằng cô ấy đang nói chuyện với một chàng trai. Không muốn bỏ lỡ cơ hội tiếp tục nói chuyện với Sun, Ongsa giữ kín danh tính của mình và tiếp tục sử dụng tên Earth.",
    credit: "“23.5” © GMMTV / GMM 25 / Netflix."
  },
  {
    trailer: "P2YZ7d1aI6k", title: "Whale Store xoxo", year: 2025,
    episodes: [
      { name: "Tập 1 [1/4]", yt: "" },
      { name: "Tập 1 [2/4]", yt: "" },
      { name: "Tập 1 [3/4]", yt: "" },
      { name: "Tập 1 [4/4]", yt: "" },
      { name: "Tập 2 [1/4]", yt: "" },
      { name: "Tập 2 [2/4]", yt: "" },
      { name: "Tập 2 [3/4]", yt: "" },
      { name: "Tập 2 [4/4]", yt: "" },
      { name: "Tập 3 [1/4]", yt: "" },
      { name: "Tập 3 [2/4]", yt: "" },
      { name: "Tập 3 [3/4]", yt: "" },
      { name: "Tập 3 [4/4]", yt: "" },
      { name: "Tập 4 [1/4]", yt: "" },
      { name: "Tập 4 [2/4]", yt: "" },
      { name: "Tập 4 [3/4]", yt: "" },
      { name: "Tập 4 [4/4]", yt: "" },
      { name: "Tập 5 [1/4]", yt: "" },
      { name: "Tập 5 [2/4]", yt: "" },
      { name: "Tập 5 [3/4]", yt: "" },
      { name: "Tập 5 [4/4]", yt: "" },
      { name: "Tập 6 [1/4]", yt: "" },
      { name: "Tập 6 [2/4]", yt: "" },
      { name: "Tập 6 [3/4]", yt: "" },
      { name: "Tập 6 [4/4]", yt: "" },
      { name: "Tập 7 [1/4]", yt: "" },
      { name: "Tập 7 [2/4]", yt: "" },
      { name: "Tập 7 [3/4]", yt: "" },
      { name: "Tập 7 [4/4]", yt: "" },
      { name: "Tập 8 [1/4]", yt: "" },
      { name: "Tập 8 [2/4]", yt: "" },
      { name: "Tập 8 [3/4]", yt: "" },
      { name: "Tập 8 [4/4]", yt: "" },
      { name: "Tập 9 [1/4]", yt: "" },
      { name: "Tập 9 [2/4]", yt: "" },
      { name: "Tập 9 [3/4]", yt: "" },
      { name: "Tập 9 [4/4]", yt: "" },
      { name: "Tập 10 [1/4]", yt: "" },
      { name: "Tập 10 [2/4]", yt: "" },
      { name: "Tập 10 [3/4]", yt: "" },
      { name: "Tập 10 [4/4]", yt: "" },
      { name: "Tập Đặc Biệt [1/4] | Whale Store xoxo Special: First Day Opening the Store", yt: "HOJhDiWvQN8" },
      { name: "Tập Đặc Biệt [2/4] | Whale Store xoxo Special: First Day Opening the Store", yt: "1BV7N9KZayE" },
      { name: "Tập Đặc Biệt [3/4] | Whale Store xoxo Special: First Day Opening the Store", yt: "MNMiNF-WglA" },
      { name: "Tập Đặc Biệt [4/4] | Whale Store xoxo Special: First Day Opening the Store", yt: "ZYIgyjauxPk" }
    ],
    totalEps: 10, runtime: "50 phút", genre: "Lãng mạn, Hài lãng mạn",
    desc: "Khi trời mưa thì mưa như trút nước. Wan cảm thấy buồn bã sau khi bị ông chủ sa thải và cha cô qua đời vì đau tim. Kết quả là, cô thừa kế cửa hàng tạp hóa đang gặp khó khăn của cha mình. Một ngày nọ, cô gặp Maewnam, một khách hàng quen thuộc quyến rũ, đang cầm nửa cốc mì với một mẩu giấy ghi: “Giao cho khách lúc 11 giờ đêm.” Wan bối rối, ai lại đến cửa hàng tạp hóa vào giờ đó? Sau này, khách hàng đó được tiết lộ là Maewnam. Hơn nữa, Wan lại chính là mối tình đầu của Maewnam! Sau đó, Maewnam bắt đầu tiếp cận Wan một lần nữa như thể không còn ngày mai. Hành động của cô cuối cùng cũng đến tai bạn bè của Maewnam, Tonnam và Chompoo. Mỗi khi Maewnam kể cho họ nghe về Wan, hai người thường có ý kiến ​​rất trái ngược nhau, vì gia đình của Maewnam có một công việc kinh doanh có thể đe dọa cửa hàng của Wan. Sau tất cả, Maewnam phải làm mọi thứ có thể để giành được trái tim của Wan.",
    credit: "“Whale Store xoxo” © GMMTV / GMM 25 / Netflix."
  },
  {
    trailer: "E2KFC2etiWc", title: "Us", year: 2027,
    episodes: [
      { name: "Tập 1 [1/4]", yt: "" },
      { name: "Tập 1 [2/4]", yt: "" },
      { name: "Tập 1 [3/4]", yt: "" },
      { name: "Tập 1 [4/4]", yt: "" },
      { name: "Tập 2 [1/4]", yt: "" },
      { name: "Tập 2 [2/4]", yt: "" },
      { name: "Tập 2 [3/4]", yt: "" },
      { name: "Tập 2 [4/4]", yt: "" },
      { name: "Tập 3 [1/4]", yt: "" },
      { name: "Tập 3 [2/4]", yt: "" },
      { name: "Tập 3 [3/4]", yt: "" },
      { name: "Tập 3 [4/4]", yt: "" },
      { name: "Tập 4 [1/4]", yt: "" },
      { name: "Tập 4 [2/4]", yt: "" },
      { name: "Tập 4 [3/4]", yt: "" },
      { name: "Tập 4 [4/4]", yt: "" },
      { name: "Tập 5 [1/4]", yt: "" },
      { name: "Tập 5 [2/4]", yt: "" },
      { name: "Tập 5 [3/4]", yt: "" },
      { name: "Tập 5 [4/4]", yt: "" },
      { name: "Tập 6 [1/4]", yt: "" },
      { name: "Tập 6 [2/4]", yt: "" },
      { name: "Tập 6 [3/4]", yt: "" },
      { name: "Tập 6 [4/4]", yt: "" },
      { name: "Tập 7 [1/4]", yt: "" },
      { name: "Tập 7 [2/4]", yt: "" },
      { name: "Tập 7 [3/4]", yt: "" },
      { name: "Tập 7 [4/4]", yt: "" },
      { name: "Tập 8 [1/4]", yt: "" },
      { name: "Tập 8 [2/4]", yt: "" },
      { name: "Tập 8 [3/4]", yt: "" },
      { name: "Tập 8 [4/4]", yt: "" },
      { name: "Tập 9 [1/4]", yt: "" },
      { name: "Tập 9 [2/4]", yt: "" },
      { name: "Tập 9 [3/4]", yt: "" },
      { name: "Tập 9 [4/4]", yt: "" },
      { name: "Tập 10 [1/4]", yt: "" },
      { name: "Tập 10 [2/4]", yt: "" },
      { name: "Tập 10 [3/4]", yt: "" },
      { name: "Tập 10 [4/4]", yt: "" },
      { name: "Tập 11 [1/4]", yt: "" },
      { name: "Tập 11 [2/4]", yt: "" },
      { name: "Tập 11 [3/4]", yt: "" },
      { name: "Tập 11 [4/4]", yt: "" },
      { name: "Tập 12 [1/4]", yt: "" },
      { name: "Tập 12 [2/4]", yt: "" },
      { name: "Tập 12 [3/4]", yt: "" },
      { name: "Tập 12 [4/4]", yt: "" },
      { name: "Tập The Story of Us [1/4] | Us Special Episode", yt: "GcZ6rI98sUs" },
      { name: "Tập The Story of Us [2/4] | Us Special Episode", yt: "P96yNIgH3OI" },
      { name: "Tập The Story of Us [3/4] | Us Special Episode", yt: "xVN_6ZXe9uM" },
      { name: "Tập The Story of Us [4/4] | Us Special Episode", yt: "2ceZY4cOJSA" }
    ],
    totalEps: 12, runtime: "50-76 phút", genre: "Lãng mạn, Chính kịch",
    desc: "Để thoát khỏi người cha kiểm soát, Dokrak (Pattraphus Borattasuwan), 19 tuổi, chọn sống một mình và nghỉ học một năm sau khi tốt nghiệp trung học. Cô bắt đầu làm việc bán thời gian tại một quán cà phê trong phòng trưng bày tranh “Art & Us”, nơi cô gặp Pam (Thasorn Klinnium), 22 tuổi, một sinh viên nha khoa thường xuyên lui tới quán cà phê. Điều này cho phép Dokrak làm quen với Pam và thầm ngưỡng mộ cô ấy. Cho đến khi Kawi (Harit Cheewagaroon), anh trai của Dokrak, 27 tuổi, một sinh viên y khoa, tình cờ gặp Pam và yêu cô ngay từ cái nhìn đầu tiên. Kawi nhờ Dokrak làm mai mối giữa anh và Pam. Điều này buộc Dokrak phải kìm nén tình cảm của mình vì cô biết mình không thể yêu bạn gái của anh trai mình. Cuối cùng, tình yêu của Dokrak dành cho Pam sẽ tiếp diễn như thế nào?",
    credit: "“Us” © GMMTV / GMM 25."
  },
  {
    trailer: "4K__c9385LE", title: "Enemies With Benefits", year: 2026,
    episodes: [
      { name: "Tập 1 [1/4]", yt: "" },
      { name: "Tập 1 [2/4]", yt: "" },
      { name: "Tập 1 [3/4]", yt: "" },
      { name: "Tập 1 [4/4]", yt: "" },
      { name: "Tập 2 [1/4]", yt: "" },
      { name: "Tập 2 [2/4]", yt: "" },
      { name: "Tập 2 [3/4]", yt: "" },
      { name: "Tập 2 [4/4]", yt: "" },
      { name: "Tập 3 [1/4]", yt: "" },
      { name: "Tập 3 [2/4]", yt: "" },
      { name: "Tập 3 [3/4]", yt: "" },
      { name: "Tập 3 [4/4]", yt: "" },
      { name: "Tập 4 [1/4]", yt: "" },
      { name: "Tập 4 [2/4]", yt: "" },
      { name: "Tập 4 [3/4]", yt: "" },
      { name: "Tập 4 [4/4]", yt: "" },
      { name: "Tập 5 [1/4]", yt: "" },
      { name: "Tập 5 [2/4]", yt: "" },
      { name: "Tập 5 [3/4]", yt: "" },
      { name: "Tập 5 [4/4]", yt: "" },
      { name: "Tập 6 [1/4]", yt: "" },
      { name: "Tập 6 [2/4]", yt: "" },
      { name: "Tập 6 [3/4]", yt: "" },
      { name: "Tập 6 [4/4]", yt: "" },
      { name: "Tập 7 [1/4]", yt: "" },
      { name: "Tập 7 [2/4]", yt: "" },
      { name: "Tập 7 [3/4]", yt: "" },
      { name: "Tập 7 [4/4]", yt: "" },
      { name: "Tập 8 [1/4]", yt: "" },
      { name: "Tập 8 [2/4]", yt: "" },
      { name: "Tập 8 [3/4]", yt: "" },
      { name: "Tập 8 [4/4]", yt: "" },
      { name: "Tập 9 [1/4]", yt: "" },
      { name: "Tập 9 [2/4]", yt: "" },
      { name: "Tập 9 [3/4]", yt: "" },
      { name: "Tập 9 [4/4]", yt: "" },
      { name: "Tập 10 [1/4]", yt: "" },
      { name: "Tập 10 [2/4]", yt: "" },
      { name: "Tập 10 [3/4]", yt: "" },
      { name: "Tập 10 [4/4]", yt: "" },
      { name: "Tập 11 [1/4] | Married to My Enemy", yt: "Q7Swbt7IsjI" }
    ],
    totalEps: 11, runtime: "45-55 phút", genre: "Lãng mạn, Hài hước, Hài lãng mạn",
    desc: "Lal (Ployshompoo Supasap), Trưởng phòng Kinh doanh, luôn cố gắng vượt mặt Wine (JingJing Yu), Trưởng phòng Kế toán, người hoàn toàn trái ngược với cô và nổi tiếng với thái độ tàn nhẫn. Sau một số tình huống dẫn họ đến một thỏa thuận “bạn bè có lợi ích” bí mật, cả hai phải giả vờ là kẻ thù để che giấu mối quan hệ khỏi đồng nghiệp. Tuy nhiên, sự thân thiết của họ cuối cùng phát triển thành một tình yêu bất ngờ.",
    credit: "“Enemies With Benefits” © GMMTV / GMM 25 / OneD."
  },
  //367 - THÊM DESCRIPTIONS - NHỮNG PHIM CHƯA RA MẮT CỦA GMMTVNEXT//
  {
    trailer: "59xj48qtdJU", title: "Be Mine", year: 2027, totalEps: 0, runtime: "00 phút", genre: "Lãng mạn, Chính kịch",
    desc: "",
    credit: "“Be Mine” © GMMTV / GMM 25."
  },
  {
    trailer: "5ZxEKVDFuV8", title: "Love's Echoes", year: 2027, totalEps: 0, runtime: "00 phút", genre: "Lãng mạn, Chính kịch",
    desc: "",
    credit: "“Love's Echoes” © GMMTV / GMM 25."
  },
  {
    trailer: "gniuiRNJh10", title: "Wish upon a star", year: 2027, totalEps: 0, runtime: "00 phút", genre: "Lãng mạn, Chính kịch, Tâm lý, Kỳ ảo",
    desc: "",
    credit: "“Wish upon a star” © GMMTV / GMM 25."
  },
  {
    trailer: "30LfbsWHCW4", title: "Ditto", year: 2027, totalEps: 0, runtime: "00 phút", genre: "Lãng mạn, Chính kịch, Chữa lành",
    desc: "",
    credit: "“Ditto” © GMMTV / GMM 25."
  },
  {
    trailer: "DP6moz0WjXg", title: "Cherish", year: 2027, totalEps: 0, runtime: "00 phút", genre: "Lãng mạn, Chính kịch, Bí ẩn, Tâm lý",
    desc: "",
    credit: "“Cherish” © GMMTV / GMM 25."
  },
  {
    trailer: "-1jb8AVZOro", title: "Above Her Class", year: 2027, totalEps: 0, runtime: "00 phút", genre: "Lãng mạn, Chính kịch, Hài hước, Hài lãng mạn",
    desc: "",
    credit: "“Above Her Class” © GMMTV / GMM 25."
  },
  {
    trailer: "oELD3rBjA0k", title: "Kiss me, Stranger", year: 2027, totalEps: 0, runtime: "00 phút", genre: "Lãng mạn, Chính kịch, Hài hước, Hài lãng mạn",
    desc: "",
    credit: "“Kiss me, Stranger” © GMMTV / GMM 25."
  },
  {
    trailer: "TtMyOQrVHGE", title: "Lost in your eyes", year: 2027, totalEps: 0, runtime: "00 phút", genre: "Lãng mạn, Chính kịch, Hành động, Giật gân",
    desc: "",
    credit: "“Lost in your eyes” © GMMTV / GMM 25."
  },
  {
    trailer: "OVggdEwHBaU", title: "Pie and the 7 Witches", year: 2027, totalEps: 0, runtime: "00 phút", genre: "Lãng mạn, Hài hước, Siêu nhiên, Học đường",
    desc: "",
    credit: "“Pie and the 7 Witches” © GMMTV / GMM 25."
  },
  {
    trailer: "VkvBxxLEnCY", title: "Shooting Stars", year: 2027, totalEps: 0, runtime: "00 phút", genre: "Lãng mạn, Hài hước, Giải trí",
    desc: "",
    credit: "“Shooting Stars” © GMMTV / GMM 25."
  },
  {
    trailer: "StQ47CcKciE", title: "Safety Flirt", year: 2027, totalEps: 0, runtime: "00 phút", genre: "Lãng mạn, Chính kịch, Hài hước, Công sở",
    desc: "",
    credit: "“Safety Flirt” © GMMTV / GMM 25."
  },
  {
    trailer: "6uVfmIS6Z8g", title: "Beyond You", year: 2027, totalEps: 0, runtime: "00 phút", genre: "Lãng mạn, Chính kịch, Oan gia ngõ hẹp, Ngược tâm",
    desc: "",
    credit: "“Beyond You” © GMMTV / GMM 25."
  },
  {
    trailer: "7-IoE3BUu_U", title: "MY BEAUTIFUL ENEMY", year: 2027, totalEps: 0, runtime: "00 phút", genre: "Lãng mạn, Chính kịch, Hài hước, Oan gia ngõ hẹp",
    desc: "",
    credit: "“MY BEAUTIFUL ENEMY” © GMMTV / GMM 25."
  },
  {
    trailer: "eWlG6hutX8g", title: "HiGH & LOW Born to be High", year: 0, totalEps: 0, runtime: "00 phút", genre: "Hành động, Chính kịch, Tội phạm, Thanh xuân",
    desc: "",
    credit: "“HiGH & LOW Born to be High” © GMMTV / GMM 25."
  },
  {
    trailer: "saEbjLgBHko", title: "ITAEWON CLASS THAI EDITION", year: 2027, totalEps: 0, runtime: "00 phút", genre: "Lãng mạn, Chính kịch, Trả thù, Thanh xuân",
    desc: "",
    credit: "“ITAEWON CLASS THAI EDITION” © GMMTV / GMM 25."
  },
  {
    trailer: "FxvRdxaojSI", title: "Blueprint", year: 2027, totalEps: 0, runtime: "00 phút", genre: "Đồng đội, Chính kịch, Thể thao",
    desc: "",
    credit: "“Blueprint” © GMMTV / GMM 25."
  },
  {
    trailer: "J5Ac57cHoFY", title: "The Jigsoul", year: 2027, totalEps: 0, runtime: "00 phút", genre: "Lãng mạn, Chính kịch, Hài lãng mạn, Truyền hình thực tế",
    desc: "",
    credit: "“The Jigsoul” © GMMTV / GMM 25."
  },
  {
    trailer: "NFFWV0X4i_c", title: "Bake Love Feeling", year: 2027, totalEps: 0, runtime: "00 phút", genre: "Lãng mạn, Chính kịch, Chữa lành",
    desc: "Cheese (Rattanawadee Wongthong), một thợ làm bánh trẻ tuổi điều hành cửa hàng của riêng mình, sống một cuộc sống giản dị nhưng mãn nguyện cho đến khi cô bị một đối thủ kiện đòi 5 triệu baht vì tội ăn cắp công thức. Tuyệt vọng tìm kiếm sự giúp đỡ, cô được người bạn thân giới thiệu với Noey (Benyapa Jeenprasom), một luật sư trẻ tuổi và bất bại. Quyết tâm không để bị lợi dụng, Cheese bắt đầu học luật cùng với Noey trong khi họ chuẩn bị bào chữa cho cô. Khi cả hai dành nhiều thời gian bên nhau hơn, mối quan hệ chuyên nghiệp giữa họ dần dần phát triển thành một mối quan hệ lãng mạn.",
    credit: "“Bake Love Feeling” © GMMTV / GMM 25."
  },
  {
    trailer: "OXfExloO350", title: "Her", year: 2027, totalEps: 0, runtime: "00 phút", genre: "Lãng mạn, Chính kịch, Ngược tâm",
    desc: "",
    credit: "“Her” © GMMTV / GMM 25."
  },
  // <<< HẾT DANH SÁCH PHIM (dòng dưới là dấu đóng danh sách, đừng xóa) >>>
];

// =====================================================================
// Thông tin thêm cho từng phim (theo tên). Muốn sửa thì sửa ở đây hoặc ghi thẳng vào khối phim.
// Trường dùng được: country, quality ("HD" | "4K" | "8K"), type ("le" | "bo"), pop (số), added ("2026-11-30"),
// critic: { score: 8.1, source: "IMDb", url: "https://..." }  <- điểm từ trang uy tín, tự điền theo nguồn thật
const EXTRA = {
  "Sintel": { country: "Hà Lan", type: "le", score: 7.4 }, "Big Buck Bunny": { country: "Hà Lan", type: "le", score: 6.4 }, "Tears of Steel": { country: "Hà Lan", type: "le", score: 5.5 },
  "Tears of Steel - 4k version": { country: "Hà Lan", quality: "4K", type: "le" }, "Elephants Dream": { country: "Hà Lan", type: "le", score: 5.6 }, "Caminandes 2: Gran Dillama": { country: "Hà Lan", type: "le", score: 6.6 },
  "Cosmos Laundromat: First Cycle": { country: "Hà Lan", type: "le", score: 6.8 }, "Spring": { country: "Hà Lan", type: "le", score: 6.7 }, "OVERGROWN": { country: "Hà Lan", type: "le" },
  "SINGULARITY": { country: "Hà Lan", type: "le" }, "Love Untangled": { country: "Hàn Quốc", type: "le", score: 7.1 }, "When Life Gives You Tangerines": { country: "Hàn Quốc", type: "bo", score: 9.0 },
  "Opened": { country: "Thái Lan", type: "le", score: 5.8 }, "CEREAL!": { country: "Canada", type: "le" }, "The Body": { country: "Mỹ", type: "bo", score: 7.3 },
  "The Great Flood": { country: "Hàn Quốc", type: "le", score: 5.4 }, "If Wishes Could Kill": { country: "Hàn Quốc", type: "bo", score: 7.0 }, "Burnout": { country: "Mexico", type: "le", score: 6.5 },
  "Dead-End Job": { country: "Hàn Quốc", type: "bo", score: 6.9 }, "Doctor X: Mafia in White": { country: "Hàn Quốc", type: "bo", score: 7.5 }, "Teach You a Lesson": { country: "Hàn Quốc", type: "bo", score: 8.4 },
  "100 Days of Deception": { country: "Hàn Quốc", type: "bo", score: 8.8 }, "WING IT!": { country: "Hà Lan", type: "le", score: 7.0 }, "CHARGE": { country: "Hà Lan", type: "le", score: 7.7 },
  "Sprite Fright": { country: "Hà Lan", type: "le", score: 7.5 }, "Coffee Run": { country: "Hà Lan", type: "le", score: 7.1 }, "The Daily Dweebs": { country: "Hà Lan", type: "le", score: 6.4, quality: "8K" },
  "Agent 327: Operation Barbershop": { country: "Hà Lan", type: "le", score: 6.9 }, "Caminandes 3: Llamigos": { country: "Hà Lan", type: "le", score: 6.9 }, "Glass Half ": { country: "Hà Lan", type: "le", score: 6.9 },
  "Tantara": { country: "Hàn Quốc", type: "bo", score: 8.1 }, "Boyfriend on Demand": { country: "Hàn Quốc", type: "bo", score: 7.3 }, "Perfect Crown": { country: "Hàn Quốc", type: "bo", score: 7.8 },
  "The Ancestral Home": { country: "Việt Nam", type: "le", score: 6.8 }, "Hẻm Cụt": { country: "Việt Nam", type: "bo" }, "Dad, I'm Sorry": { country: "Việt Nam", type: "bo", score: 6.6 },
  "Cuc's Uncle": { country: "Việt Nam", type: "le" }, "Cuc's Uncle 2": { country: "Việt Nam", type: "le" }, "Cuc's Uncle 3": { country: "Việt Nam", type: "le" },
  "Cuc's Uncle 4": { country: "Việt Nam", type: "le" }, "Cuc's Uncle 5": { country: "Việt Nam", type: "le" }, "Bunnie!!": { country: "Việt Nam", type: "le", score: 5.6 },
  "Mai": { country: "Việt Nam", type: "le", score: 6.9 }, "Gia đình Cục Súc": { country: "Việt Nam", type: "bo" }, "Gia đình Cục Súc đón Tết 2026": { country: "Việt Nam", type: "le" },
  "Gia đình Cục Súc 2": { country: "Việt Nam", type: "le" }, "Gia đình Cục Súc 3": { country: "Việt Nam", type: "le" }, "Gia đình Cục Súc đón Tết": { country: "Việt Nam", type: "le" },
  "Gia đình Cục Súc đón Tết 2": { country: "Việt Nam", type: "le" }, "The One Piece": { country: "Nhật Bản", type: "bo" }, "Swapped": { country: "Mỹ", type: "le", score: 7.2 },
  "Castaway Diva": { country: "Hàn Quốc", type: "bo", score: 8.0 }, "Believer 2": { country: "Hàn Quốc", type: "le", score: 5.6 }, "Strong Girl Nam-soon": { country: "Hàn Quốc", type: "bo", score: 6.6 },
  "A Time Called You": { country: "Hàn Quốc", type: "bo", score: 8.0 }, "King the Land": { country: "Hàn Quốc", type: "bo", score: 5.9 }, "The Uncanny Counter 2": { country: "Hàn Quốc", type: "bo", score: 8.0 },
  "Unlocked": { country: "Hàn Quốc", type: "le", score: 6.5 }, "Extraordinary Attorney Woo": { country: "Hàn Quốc", type: "bo", score: 8.5 }, "My Liberation Notes": { country: "Hàn Quốc", type: "bo", score: 8.2 },
  "The Parades": { country: "Nhật Bản", type: "le", score: 6.7 }, "House of Ninjas": { country: "Nhật Bản", type: "bo", score: 7.1 }, "The Apothecary Diaries": { country: "Nhật Bản", type: "bo", score: 7.6 },
  "Frieren: Beyond Journey's End": { country: "Nhật Bản", type: "bo", score: 8.5 }, "The Glory 2": { country: "Hàn Quốc", type: "bo", score: 8.2 }, "The Glory": { country: "Hàn Quốc", type: "bo", score: 8.2 },
  "My Demon": { country: "Hàn Quốc", type: "bo", score: 7.9 }, "Alchemy Of Souls": { country: "Hàn Quốc", type: "bo", score: 8.7 }, "Alchemy Of Souls 2": { country: "Hàn Quốc", type: "bo", score: 8.7 },
  "20th Century Girl": { country: "Hàn Quốc", type: "le", score: 7.4 }, "Scarlet Heart Ullavee": { country: "Thái Lan", type: "bo", score: 6.0 }, "Oxytoxin": { country: "Thái Lan", type: "bo", score: 9.0 },
  "The Gifted": { country: "Thái Lan", type: "bo", score: 8.2 }, "The Gifted: Graduation": { country: "Thái Lan", type: "bo", score: 8.1 }, "Blacklist": { country: "Thái Lan", type: "bo", score: 7.2 },
  "The Uncanny Counter": { country: "Hàn Quốc", type: "bo", score: 8.0 }, "Payback": { country: "Thái Lan", type: "bo", score: 8.7 }, "Coroner's Diary": { country: "Trung Quốc", type: "bo", score: 8.0 },
  "The Wanted Detective": { country: "Trung Quốc", type: "bo", score: 7.5 }, "A Lonely Hero's Journey": { country: "Trung Quốc", type: "bo", score: 6.4 }, "Yunchu's Vengeance": { country: "Trung Quốc", type: "bo", score: 8.5 },
  "Mousetrap": { country: "Hàn Quốc", type: "bo", score: 6.8 }, "The Art of Sarah": { country: "Hàn Quốc", type: "bo", score: 7.3 }, "Our Sticky Love": { country: "Hàn Quốc", type: "bo", score: 7.4 },
  "My Royal Nemesis": { country: "Hàn Quốc", type: "bo", score: 7.5 }, "We Are All Trying Here": { country: "Hàn Quốc", type: "bo", score: 8.4 }, "Can This Love Be Translated?": { country: "Hàn Quốc", type: "bo", score: 7.8 },
  "Dear X": { country: "Hàn Quốc", type: "bo", score: 7.6 }, "Head Over Heels": { country: "Hàn Quốc", type: "bo", score: 7.4 }, "Detective Kien: The Golden Curse": { country: "Việt Nam", type: "le" },
  "Inherit": { country: "Thái Lan", type: "le", score: 6.4 }, "Case Closed: The Counterfeit Case of Ultra 30": { country: "Nhật Bản", type: "le", score: 5.6 }, "Running Man Việt Nam 2026: Về Nhà": { country: "Việt Nam", type: "le" },
  "Running Man Việt Nam Mùa 3: Con Rối Tự Do": { country: "Việt Nam", type: "le" }, "Wednesday Addams": { country: "Mỹ", type: "bo", score: 8.0 }, "Wednesday: Season 2": { country: "Mỹ", type: "bo", score: 8.0 },
  "Under the Queen's Umbrella": { country: "Hàn Quốc", type: "bo", score: 8.4 }, "Be Mine": { country: "Thái Lan", type: "bo" }, "Love's Echoes": { country: "Thái Lan", type: "bo" },
  "Wish upon a star": { country: "Thái Lan", type: "bo" }, "Ditto": { country: "Thái Lan", type: "bo" }, "Cherish": { country: "Thái Lan", type: "bo" },
  "Detective Kien: The Headless Horror": { country: "Việt Nam", type: "le", score: 6.5 }, "Above Her Class": { country: "Thái Lan", type: "bo" }, "Kiss me, Stranger": { country: "Thái Lan", type: "bo" },
  "Lost in your eyes": { country: "Thái Lan", type: "bo" }, "Pie and the 7 Witches": { country: "Thái Lan", type: "bo" }, "Shooting Stars": { country: "Thái Lan", type: "bo" },
  "HiGH & LOW Born to be High": { country: "Thái Lan", type: "bo" }, "ITAEWON CLASS THAI EDITION": { country: "Thái Lan", type: "bo" }, "MY BEAUTIFUL ENEMY": { country: "Thái Lan", type: "bo" },
  "Blueprint": { country: "Thái Lan", type: "bo" }, "Beyond You": { country: "Thái Lan", type: "bo" }, "Safety Flirt": { country: "Thái Lan", type: "bo" },
  "The Jigsoul": { country: "Thái Lan", type: "bo" }, "Bake Love Feeling": { country: "Thái Lan", type: "bo" }, "Her": { country: "Thái Lan", type: "bo" },
  "Pluto": { country: "Thái Lan", type: "bo", score: 8.6 }, "23.5": { country: "Thái Lan", type: "bo", score: 8.2 }, "Whale Store xoxo": { country: "Thái Lan", type: "bo", score: 7.4 },
  "Us": { country: "Thái Lan", type: "bo", score: 8.3 }, "Enemies With Benefits": { country: "Thái Lan", type: "bo", score: 8.7 },

};

// =====================================================================
// Tên tiếng Việt: KHÓA bên trái phải giống HỆT "title" của phim trong danh sách.
// Đây là bản dịch sát nghĩa do mình gợi ý, KHÔNG phải tên chính thức.
// Hãy sửa theo tên của đơn vị phát hành (ví dụ tên trên Netflix Việt Nam).
// Phim nào để trống hoặc không có ở đây thì chỉ hiện tên gốc.
// Muốn đặt riêng cho một phim: thêm viTitle: "Tên Việt" ngay trong khối phim đó.
const VI_TITLES = {
  "Love Untangled": "Gỡ Rối Tình Yêu",
  "When Life Gives You Tangerines": "Khi cuộc đời cho bạn quả quýt",
  "The Great Flood": "Đại Hồng Thủy",
  "If Wishes Could Kill": "Điều Ước Đoạt Mạng",
  "Dead-End Job": "Việc Ma, Lương Quái",
  "Doctor X: Mafia in White": "Bác sĩ X: Mafia Áo Trắng",
  "Teach You a Lesson": "Bài học đáng đời",
  "100 Days of Deception": "100 Ngày Lừa Dối",
  "The Ancestral Home": "Nhà Gia Tiên",
  "Boyfriend on Demand": "Bạn trai theo yêu cầu",
  "Perfect Crown": "Phu Nhân Đại Quân Thế Kỉ 21",
  "Dad, I'm Sorry": "Bố Già",
  "Cuc's Uncle": "Cậu Út cậu con Cúc",
  "Cuc's Uncle 2": "Cậu Út cậu con Cúc 2",
  "Cuc's Uncle 3": "Cậu Út cậu con Cúc 3",
  "Cuc's Uncle 4": "Cậu Út cậu con Cúc 4",
  "Cuc's Uncle 5": "Cậu Út cậu con Cúc 5",
  "Bunnie!!": "Thỏ ơi!!",
  "The One Piece": "Đảo Hải Tặc",
  "Swapped": "Cuộc phiêu lưu biến hoá",
  "Castaway Diva": "Diva của đảo hoang",
  "Believer 2": "Độc Chiến 2",
  "Strong Girl Nam-soon": "Cô nàng mạnh mẽ Gang Nam Soon",
  "A Time Called You": "Thời Gian Gọi Tên Em",
  "King the Land": "Khách sạn vương giả",
  "The Uncanny Counter 2": "Nghệ thuật săn quỷ và nấu mì 2",
  "Unlocked": "Mở Khóa",
  "Extraordinary Attorney Woo": "Nữ luật sư kỳ lạ Woo Young-woo",
  "My Liberation Notes": "Nhật ký tự do của tôi",
  "The Parades": "Cuộc diễu hành",
  "House of Ninjas": "Ngôi nhà của ninja",
  "The Apothecary Diaries": "Dược sư tự sự",
  "Frieren: Beyond Journey's End": "Frieren: Phía sau hồi kết",
  "The Glory 2": "Vinh quang trong thù hận 2",
  "The Glory": "Vinh quang trong thù hận",
  "My Demon": "Chàng quỷ của tôi",
  "Alchemy Of Souls": "Hoàn hồn",
  "Alchemy Of Souls 2": "Hoàn hồn 2",
  "20th Century Girl": "Cô gái thế kỷ 20",
  "Scarlet Heart Ullavee": "Phép màu vượt thời gian",
  "The Gifted": "Năng Lực Trời Ban",
  "The Gifted: Graduation": "Năng Lực Trời Ban: Tốt Nghiệp",
  "Blacklist": "Danh sách đen",
  "Payback": "Báo Thù",
  "Coroner's Diary": "Triều Tuyết Lục",
  "The Wanted Detective": "Định Phong Ba",
  "A Lonely Hero's Journey": "Cô Châu",
  "Yunchu's Vengeance": "Vân Sơ Lệnh",
  "Tantara": "Chậm mà mãnh liệt",
  "The Uncanny Counter": "Nghệ thuật săn quỷ và nấu mì",
  "Tears of Steel": "Giọt Lệ Thép",
  "Tears of Steel - 4k version": "Giọt Lệ Thép - phiên bản 4k",
  "Mousetrap": "Bẫy Chuột",
  "The Art of Sarah": "Nghệ thuật lừa dối của Sarah",
  "Our Sticky Love": "Kẹo ngọt tình yêu",
  "Oxytoxin": "Vỗ Về Trái Tim",
  "My Royal Nemesis": "Kẻ thù hoàng gia của tôi",
  "We Are All Trying Here": "Cuộc chiến trong chúng ta",
  "Can This Love Be Translated?": "Tiếng yêu này, anh dịch được không?",
  "Dear X": "X Thân Mến",
  "Head Over Heels": "Ngưu Lang Chức Nữ",
  "Detective Kien: The Golden Curse": "Thám tử Kiên: Lời nguyền hoàng kim",
  "Inherit": "Độc Phụ",
  "Case Closed: The Counterfeit Case of Ultra 30": "Thám Tử Lừng Danh Conan: Vụ Án Mạng Số 30",
  "Under the Queen's Umbrella": "Dưới bóng trung điện",
  "Detective Kien: The Headless Horror": "Thám tử Kiên: Kỳ án không đầu",
  "Pluto": "Chuyện Tình Sao Diêm Vương",
  "23.5": "23.5 Độ Nghiêng Của Trái Đất",
  "Whale Store xoxo": "Cửa Hàng Tạp Hóa Cá Voi",
  "Us": "Chúng ta",
  "Enemies With Benefits": "Kẻ Thù Có Lợi Ích"
};
