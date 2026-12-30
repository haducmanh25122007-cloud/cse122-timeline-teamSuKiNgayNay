// Học liệu mở rộng do nhóm biên soạn: phân tích, đọc nguồn và tự kiểm tra.
const item = (title, paragraphs, review, sources) => ({ sections: [{ title, paragraphs }], review, sources });
const qa = (question, answer) => ({ question, answer });
const source = (title, url) => ({ title, url });

export const enrichment11 = {
  'l11-01': item(
    'Từ nguyên tắc quyền con người đến thay đổi thể chế',
    [
      'Để giải thích một cuộc cách mạng, hãy tách điều kiện lâu dài khỏi tác nhân làm xung đột bùng nổ. Sự phát triển kinh tế và những rào cản quyền lực tạo mâu thuẫn tích tụ; một quyết định thuế khóa hay khủng hoảng chính trị có thể đẩy mâu thuẫn tới đối đầu. Chỉ kể biến cố mở màn sẽ bỏ mất lí do các nhóm xã hội sẵn sàng tham gia.',
      'Có thể lập bảng Anh, Bắc Mỹ và Pháp theo bốn cột: quyền lực bị thách thức, lực lượng liên minh, thiết chế hình thành và những nhóm chưa được hưởng đầy đủ quyền. Cách làm này cho thấy cùng một mục tiêu mở rộng tự do có thể đi qua những hình thức khác nhau. Liên minh trong cách mạng cũng không đồng nghĩa mọi thành viên có lợi ích giống hệt nhau.',
      'Khi đọc Tuyên ngôn Độc lập Hoa Kỳ, cần nhận diện ai phát biểu, nói với đối tượng nào và muốn biện minh cho hành động gì. Văn bản giúp tìm hiểu lập luận của những người tuyên bố độc lập. Muốn đánh giá mức độ thực hiện các quyền được nêu, phải bổ sung nguồn về luật, lao động và đời sống; không biến một tuyên bố thành bằng chứng thay cho mọi trải nghiệm.'
    ],
    [
      qa('Vì sao mục tiêu chung không làm các cuộc cách mạng có hình thức giống nhau?', 'Mỗi nơi có quan hệ quyền lực và vấn đề cần giải quyết riêng. Bắc Mỹ đặt ra nhiệm vụ thoát lệ thuộc vào chính quốc, còn ở Pháp là xung đột với chế độ chuyên chế và đặc quyền. Vì vậy cần so sánh nhiệm vụ cụ thể trước khi khái quát điểm chung.'),
      qa('Một bạn dùng Tuyên ngôn năm 1776 để kết luận mọi cư dân lập tức bình đẳng. Cần bổ sung bước nào?', 'Phải kiểm tra việc hưởng quyền trong thực tế. Văn bản trình bày nguyên tắc và lập luận chính trị, chưa mô tả đầy đủ địa vị của từng nhóm. Đối chiếu thêm nguồn về chế độ nô lệ và giới hạn tham gia chính trị sẽ giúp đánh giá có căn cứ.')
    ],
    [source('National Archives · Bản chép Tuyên ngôn Độc lập Hoa Kỳ', 'https://www.archives.gov/founding-docs/declaration-transcript')]
  ),
  'l11-02': item(
    'Năng suất, thị trường và quan hệ lao động',
    [
      'Năng suất không chỉ tăng nhờ máy móc mà còn nhờ cách bố trí công đoạn, tiêu chuẩn hóa chi tiết và tổ chức vận chuyển trong nhà máy. Dây chuyền lắp ráp giúp quan sát mối quan hệ giữa kĩ thuật với quản trị. Tuy nhiên sản xuất được nhiều hàng hơn mới là một phần của câu chuyện; hàng hóa còn cần người mua, mạng lưới phân phối và nguồn vốn duy trì hoạt động.',
      'Hãy xét tình huống giả định: hai xưởng làm cùng số sản phẩm nhưng sử dụng số giờ lao động khác nhau. So sánh sản phẩm trên một giờ cho biết một mặt hiệu quả, chưa cho biết tiền công, an toàn hay mức phân phối lợi ích. Muốn đánh giá sự thay đổi xã hội, cần đọc đồng thời báo cáo sản lượng và tư liệu từ người lao động, thay vì lấy một chỉ báo làm đại diện cho tất cả.',
      'Sự tập trung doanh nghiệp có thể tạo quy mô vốn lớn và phối hợp sản xuất, đồng thời làm thay đổi vị thế của người mua, người làm thuê và đối thủ nhỏ. Khi phân tích độc quyền, nên vẽ mối liên hệ giữa vốn, ngân hàng, nhà máy và thị trường. Qua đó phân biệt một cơ sở công nghiệp hiện đại với cả hệ thống quan hệ kinh tế và quyền lực bao quanh nó.'
    ],
    [
      qa('Tăng sản lượng có đủ chứng minh điều kiện sống của công nhân được cải thiện không?', 'Chưa đủ vì sản lượng đo kết quả sản xuất. Cần thêm dữ liệu về tiền công thực tế, giờ làm và an toàn lao động. Các chỉ báo phải cùng thời kì và phạm vi để việc so sánh có ý nghĩa.'),
      qa('Một ảnh dây chuyền lắp ráp giúp trả lời được và chưa trả lời được điều gì?', 'Ảnh có thể cho thấy cách chia công đoạn và bố trí lao động tại thời điểm chụp. Ảnh không tự cho biết lợi nhuận, mức lương hay mức độ phổ biến của kiểu tổ chức ấy. Cần đọc chú thích và bổ sung hồ sơ sản xuất.')
    ],
    [source('The Henry Ford · Tổ chức sản xuất hàng loạt tại Highland Park', 'https://www.thehenryford.org/collections/explore/articles/detail/articles/2020/04/25/the-henry-ford-s-ingersoll-milling-machine-and-mass-production-at-highland-park')]
  ),
  'l11-03': item(
    'Phân biệt cách mạng, phục hồi kinh tế và xây dựng liên bang',
    [
      'Một trục thời gian tốt cần ghi cả thời điểm lẫn cấp độ thay đổi. Năm 1917 nói tới biến động chính quyền ở nước Nga, trong khi năm 1922 gắn với việc liên kết các nước cộng hòa thành nhà nước liên bang. Nếu chỉ đánh dấu bằng tên gọi rút gọn, người học dễ bỏ qua quá trình đàm phán, thiết lập cơ quan chung và phân định quan hệ giữa các thành viên.',
      'Nhu cầu liên kết có thể được phân tích bằng sơ đồ vấn đề và phương án: chiến tranh đặt ra yêu cầu phối hợp quốc phòng, phục hồi sản xuất cần trao đổi nguồn lực, còn lãnh thổ rộng đòi hỏi tổ chức quản lí. Những yêu cầu đó giúp giải thích động lực hình thành liên bang. Tuy nhiên nhu cầu chung không tự bảo đảm quan hệ bình đẳng trong mọi quyết định thực tế.',
      'Khi đọc văn kiện chính trị và hồ sơ nội bộ, hãy phân biệt mục tiêu được tuyên bố với cách bộ máy hoạt động. Một văn bản công khai cho biết nguyên tắc mà chính quyền muốn xác lập; báo cáo công vụ có thể cho thấy khó khăn triển khai. Đặt hai loại nguồn cạnh nhau giúp nghiên cứu khoảng cách giữa thiết kế thể chế và đời sống mà không đồng nhất Nga với toàn bộ Liên Xô.'
    ],
    [
      qa('Vì sao không nên ghi “Liên Xô thành lập năm 1917” trên niên biểu?', 'Cách ghi đó gộp biến động cách mạng với sự ra đời của một liên bang nhiều nước cộng hòa. Năm 1917 gắn với chính quyền Xô viết ở Nga. Liên bang Xô viết được thành lập năm 1922 và cần được đánh dấu thành một bước riêng.'),
      qa('Muốn nghiên cứu nguyên tắc bình đẳng giữa các nước cộng hòa cần dùng loại nguồn nào?', 'Trước hết đọc văn kiện quy định cơ cấu liên bang. Sau đó đối chiếu hồ sơ ra quyết định và quan hệ giữa trung ương với các thành viên. Chỉ một tuyên bố nguyên tắc chưa đủ để đánh giá toàn bộ thực tiễn.')
    ],
    [source('Library of Congress · Triển lãm tư liệu từ lưu trữ Nga: nhà nước Xô viết', 'https://www.loc.gov/exhibits/archives/intn.html')]
  ),
  'l11-04': item(
    'Đọc quá trình cải cách qua vấn đề và cơ chế điều chỉnh',
    [
      'Một mô hình phát triển cần huy động nguồn lực, tổ chức sản xuất và phản hồi khi kết quả không đạt yêu cầu. Để tìm hiểu cải cách, hãy xác định vấn đề mà chính sách muốn xử lí, động lực dành cho người sản xuất và cách nhà nước theo dõi việc thực hiện. Cách tiếp cận này cụ thể hơn việc chỉ ghi một mốc khởi đầu rồi liệt kê thành tựu.',
      'Khi so sánh Trung Quốc và Việt Nam, có thể dùng cùng nhóm câu hỏi về nông nghiệp, công nghiệp, trao đổi với bên ngoài và đời sống dân cư. Tuy nhiên số liệu phải đặt trong điều kiện xuất phát, dân số và khoảng thời gian tương ứng. Hai đường biểu diễn đều tăng không chứng minh hai nước đã áp dụng cùng một chính sách hay đạt kết quả giống nhau ở mọi lĩnh vực.',
      'Nghiên cứu khủng hoảng cũng cần phân biệt nguyên nhân tích tụ với quyết định trong giai đoạn cuối. Khó khăn kinh tế có thể tác động tới xã hội; phản ứng chính trị lại ảnh hưởng khả năng điều chỉnh kinh tế. Một bản giải thích có sức thuyết phục phải chỉ ra quan hệ giữa các yếu tố, đồng thời phân biệt bối cảnh chung với diễn biến riêng của từng quốc gia.'
    ],
    [
      qa('So sánh hai quá trình cải cách bằng một số GDP ở hai năm bất kì có hạn chế gì?', 'Số liệu khác năm và khác quy mô dân số không phản ánh trực tiếp cùng một vấn đề. Cần xác định chỉ tiêu, giá so sánh và giai đoạn. Có thể bổ sung cơ cấu việc làm, mức sống và khả năng tiếp cận dịch vụ để nhìn nhiều chiều.'),
      qa('Vì sao cần tách nguyên nhân lâu dài khỏi quyết định trong giai đoạn khủng hoảng?', 'Nguyên nhân lâu dài giúp giải thích nền tảng khó khăn. Các quyết định cụ thể có thể làm khủng hoảng dịu đi hoặc trầm trọng thêm. Phân biệt hai tầng giúp tránh quy toàn bộ quá trình cho một cá nhân hay một sự kiện.')
    ],
    [source('World Bank · Bốn thập niên cải cách và quá trình giảm nghèo ở Trung Quốc', 'https://www.worldbank.org/en/news/press-release/2022/04/01/lifting-800-million-people-out-of-poverty-new-report-looks-at-lessons-from-china-s-experience')]
  ),
  'l11-05': item(
    'Từ cảng thương mại đến mạng lưới kiểm soát thuộc địa',
    [
      'Một cảng biển không chỉ là nơi tàu cập bến mà còn liên kết kho hàng, thuế quan, thương nhân và các tuyến vận chuyển phía trong đất liền. Kiểm soát một đầu mối như Malacca có thể tác động tới luồng trao đổi rộng hơn vị trí trên bản đồ. Khi học quá trình xâm lược, nên đặt thành lũy và thương điếm vào mạng lưới kinh tế, thay vì xem chúng như những điểm rời rạc.',
      'Hãy thử đọc một tuyến đường từ vùng trồng cây xuất khẩu tới cảng. Tuyến ấy gợi câu hỏi về người sở hữu đất, người cung cấp lao động, cơ quan thu thuế và nơi nhận hàng. Cùng một công trình có thể tạo cơ hội buôn bán mới cho một bộ phận dân cư nhưng cũng phục vụ khai thác thuộc địa. Phải xác định từng nhóm lợi ích trước khi đánh giá tác động.',
      'Di sản kiến trúc ở đô thị cảng cho thấy nhiều lớp giao lưu, cai trị và thích nghi. Một tòa nhà còn lại không đại diện cho toàn bộ đời sống của cư dân trong nhiều thế kỉ. Đọc hồ sơ di sản cùng bản đồ và tư liệu cộng đồng sẽ giúp nhận ra sự đan xen giữa trao đổi văn hóa, bạo lực chinh phục và khả năng chủ động của người bản địa.'
    ],
    [
      qa('Tại sao chiếm một cảng chiến lược có thể đem lại ảnh hưởng vượt ra ngoài thành phố ấy?', 'Cảng là nút nối nhiều tuyến vận chuyển và nguồn hàng. Kiểm soát cảng có thể ảnh hưởng việc thu thuế, tiếp tế và lưu thông. Tuy vậy mức ảnh hưởng còn tùy sức kháng cự và sự tồn tại của các tuyến thay thế.'),
      qa('Một công trình giao thông thời thuộc địa nên được đánh giá bằng những câu hỏi nào?', 'Cần hỏi công trình phục vụ luồng hàng nào và do ai quyết định xây dựng. Tiếp đó xem nguồn vốn, lao động và phân phối lợi ích. Không thể chỉ dùng vẻ hiện đại của công trình để suy ra mục đích của toàn bộ chế độ.')
    ],
    [source('UNESCO World Heritage Centre · Melaka và George Town', 'https://whc.unesco.org/en/list/1223/')]
  ),
  'l11-06': item(
    'Độc lập là bước ngoặt mở ra nhiệm vụ xây dựng quốc gia',
    [
      'Một tuyên bố độc lập đánh dấu việc khẳng định quyền tự quyết nhưng không tự xóa bỏ mọi cơ chế lệ thuộc. Chính quyền mới còn cần tổ chức hành chính, bảo đảm sinh kế và xây dựng khả năng đại diện trên trường quốc tế. Vì vậy nên trình bày mỗi trường hợp bằng một chuỗi bước chuyển thay vì gói cả hành trình trong một ngày lễ kỉ niệm.',
      'Khi đối chiếu hai nước Đông Nam Á, có thể chọn ba tiêu chí: cách tập hợp lực lượng, phương thức giành quyền và công việc sau tuyên bố. Hoàn cảnh chiến tranh thế giới tạo cơ hội chung, nhưng tương quan trong nước và phản ứng của lực lượng bên ngoài khác nhau. Cùng một thời cơ quốc tế vì thế không dẫn tới kết quả giống hệt nhau hoặc cùng tốc độ ở mọi nơi.',
      'Tuyên bố về trao trả độc lập cho các nước và dân tộc thuộc địa năm 1960 là nguồn để tìm hiểu cách quyền tự quyết được khẳng định ở Liên hợp quốc. Văn kiện này ra đời sau nhiều cuộc đấu tranh đã diễn ra. Khi dùng nguồn, phải phân biệt thời điểm một nguyên tắc được diễn đạt trong tổ chức quốc tế với thời điểm từng dân tộc giành và củng cố độc lập.'
    ],
    [
      qa('Tại sao tuyên bố độc lập và hoàn thành bảo vệ nền độc lập có thể cách nhau một thời gian?', 'Một văn kiện không tự làm lực lượng đối địch rút đi hoặc bộ máy mới vận hành ổn định. Quốc gia có thể còn phải đấu tranh quân sự và ngoại giao. Việc xây dựng nền kinh tế và thiết chế cũng cần thời gian.'),
      qa('Có thể lấy năm 1960 làm năm độc lập chung của mọi nước Đông Nam Á không?', 'Không thể vì hành trình của từng nước có mốc riêng. Năm 1960 gắn với một tuyên bố quan trọng của Liên hợp quốc và phong trào phi thực dân hóa rộng hơn. Phải đối chiếu niên biểu từng nước để tránh đánh đồng.')
    ],
    [source('United Nations · Hồ sơ Tuyên bố về trao trả độc lập cho các nước và dân tộc thuộc địa, 1960', 'https://legal.un.org/avl/ha/dicc/dicc.html')]
  ),
  'l11-07': item(
    'Giải thích thắng lợi bằng hệ thống chuẩn bị và phối hợp',
    [
      'Một chiến thắng trên sông phải được đặt trong toàn bộ chiến dịch. Nếu chỉ chú ý bãi cọc, người học sẽ bỏ qua việc theo dõi đối phương, tổ chức lực lượng, bảo đảm lương thực và phối hợp các hướng đánh. Địa hình tạo điều kiện nhưng chỉ phát huy tác dụng khi được sử dụng đúng thời điểm và gắn với kế hoạch có khả năng thực hiện.',
      'Có thể xây dựng sơ đồ nhân quả cho năm 1288 theo ba lớp: chuẩn bị của lực lượng kháng chiến, khó khăn hậu cần của quân xâm lược và diễn biến khi rút quân. Mỗi mũi tên phải có lời giải thích về cơ chế tác động, chẳng hạn thiếu tiếp tế làm giảm khả năng duy trì chiến dịch. Không nên dùng từ “quyết định” cho mọi yếu tố vì như vậy sẽ không còn thấy vai trò khác nhau của chúng.',
      'Nguồn sử thành văn, dấu tích khảo cổ và địa hình hiện nay trả lời những câu hỏi không hoàn toàn giống nhau. Di tích giúp hình dung không gian, còn niên đại và cách sử dụng cần hồ sơ nghiên cứu cụ thể. Khi tham quan, hãy ghi điều quan sát trực tiếp và điều biết qua thuyết minh thành hai phần; đây là bước đầu để phân biệt bằng chứng với cách diễn giải.'
    ],
    [
      qa('Vì sao không thể giải thích Bạch Đằng năm 1288 chỉ bằng sự lên xuống của thủy triều?', 'Thủy triều là điều kiện tự nhiên được khai thác. Thành công còn gắn với chuẩn bị, chỉ huy và phối hợp lực lượng. Cần nối điều kiện ấy với toàn bộ tình thế chiến dịch mới giải thích được kết quả.'),
      qa('Từ một chuyến tham quan bãi cọc, có thể khẳng định ngay mọi chi tiết trận đánh không?', 'Không vì một dấu tích phải được xác định niên đại và bối cảnh. Cảnh quan hiện tại cũng có thể khác quá khứ. Người học cần đối chiếu hồ sơ khảo cổ, sử liệu và chú thích tại di tích.')
    ],
    [source('Bảo tàng Lịch sử quốc gia · Chiến thắng quân Nguyên – Mông lần thứ ba', 'https://baotanglichsu.vn/vi/Articles/3097/15641/ky-niem-726-nam-1288-2014-chien-thang-quan-nguyen-mong-lan-thu-3.html')]
  ),
  'l11-08': item(
    'Từ xây dựng căn cứ đến kết thúc chiến tranh giải phóng',
    [
      'Một lực lượng khởi nghĩa muốn tồn tại phải giải quyết những việc rất cụ thể: có địa bàn đứng chân, nguồn lương thực, người tham gia và mạng lưới liên lạc. Khi quy mô mở rộng, yêu cầu chỉ huy và quan hệ với cư dân cũng thay đổi. Do đó quá trình từ khởi nghĩa đến chiến tranh giải phóng không chỉ là tăng số trận đánh mà còn là trưởng thành về tổ chức.',
      'Với Lam Sơn, hãy chia tiến trình thành bảo toàn lực lượng, mở rộng địa bàn và tạo chuyển biến có lợi để kết thúc chiến tranh. Trong mỗi giai đoạn, cần nêu vấn đề đặt ra và cách lựa chọn địa bàn, phương thức vận động hoặc tác chiến. Một quyết định chỉ được giải thích đầy đủ khi biết những điều kiện mà người đương thời phải cân nhắc, thay vì suy từ kết quả cuối cùng rằng thắng lợi luôn chắc chắn.',
      'Kết thúc chiến tranh còn liên quan việc đối phương rút quân và tổ chức lại đời sống sau xung đột. Tư tưởng nhân nghĩa có thể được tìm hiểu qua quan hệ giữa mục đích chính trị, ứng xử với dân và cách tìm giải pháp chấm dứt giao tranh. Khi đọc tác phẩm thời kì này, cần nhận diện thể loại và hoàn cảnh công bố để phân biệt lời tuyên cáo với bản tường thuật từng trận.'
    ],
    [
      qa('Vì sao mở rộng địa bàn không đơn thuần là tăng diện tích trên bản đồ?', 'Địa bàn mới có thể bổ sung nhân lực và nguồn lương thực. Nó cũng đặt ra yêu cầu tổ chức quản lí và giữ quan hệ với cư dân. Vì thế cần xem cả khả năng khai thác nguồn lực lẫn gánh nặng bảo vệ.'),
      qa('Khi đọc một bài cáo về thắng lợi, cần tránh suy luận nào?', 'Không nên coi mọi câu trong đó là bản ghi trực tiếp theo trình tự chiến trường. Bài cáo có mục đích công bố và khẳng định tính chính nghĩa. Các chi tiết diễn biến cần đối chiếu thêm sử liệu và niên biểu.')
    ],
    [source('Tư liệu văn kiện Đảng · Lịch sử tư tưởng quân sự Việt Nam, tập 1: các phần về Lam Sơn', 'https://tulieuvankien.dangcongsan.vn/van-kien-tu-lieu-ve-dang/book/sach-chinh-tri/lich-su-tu-tuong-quan-su-viet-nam-tap-1-tu-the-ky-iii-tr-cn-den-the-ky-xv-324')]
  ),
  'l11-09': item(
    'Phân biệt ý tưởng cải cách với điều kiện thực hiện',
    [
      'Một biện pháp cải cách cần được phân tích theo bốn bước: vấn đề cần giải quyết, nhóm chịu tác động, nguồn lực thực hiện và dấu hiệu đánh giá kết quả. Chẳng hạn giới hạn ruộng đất tác động tới quan hệ quyền lực ở nông thôn, không chỉ số lượng ruộng được ghi trong quy định. Phản ứng của các nhóm xã hội có thể làm kết quả khác xa ý định ban đầu.',
      'Đối với tiền giấy, việc ban hành mới chỉ mở đầu quá trình thay đổi. Cần tìm hiểu người dân có thể sử dụng ở đâu, cơ quan nào tiếp nhận, cách kiểm soát và sự tin tưởng vào giá trị trao đổi. Đây là tình huống giúp phân biệt tính mới của một chính sách với khả năng vận hành. Không nên lấy thói quen dùng tiền giấy ngày nay để kết luận người đương thời chắc chắn phải chấp nhận ngay.',
      'Thành Nhà Hồ là bằng chứng vật chất quan trọng về xây dựng và tổ chức không gian quyền lực. Tuy nhiên quy mô thành đá không tự chứng minh toàn bộ cải cách thành công hoặc mọi tầng lớp ủng hộ triều đại. Muốn đánh giá, phải nối di tích với tư liệu chính trị, kinh tế và diễn biến kháng chiến; đồng thời phân biệt giá trị lịch sử của di sản với kết cục của chính quyền.'
    ],
    [
      qa('Một chính sách có mục tiêu tiến bộ có bảo đảm đạt kết quả như mong muốn không?', 'Không vì mục tiêu còn phải đi qua cơ chế thực hiện. Năng lực quản lí, nguồn lực và phản ứng xã hội đều có thể ảnh hưởng. Cần dựa vào kết quả và hoàn cảnh để đánh giá, bên cạnh nội dung quy định.'),
      qa('Tại sao không thể dùng thất bại năm 1407 để bác bỏ mọi giá trị cải cách?', 'Kết quả kháng chiến chịu nhiều yếu tố ngoài từng chính sách. Có biện pháp chứa điểm mới nhưng triển khai hạn chế. Phân tích riêng mục tiêu, hiệu quả và bối cảnh giúp đánh giá công bằng hơn.')
    ],
    [source('UNESCO World Heritage Centre · Thành Nhà Hồ', 'https://whc.unesco.org/en/list/1358/')]
  ),
  'l11-10': item(
    'Bộ máy, khoa cử và kiểm soát trách nhiệm quan lại',
    [
      'Một sơ đồ bộ máy chỉ hữu ích khi giải thích được dòng công việc. Hãy thử đặt một vụ việc ở địa phương vào sơ đồ: ai tiếp nhận, ai quyết định, cơ quan nào kiểm tra và ai chịu trách nhiệm nếu làm sai. Qua đó thấy việc phân công chức năng và kiểm soát quan lại bổ sung cho nhau; đặt thêm tên cơ quan mà không rõ quan hệ chưa đủ tạo hiệu lực quản lí.',
      'Khoa cử cung cấp con đường tuyển chọn dựa trên học vấn, nhưng nội dung học và nhóm người có cơ hội dự thi chịu giới hạn của xã hội đương thời. Bia tiến sĩ cho phép tìm hiểu cách triều đình ghi nhận người đỗ và gửi thông điệp về trách nhiệm của người có học. Đọc danh sách ghi danh không tự cho biết đầy đủ năng lực thực tế hay cách hành xử của mọi quan lại sau khi được bổ nhiệm.',
      'Khi phân tích cải cách, cần nối tuyển người với quy định nhiệm vụ, cơ chế giám sát và xử lí vi phạm. Một hệ thống có thể đề ra chuẩn mực rõ nhưng thực hiện không đồng đều giữa các nơi. Vì vậy nên đặt văn bản quy định cạnh ghi chép về thực thi, thay vì suy rằng triều đình công bố một điều luật thì mọi vấn đề liên quan đã được giải quyết.'
    ],
    [
      qa('Tại sao tuyển được người có học vẫn cần giám sát trong quá trình làm quan?', 'Thi cử đánh giá một phần năng lực tại thời điểm tuyển chọn. Việc thực thi còn liên quan trách nhiệm, lợi ích và hoàn cảnh công vụ. Giám sát giúp kiểm tra cách quyền lực được sử dụng sau bổ nhiệm.'),
      qa('Bia tiến sĩ có giá trị và giới hạn gì khi tìm hiểu giáo dục thời Lê?', 'Bia cho biết việc ghi danh và quan niệm đề cao học vấn của triều đình. Nó không phản ánh toàn bộ người học hoặc mọi hình thức truyền tri thức. Cần kết hợp tư liệu thi cử và đời sống xã hội để mở rộng góc nhìn.')
    ],
    [source('Trung tâm Văn Miếu – Quốc Tử Giám · Trưng bày Sử đá lưu danh', 'https://www.vanmieu.gov.vn/vi/visit/exhibition/stone-steles-of-achievement')]
  ),
  'l11-11': item(
    'Theo dấu một công việc qua hồ sơ hành chính triều Nguyễn',
    [
      'Quản lí lãnh thổ rộng đòi hỏi thông tin đi từ địa phương tới trung ương và quyết định quay trở lại nơi thực hiện. Bên cạnh việc chia tỉnh, hãy chú ý ai lập báo cáo, thời gian truyền tin và cách kiểm tra kết quả. Nếu thiếu người có năng lực hoặc nguồn lực thi hành, một cơ cấu được vẽ rõ trên giấy vẫn có thể vận hành chậm và khác nhau giữa các địa bàn.',
      'Châu bản giúp hình dung một phần quy trình công vụ: cơ quan tâu trình, nội dung đề xuất và ý kiến phê duyệt của nhà vua. Khi đọc bản giới thiệu, cần ghi ngày tháng, cơ quan soạn và việc đang xin quyết định. Dấu phê là dữ kiện về quá trình xử lí hồ sơ, không nên tách khỏi toàn văn rồi gán cho nó một ý nghĩa bao quát mọi chính sách của triều đại.',
      'Để so sánh cải cách Minh Mạng với Lê Thánh Tông, có thể chọn cùng tiêu chí về quan hệ trung ương và địa phương, tuyển dụng và giám sát. Điểm giống nhau trong mục tiêu củng cố quản lí không có nghĩa hai hệ thống sao chép nhau. Cần trở lại bối cảnh lãnh thổ, giao thông và nguồn lực của từng thời kì trước khi rút bài học về phân định trách nhiệm.'
    ],
    [
      qa('Chia lại địa giới có tự động làm bộ máy hoạt động hiệu quả hơn không?', 'Không vì thay đổi địa giới mới là một điều kiện tổ chức. Hiệu quả còn phụ thuộc nhân lực, thông tin và nguồn lực thực hiện. Cần theo dõi cách xử lí công việc sau thay đổi để đánh giá.'),
      qa('Một châu bản có lời phê của vua cho phép khẳng định điều gì?', 'Nó cho biết ý kiến xử lí đối với công việc được ghi trong hồ sơ. Phải xem đúng ngày tháng, cơ quan và nội dung đề nghị. Không thể từ một hồ sơ riêng suy ra mọi địa phương đều thực hiện giống nhau.')
    ],
    [source('UNESCO · Châu bản triều Nguyễn trong Chương trình Ký ức thế giới', 'https://www.unesco.org/en/memory-world/imperial-archives-nguyen-dynasty-1802-1945')]
  ),
  'l11-12': item(
    'Biển như một mạng lưới giao thông, sinh kế và hệ sinh thái',
    [
      'Tầm quan trọng của một vùng biển thể hiện qua quan hệ với các không gian khác. Tuyến hàng hải nối cảng, vùng sản xuất và nơi tiêu dùng; ngư trường liên hệ với cộng đồng ven bờ và thị trường thủy sản. Vì vậy trên bản đồ học tập, nên thêm đường kết nối và chú giải chức năng, thay vì chỉ đánh dấu vị trí rồi kết luận chung rằng vùng biển quan trọng.',
      'Một sự cố môi trường có thể ảnh hưởng nhiều mắt xích: nguồn lợi sinh vật suy giảm tác động tới sinh kế, thu nhập thay đổi ảnh hưởng dịch vụ ven biển, còn ô nhiễm có thể lan theo dòng nước. Sơ đồ này giúp nhận ra lợi ích kinh tế và trách nhiệm bảo vệ môi trường không tách rời. Không nên chỉ thống kê những gì có thể khai thác mà bỏ qua khả năng phục hồi của hệ sinh thái.',
      'Khi đọc thông tin về vận tải biển, cần kiểm tra năm thống kê, phạm vi tuyến và đơn vị đo. Tỉ lệ tính theo khối lượng hàng khác với tỉ lệ tính theo giá trị. Một con số về hàng hóa toàn cầu không tự là con số riêng của Biển Đông. Thói quen ghi rõ phạm vi và mẫu số giúp bài trình bày chính xác mà không cần đưa vào những số liệu chưa kiểm chứng.'
    ],
    [
      qa('Vì sao sơ đồ về giá trị của biển cần có cả kinh tế và môi trường?', 'Các hoạt động sản xuất dựa vào điều kiện tự nhiên và hệ sinh thái. Khai thác quá mức có thể làm suy giảm chính nguồn sinh kế. Đặt hai mặt trong cùng sơ đồ giúp thấy quan hệ lâu dài giữa lợi ích và trách nhiệm.'),
      qa('Một bài viết nêu tỉ lệ thương mại đi qua biển nhưng không ghi cách tính. Cần làm gì?', 'Tìm nguồn gốc và năm của số liệu. Kiểm tra đó là tỉ lệ theo khối lượng hay giá trị và nói về vùng nào. Khi chưa xác định được phạm vi, không nên đưa con số vào kết luận của bài.')
    ],
    [source('International Maritime Organization · Vận tải biển và bảo vệ đại dương', 'https://www.imo.org/en/mediacentre/hottopics/pages/oceans-default.aspx')]
  ),
  'l11-13': item(
    'Lập hồ sơ chứng cứ về hoạt động trên biển',
    [
      'Một hồ sơ lịch sử đáng tin cần cho phép người khác lần lại nguồn. Khi giới thiệu châu bản hoặc địa chí, hãy ghi tên tài liệu, ngày tháng, cơ quan lưu giữ và hoạt động được mô tả. Sau đó phân biệt điều văn bản trực tiếp nói tới với nhận xét của người nghiên cứu. Cách trình bày này giúp tránh dùng một hình ảnh đẹp nhưng thiếu xuất xứ làm bằng chứng cho nhiều kết luận khác nhau.',
      'Các tài liệu về cử người đi biển, đo đạc hay xử lí công việc có thể được sắp thành bảng theo thời gian, nhiệm vụ và cơ quan tham gia. Bảng không chỉ liệt kê số lượng văn bản mà còn làm rõ quan hệ giữa chúng. Nếu một khoảng thời gian thiếu hồ sơ, cần ghi đó là giới hạn của tập tư liệu đang sử dụng, không tự điền bằng suy đoán về hoạt động chưa được chứng minh.',
      'Bản đồ cũng cần được đọc như một sản phẩm có mục đích và quy ước thể hiện. Tên địa danh, đường hành trình và màu sắc có thể mang chức năng khác nhau tùy loại bản đồ. Học sinh nên so sánh chú giải với phần thuyết minh, kiểm tra bản gốc hoặc hồ sơ lưu trữ và diễn đạt trong phạm vi chứng cứ. Phân biệt câu hỏi lịch sử với câu hỏi pháp lí giúp xác định đúng loại tài liệu cần tìm.'
    ],
    [
      qa('Vì sao cần ghi cả cơ quan ban hành và công việc trong một châu bản?', 'Cơ quan giúp xác định bối cảnh thẩm quyền và quy trình công vụ. Công việc cho biết văn bản trực tiếp đề cập điều gì. Đặt hai yếu tố cạnh nhau sẽ hạn chế việc trích rời một câu rồi suy rộng quá mức.'),
      qa('Nếu hai bản đồ thể hiện địa danh khác nhau, có thể kết luận ngay một bản sai không?', 'Chưa thể vì chúng có thể khác niên đại, mục đích và quy ước ghi tên. Cần kiểm tra nguồn gốc và chú giải trước. Sau đó mới đối chiếu với tài liệu cùng thời để giải thích khác biệt.')
    ],
    [source('Cục Văn thư và Lưu trữ nhà nước · Châu bản triều Nguyễn về Hoàng Sa, Trường Sa', 'https://archives.org.vn/gioi-thieu-tai-lieu-nghiep-vu/chau-ban-trieu-nguyen-nhung-chung-cu-lich-su-phap-ly-ve-chu-quyen-cua-viet-nam-doi-voi-hoang-sa-truong-sa.htm')]
  )
};
