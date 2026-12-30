// Phần phân tích và câu hỏi tự học do nhóm biên soạn; nguồn dùng để đối chiếu.
const lesson = (title, paragraphs, review, sourceTitle, url) => ({
  sections: [{ title, paragraphs }],
  review: review.map(([question, answer]) => ({ question, answer })),
  sources: [{ title: sourceTitle, url }]
});

export const enrichment10 = {
  'l10-01': lesson(
    'Từ dấu vết quá khứ đến một nhận định có căn cứ',
    [
      'Hãy thử đọc một bức ảnh lễ hội theo ba lớp thông tin. Lớp quan sát gồm trang phục, đồ vật, vị trí con người và chữ xuất hiện trong ảnh. Lớp giải thích liên hệ những chi tiết ấy với địa điểm, thời gian và hoạt động. Lớp kiểm chứng yêu cầu tìm chú thích gốc, người chụp hoặc ảnh khác. Cách làm này giúp tránh biến một suy đoán hợp lí thành sự thật đã được xác nhận.',
      'Phiến đá Rosetta có văn bản bằng ba hệ chữ nhưng không vì vậy mà phản ánh toàn bộ đời sống Ai Cập. Một văn bản chính thức thường được tạo ra với người đọc, mục đích và hoàn cảnh cụ thể. Người học cần hỏi văn bản muốn khẳng định điều gì, bỏ qua điều gì và có thể được đối chiếu với nguồn nào. Sử liệu quý vẫn có phạm vi chứng minh nhất định.'
    ],
    [
      ['Vì sao hai bài viết dùng cùng một bức ảnh vẫn có thể đưa ra kết luận khác nhau?', 'Hai tác giả có thể đặt câu hỏi và lựa chọn chi tiết khác nhau. Cần xem họ sử dụng chú thích, hoàn cảnh và nguồn đối chiếu ra sao. Kết luận thuyết phục hơn là kết luận giải thích được bằng chứng và nêu rõ giới hạn của ảnh.'],
      ['Phát hiện thêm tư liệu có làm thay đổi hiện thực lịch sử không?', 'Sự việc đã xảy ra không thay đổi theo tư liệu mới. Điều có thể thay đổi là hiểu biết của con người về sự việc ấy. Vì vậy cần cập nhật nhận thức nhưng không đồng nhất nhận thức với chính quá khứ.']
    ],
    'British Museum · Hướng dẫn triển lãm Giải mã chữ tượng hình',
    'https://www.britishmuseum.org/sites/default/files/2022-10/Hieroglyphs_unlocking_ancient_Egypt_large_print_guide_The_British_Museum.pdf'
  ),
  'l10-02': lesson(
    'Thiết kế một dự án lịch sử ngay trong cộng đồng',
    [
      'Một dự án nhỏ nên bắt đầu bằng câu hỏi đủ hẹp, chẳng hạn một ngôi chợ đã thay đổi chức năng như thế nào qua các thế hệ. Nhóm học sinh xác định khoảng thời gian, khu vực khảo sát và loại thông tin cần thu thập. Bản đồ, ảnh gia đình, văn bản quản lí và lời kể người buôn bán có thể bổ sung cho nhau. Không cần gom thật nhiều tài liệu nếu chưa biết chúng trả lời câu hỏi nào.',
      'Trong lúc phỏng vấn, cần ghi ngày, người cung cấp, hoàn cảnh trò chuyện và xin phép trước khi công bố ảnh hoặc lời kể. Kí ức cá nhân giúp hiểu trải nghiệm, cảm xúc và cách cộng đồng nhìn quá khứ, còn mốc hành chính nên đối chiếu với hồ sơ tương ứng. Nếu lời kể khác nhau, có thể trình bày sự khác biệt và tiếp tục tìm nguồn, thay vì tự ghép thành một câu chuyện chắc chắn.'
    ],
    [
      ['Muốn tìm hiểu lịch sử một ngôi chợ, nên phỏng vấn hay đọc hồ sơ trước?', 'Có thể bắt đầu từ nguồn dễ tiếp cận để xác định câu hỏi. Sau đó cần phối hợp lời kể với bản đồ, ảnh và văn bản có liên quan. Không có một loại nguồn duy nhất trả lời tốt mọi khía cạnh của đời sống ngôi chợ.'],
      ['Một sản phẩm kể chuyện hấp dẫn đã đủ được xem là dự án lịch sử tốt chưa?', 'Sự hấp dẫn giúp người xem tiếp nhận nội dung. Dự án còn cần nguồn kiểm tra được, chú thích rõ và kết luận phù hợp chứng cứ. Những chi tiết sáng tạo phải được phân biệt với thông tin đã xác nhận.']
    ],
    'UNESCO · Bảo tồn và phát huy quần thể di tích, đô thị lịch sử Huế',
    'https://whc.unesco.org/en/280/?id=767'
  ),
  'l10-03': lesson(
    'Phối hợp phương pháp khi đọc một di chỉ khảo cổ',
    [
      'Giả sử một hố khai quật có nền nhà, mảnh gốm và hạt cây cháy. Nhà khảo cổ cần ghi vị trí tương đối của chúng trước khi lấy mẫu; người nghiên cứu thực vật có thể hỗ trợ nhận diện hạt cây, còn người phân tích vật liệu xem cách chế tác gốm. Mỗi kết quả chỉ giải đáp một phần câu hỏi về nơi cư trú. Muốn hiểu hoạt động của con người phải kết nối các thông tin trong cùng bối cảnh.',
      'Niên đại của một mẫu không tự động là niên đại xây toàn bộ công trình. Cần biết mẫu thuộc lớp nào, có thể bị di chuyển hay lẫn với vật liệu khác không và phương pháp đo phù hợp đến đâu. Tương tự, một bản đồ số đẹp chỉ cho thấy dữ liệu được trình bày rõ hơn; độ chính xác lịch sử vẫn phụ thuộc hồ sơ khảo sát, cách chọn điểm và cách giải thích.'
    ],
    [
      ['Vì sao một mảnh gốm còn nguyên vị trí có thể có giá trị nghiên cứu hơn mảnh đẹp nhưng mất xuất xứ?', 'Vị trí giúp xác định quan hệ với nền nhà, lớp đất và hiện vật khác. Những quan hệ ấy hỗ trợ giải thích công năng và trình tự sử dụng. Mảnh đẹp mất bối cảnh vẫn nghiên cứu được một số đặc điểm, nhưng nhiều câu hỏi không còn đủ căn cứ.'],
      ['Kết quả từ hai phương pháp không trùng nhau thì nên xử lí thế nào?', 'Cần kiểm tra mẫu, phạm vi đo và giả định của từng phương pháp. Hai kết quả có thể đang nói về hai thời điểm hoặc hai hoạt động khác nhau. Chưa nên bỏ một kết quả chỉ vì nó không phù hợp cách giải thích ban đầu.']
    ],
    'Society for American Archaeology · Hiện vật và bối cảnh khảo cổ',
    'https://www.saa.org/Member/SAAMember/About-Archaeology/What-is-Archaeology.aspx'
  ),
  'l10-04': lesson(
    'Cân bằng bảo tồn, tham quan và đời sống cư dân',
    [
      'Một điểm di sản không chỉ gồm công trình nổi tiếng ở trung tâm. Đường đi, mặt nước, cây xanh, khu cư trú và những hoạt động gắn với nơi chốn cũng góp phần tạo nên ý nghĩa. Với Huế, cách đọc mối liên hệ giữa thành quách, lăng tẩm và cảnh quan giúp người học hiểu di sản như một tổng thể. Nếu chỉ giữ một mặt tiền đẹp mà phá vỡ không gian xung quanh, nhiều thông tin lịch sử có thể bị mất.',
      'Khi đề xuất mở tuyến du lịch, nên đặt ba nhóm câu hỏi: di tích chịu tác động gì, người dân được tham gia thế nào và khách tiếp nhận thông tin có chính xác không. Một lối đi thuận tiện có thể giảm việc giẫm lên dấu tích; một bảng chú thích tốt có thể giúp khách phân biệt phần gốc với phần tu bổ. Số người đến thăm chỉ là một chỉ báo, không thay thế đánh giá tình trạng bảo tồn.'
    ],
    [
      ['Một di tích được sơn mới hoàn toàn có chắc được bảo tồn tốt hơn không?', 'Bề ngoài mới không cho biết mức độ giữ gìn dấu tích gốc. Cần kiểm tra hồ sơ, vật liệu và mục tiêu của việc can thiệp. Bảo tồn có thể ưu tiên gia cố và giữ thông tin cũ hơn là làm công trình giống một bản dựng mới.'],
      ['Vì sao cư dân quanh di sản cần tham gia xây dựng tuyến tham quan?', 'Họ có tri thức và sinh hoạt gắn với địa điểm. Hoạt động tham quan tác động trực tiếp đến việc đi lại, nghề nghiệp và không gian sống của họ. Sự tham gia giúp phương án phù hợp hơn và tạo động lực gìn giữ di sản.']
    ],
    'UNESCO · Hồ sơ Di sản thế giới Quần thể di tích Cố đô Huế',
    'https://whc.unesco.org/en/list/678'
  ),
  'l10-05': lesson(
    'So sánh văn minh bằng câu hỏi và tiêu chí chung',
    [
      'Để so sánh hai nền văn minh, trước hết cần đặt chúng trong không gian và khoảng thời gian tương ứng. Có thể lập bảng theo các tiêu chí môi trường, sinh kế, tổ chức xã hội, chữ viết và thành tựu. Bảng sẽ giúp thấy một đặc điểm có thể xuất hiện dưới nhiều hình thức khác nhau. Việc một cộng đồng không để lại công trình đồ sộ không đủ để kết luận đời sống văn hóa của họ nghèo nàn.',
      'Chữ viết cho thấy quan hệ giữa nhu cầu xã hội và sáng tạo kĩ thuật. Những bảng đất sét ghi chép hoạt động quản lí ở Lưỡng Hà gợi cách tìm hiểu ai cần thông tin, thông tin được giữ ở đâu và ai có khả năng đọc. Từ đó có thể nối thành tựu văn hóa với trao đổi, phân phối và tổ chức lao động, thay vì học chữ viết như một tên gọi đứng riêng.'
    ],
    [
      ['Có thể dùng số công trình kiến trúc còn lại để xếp hạng toàn bộ các nền văn minh không?', 'Không thể vì vật liệu, điều kiện bảo tồn và lịch sử phá hủy khác nhau. Di sản còn lại chỉ là một phần dấu vết của đời sống trước đây. Cần sử dụng nhiều tiêu chí và nhiều loại bằng chứng để so sánh.'],
      ['Vì sao chữ viết nên được học cùng kinh tế và tổ chức xã hội?', 'Việc ghi chép thường đáp ứng nhu cầu thực tế của cộng đồng. Nội dung văn bản cho biết hoạt động quản lí, trao đổi hoặc niềm tin. Đặt chữ viết trong quan hệ ấy giúp giải thích vì sao nó được sử dụng và phát triển.']
    ],
    'The Metropolitan Museum of Art · Nguồn gốc chữ viết',
    'https://www.metmuseum.org/ko/essays/the-origins-of-writing'
  ),
  'l10-06': lesson(
    'Đọc kim tự tháp như bằng chứng về cả một xã hội',
    [
      'Một kim tự tháp trước hết là một bộ phận trong không gian mộ táng, quyền lực và tín ngưỡng của Ai Cập cổ đại. Khi quan sát hình ảnh, hãy tìm quan hệ giữa công trình chính, lối tiếp cận, đền và các dấu tích xung quanh. Cách đọc theo quần thể giúp tránh nhìn công trình như một khối đá tách rời đời sống. Hồ sơ Memphis và vùng mộ táng cho thấy nhiều loại kiến trúc, không phải chỉ một kiểu lăng.',
      'Quy mô xây dựng đặt ra câu hỏi về khai thác vật liệu, vận chuyển, lương thực và phân công công việc. Những câu hỏi này kết nối thành tựu kiến trúc với nông nghiệp, thủ công và quản lí. Người học không cần đoán một kĩ thuật cụ thể khi chưa có bằng chứng. Điều quan trọng là nêu được vì sao một công trình lớn đòi hỏi nhiều loại tri thức và sự phối hợp trong thời gian dài.'
    ],
    [
      ['Từ quy mô kim tự tháp có thể nêu những câu hỏi nào về tổ chức xã hội?', 'Có thể hỏi ai huy động nguồn lực và lao động được phân công ra sao. Cũng cần tìm cách cung cấp vật liệu, công cụ và lương thực. Những câu hỏi ấy phải được trả lời bằng khảo cổ và văn bản, không bằng suy đoán từ kích thước công trình.'],
      ['Vì sao không nên dùng một lăng mộ để mô tả toàn bộ cư dân Ai Cập?', 'Lăng mộ phản ánh rõ chủ nhân và mục đích mộ táng của nó. Đời sống của những nhóm xã hội khác có thể khác biệt đáng kể. Cần đối chiếu khu cư trú, đồ dùng và văn bản để có bức tranh rộng hơn.']
    ],
    'UNESCO · Memphis và vùng kim tự tháp từ Giza đến Dahshur',
    'https://whc.unesco.org/en/list/86/'
  ),
  'l10-07': lesson(
    'Từ một phát minh đến mạng lưới truyền bá tri thức',
    [
      'Giấy và kĩ thuật in nên được tìm hiểu như những khâu liên quan trong quá trình lưu truyền thông tin. Có vật liệu để viết chưa đồng nghĩa mọi người đều được học; còn cần người biết chữ, sách, cơ sở đào tạo và điều kiện tiếp cận. Tương tự, khả năng tạo nhiều bản in giúp mở rộng lưu hành văn bản nhưng nội dung được in vẫn chịu tác động của nhu cầu tôn giáo, văn hóa và quản lí.',
      'Tranh in Trung Hoa là ví dụ để theo dõi sự thay đổi công năng của một kĩ thuật. Hình ảnh có thể phục vụ thực hành tôn giáo, lễ tiết, thị hiếu nghệ thuật hoặc truyền đạt thông điệp xã hội. Vì vậy, khi gặp một tác phẩm, cần hỏi ai làm, ai dùng, được lưu hành ở đâu và vào thời gian nào. Không nên dùng bốn phát minh như danh sách thay cho việc giải thích ảnh hưởng cụ thể.'
    ],
    [
      ['Vì sao có kĩ thuật in chưa đủ bảo đảm tri thức đến được mọi người?', 'Còn có các điều kiện về học chữ, giá sách và mạng lưới phân phối. Nội dung in cũng được lựa chọn theo nhu cầu của những nhóm cụ thể. Tác động xã hội của kĩ thuật vì vậy cần được xem trong cả môi trường sử dụng.'],
      ['Một sản phẩm dùng kĩ thuật tiếp nhận từ bên ngoài có thể mang bản sắc riêng không?', 'Có thể vì chủ đề, vật liệu và cách thể hiện được điều chỉnh tại địa phương. Cần chỉ ra yếu tố được tiếp nhận và phần sáng tạo cụ thể. Nguồn gốc chung không làm mọi sản phẩm trở nên giống hệt nhau.']
    ],
    'The Metropolitan Museum of Art · Hình ảnh in ở Trung Hoa',
    'https://www.metmuseum.org/exhibitions/listings/2012/printed-image-in-china'
  ),
  'l10-08': lesson(
    'Nhìn văn minh Ấn Độ qua giao lưu và sự đa dạng',
    [
      'Nam Á là một không gian rộng với nhiều môi trường cư trú, ngôn ngữ và truyền thống. Khi học một thành tựu, cần gắn nó với cộng đồng, vùng và giai đoạn phù hợp thay vì coi toàn bộ lịch sử là một khối thống nhất. Một đô thị cổ, một văn bản tôn giáo và một tác phẩm thời trung đại có thể phản ánh những hoàn cảnh rất khác nhau. Trục thời gian sẽ giúp đặt chúng vào đúng quan hệ.',
      'Tôn giáo, nghệ thuật và học thuật được truyền đi cùng hoạt động của con người. Thương nhân, người hành hương, tăng lữ và thợ thủ công có thể góp phần kết nối các trung tâm. Di tích Taxila gợi một trường hợp giao thoa nhiều ảnh hưởng trong không gian tiểu lục địa. Khi nhận diện sự gặp gỡ văn hóa, cần xem cả yếu tố từ bên ngoài lẫn cách cư dân tại chỗ chọn lọc và biến đổi chúng.'
    ],
    [
      ['Vì sao sự xuất hiện của biểu tượng tôn giáo giống nhau chưa chứng minh hai xã hội hoàn toàn giống nhau?', 'Biểu tượng có thể được truyền qua giao lưu. Mỗi nơi vẫn có điều kiện kinh tế, tổ chức xã hội và thực hành địa phương riêng. Cần so sánh thêm cách sử dụng biểu tượng và những yếu tố đã được điều chỉnh.'],
      ['Khi trình bày một thành tựu Ấn Độ, ba thông tin nền nào cần xác định?', 'Nên xác định không gian, khoảng thời gian và nhóm người có liên quan. Tiếp đó cần cho biết thành tựu đáp ứng nhu cầu gì. Cách trình bày này tránh gộp những hiện tượng cách nhau nhiều thế kỉ.']
    ],
    'UNESCO · Taxila và các lớp giao lưu văn hóa',
    'https://whc.unesco.org/en/list/139/'
  ),
  'l10-09': lesson(
    'Thành tựu cổ điển và giới hạn của quyền công dân',
    [
      'Học về Hy Lạp và La Mã cần phân biệt không gian thành bang với một nhà nước mở rộng qua nhiều vùng. Các mô hình chính trị thay đổi theo thời gian, nên những khái niệm như dân chủ, cộng hòa và đế chế phải đặt trong bối cảnh cụ thể. Một tên gọi quen thuộc hiện nay không bảo đảm nội hàm của nó giống trong cổ đại. Hãy luôn hỏi ai có quyền tham gia và ai đứng ngoài hoạt động chính trị.',
      'Quần thể Acropolis cho thấy nghệ thuật có quan hệ với đời sống công cộng, tín ngưỡng và khả năng huy động nguồn lực của Athens. Khi quan sát một công trình, người học nên giải thích công năng cùng hình thức, thay vì chỉ nhớ tên người thiết kế. Di sản kiến trúc không tự phản ánh quyền lợi bình đẳng của toàn xã hội. Thành tựu nghệ thuật có thể cùng tồn tại với những giới hạn và bất bình đẳng của thời đại.'
    ],
    [
      ['Tại sao phải hỏi ai được tham gia khi đánh giá dân chủ Athens?', 'Quyền chính trị không được phân phối cho mọi cư dân. Xác định phạm vi công dân giúp hiểu cả đóng góp lẫn giới hạn của mô hình ấy. Điều này cũng tránh gán các tiêu chuẩn và quyền hiện đại cho xã hội cổ đại.'],
      ['Một công trình lớn có thể cung cấp thông tin gì ngoài trình độ kiến trúc?', 'Nó gợi thông tin về công năng, tín ngưỡng và cách huy động nguồn lực. Vị trí trong đô thị còn giúp hiểu quan hệ với đời sống cộng đồng. Muốn kết luận về xã hội cần đối chiếu thêm văn bản và những dấu tích khác.']
    ],
    'UNESCO · Quần thể Acropolis tại Athens',
    'https://whc.unesco.org/en/list/404'
  ),
  'l10-10': lesson(
    'Đọc một tác phẩm Phục hưng bằng bối cảnh và kĩ thuật',
    [
      'Khi xem một bức tranh Phục hưng, có thể bắt đầu từ cách tạo chiều sâu, bố trí nhân vật và xử lí ánh sáng. Những chi tiết ấy cho thấy nghệ sĩ tìm cách thể hiện không gian và cơ thể thuyết phục hơn trên bề mặt phẳng. Tuy nhiên, quan sát kĩ thuật chưa đủ giải thích vì sao tác phẩm được đặt làm. Cần tìm thêm người bảo trợ, nơi trưng bày ban đầu và câu chuyện mà người đương thời muốn truyền đạt.',
      'Việc quan tâm trở lại di sản cổ điển diễn ra trong một xã hội đang biến đổi về đô thị, thương mại và học thuật. Những hình ảnh tôn giáo vẫn hiện diện trong nghệ thuật, bên cạnh chủ đề thần thoại, chân dung và đời sống con người. Vì vậy không nên giản lược chủ nghĩa nhân văn thành sự phủ định mọi niềm tin. Điểm cần hiểu là sự mở rộng quan tâm đến phẩm giá, khả năng quan sát và sức sáng tạo của con người.'
    ],
    [
      ['Tại sao một tác phẩm có chủ đề tôn giáo vẫn có thể thể hiện tinh thần nhân văn?', 'Chủ đề và cách thể hiện là hai vấn đề liên quan nhưng khác nhau. Nghệ sĩ có thể nhấn mạnh cảm xúc, phẩm giá và vẻ đẹp của con người trong một câu chuyện tôn giáo. Cần xem chi tiết tác phẩm và bối cảnh trước khi kết luận.'],
      ['Khi so sánh hai bức tranh, vì sao cần chọn tiêu chí trước?', 'Tiêu chí giúp tập trung quan sát những chi tiết tương ứng. Nhờ vậy nhận xét không chỉ dựa trên cảm giác đẹp hay xấu. Sau khi mô tả bằng chứng, mới giải thích sự khác biệt bằng bối cảnh và kĩ thuật.']
    ],
    'National Gallery · Hành trình qua các kiệt tác Phục hưng',
    'https://www.nationalgallery.org.uk/paintings/tour-renaissance-masterpieces'
  ),
  'l10-11': lesson(
    'Vì sao máy móc làm thay đổi cả sản xuất lẫn đời sống?',
    [
      'Một phát minh chỉ tạo tác động rộng khi được chế tạo, đầu tư, vận hành và nối vào quá trình sản xuất. Với máy hơi nước, câu hỏi không chỉ là ai cải tiến mà còn là vì sao nhà máy cần nguồn động lực ấy và có đủ điều kiện sử dụng hay không. Vai trò của người thợ, nhà đầu tư, nguyên liệu và thị trường cần được đặt cạnh đóng góp của cá nhân phát minh.',
      'Có thể giải thích công nghiệp hóa bằng chuỗi quan hệ: cải tiến động lực và máy móc làm tăng khả năng sản xuất; sản xuất tập trung cần lao động, giao thông và thị trường; sự tập trung ấy lại làm thay đổi đô thị và quan hệ xã hội. Chuỗi này không có nghĩa mọi nơi biến đổi giống nhau. Tốc độ và phạm vi chuyển đổi phụ thuộc nguồn lực cùng lựa chọn của từng xã hội.'
    ],
    [
      ['Vì sao không nên nói một mình James Watt tạo nên toàn bộ cách mạng công nghiệp?', 'Ông có đóng góp quan trọng trong cải tiến động cơ. Tác động rộng còn cần vốn, người chế tạo, nhu cầu sản xuất và thị trường. Cách mạng công nghiệp là một quá trình kinh tế, kĩ thuật và xã hội có nhiều chủ thể tham gia.'],
      ['Sản lượng tăng có đủ để kết luận mọi người lao động đều sống tốt hơn không?', 'Sản lượng là chỉ báo về khả năng sản xuất. Cần xét thêm thu nhập, thời gian, an toàn và điều kiện sinh hoạt của từng nhóm lao động. Những tác động tích cực và tiêu cực có thể diễn ra đồng thời.']
    ],
    'Science Museum Group · James Watt và cải tiến động cơ hơi nước',
    'https://collection.sciencemuseumgroup.org.uk/people/cp37593/james-watt'
  ),
  'l10-12': lesson(
    'Phân biệt tự động hóa, kết nối và quyết định của con người',
    [
      'Một dây chuyền tự động có thể thực hiện lặp lại các bước đã được thiết lập; một hệ thống kết nối còn có thể trao đổi dữ liệu giữa nhiều bộ phận. Sự khác nhau ấy giúp người học hiểu vì sao công nghệ số được xem theo nhiều giai đoạn phát triển. Không nên chỉ thấy một thiết bị mới rồi kết luận toàn bộ nền sản xuất đã chuyển đổi, vì cách tổ chức và phạm vi sử dụng cũng rất quan trọng.',
      'ENIAC là một dấu mốc để tìm hiểu mối liên hệ giữa nhu cầu tính toán, thiết kế phần cứng và công việc lập trình. Nhìn vào quá trình chuẩn bị một bài toán cho máy sẽ thấy thành tựu công nghệ có phần lao động của nhiều nhóm người. Từ đó cần phân biệt khả năng xử lí của công cụ với mục tiêu, dữ liệu và tiêu chí đánh giá do con người lựa chọn.'
    ],
    [
      ['Tại sao học lịch sử máy tính cần tìm hiểu cả người lập trình?', 'Máy cần được chuẩn bị và tổ chức để giải một nhiệm vụ cụ thể. Người lập trình góp phần chuyển yêu cầu thành cách xử lí. Chỉ nhìn cấu tạo thiết bị sẽ bỏ qua một phần quan trọng của quá trình sáng tạo và vận hành.'],
      ['Dùng công cụ số để học nhanh hơn cần đi kèm thói quen nào?', 'Cần kiểm tra nguồn và đối chiếu thông tin trước khi sử dụng. Người học phải phân biệt gợi ý của công cụ với kết luận đã được chứng minh. Đồng thời nên xem việc sử dụng dữ liệu có phù hợp mục đích học tập hay không.']
    ],
    'Computer History Museum · Hồ sơ lịch sử ENIAC',
    'https://www.computerhistory.org/revolution/birth-of-the-computer/4/78?form=MG0AV3'
  ),
  'l10-13': lesson(
    'Giải thích giao lưu Đông Nam Á từ nền tảng bản địa',
    [
      'Khi đọc bản đồ Đông Nam Á, nên xác định các thung lũng sông, vùng ven biển, eo biển và tuyến nối lục địa với hải đảo. Những không gian ấy tạo cơ hội sản xuất và đi lại khác nhau. Tuy vậy, vị trí thuận lợi chưa đủ tự hình thành một trung tâm trao đổi; còn cần cư dân, phương tiện, sản phẩm và quan hệ giữa các cộng đồng. Cách giải thích phải có cả môi trường lẫn hoạt động con người.',
      'Nền tảng bản địa thể hiện ở kinh nghiệm canh tác, cư trú, thủ công và tín ngưỡng được tích lũy lâu dài. Khi văn tự, tôn giáo hoặc ý tưởng tổ chức từ bên ngoài được tiếp nhận, chúng đi vào một xã hội vốn đã có đời sống riêng. Borobudur có thể được dùng làm trường hợp thảo luận mối quan hệ giữa biểu tượng Phật giáo và khả năng sáng tạo tại Java, thay vì coi công trình là bản sao giản đơn.'
    ],
    [
      ['Vì sao không thể chỉ dùng vị trí giao thông để giải thích sự phát triển của một cảng?', 'Cảng còn cần nguồn hàng, người lao động và mạng lưới trao đổi. Hoạt động ở nội địa cũng ảnh hưởng khả năng cung ứng và tiêu thụ. Vị trí tạo điều kiện, còn cách tổ chức của con người quyết định việc sử dụng điều kiện ấy.'],
      ['Nhận diện ảnh hưởng văn hóa bên ngoài cần đi kèm việc tìm hiểu điều gì?', 'Cần tìm nền tảng và nhu cầu của cộng đồng tiếp nhận. Sau đó xem yếu tố mới được chọn lọc, kết hợp hoặc thay đổi như thế nào. Như vậy mới giải thích được cả điểm tương đồng lẫn nét riêng của Đông Nam Á.']
    ],
    'UNESCO · Quần thể đền Borobudur',
    'https://whc.unesco.org/en/list/592'
  ),
  'l10-14': lesson(
    'So sánh di sản khu vực mà không xóa nhòa khác biệt',
    [
      'Một bảng thành tựu Đông Nam Á nên nêu rõ tên công trình, địa điểm, khoảng thời gian và truyền thống liên quan. Cách ghi ấy giúp tránh nhầm Angkor với Borobudur hoặc gộp những giai đoạn cách xa nhau. Ngoài kiến trúc, cần chú ý văn tự, văn học, nghệ thuật trình diễn và tri thức sinh hoạt. Các loại thành tựu cho thấy đời sống xã hội rộng hơn phạm vi cung đình hay đền tháp.',
      'Không gian Angkor gợi cách tìm hiểu mối liên hệ giữa đền, đường đi, hệ thống nước và nơi cư trú. Công trình tôn giáo vừa thể hiện niềm tin vừa liên quan đến tổ chức lao động, quyền lực và cảnh quan. Khi so sánh hai trung tâm, nên dùng cùng câu hỏi về công năng và điều kiện hình thành. Chỉ giống nhau ở quy mô lớn chưa đủ để kết luận chúng có cùng cấu trúc xã hội.'
    ],
    [
      ['Tại sao cần học cả hệ thống nước khi tìm hiểu Angkor?', 'Hệ thống ấy giúp đặt đền và đô thị vào cảnh quan sinh hoạt. Nó gợi câu hỏi về kinh tế, tổ chức lao động và cách cư dân quản lí môi trường. Nhờ vậy công trình không bị tách khỏi xã hội đã xây dựng và sử dụng nó.'],
      ['Phân kì chung có làm các quốc gia Đông Nam Á phát triển hoàn toàn cùng nhịp không?', 'Phân kì chỉ khái quát một số xu hướng để tiện theo dõi. Mỗi khu vực có bối cảnh và nhịp biến đổi riêng. Cần kiểm tra niên đại cụ thể trước khi gán một đặc điểm cho toàn khu vực.']
    ],
    'UNESCO · Quần thể khảo cổ Angkor',
    'https://whc.unesco.org/en/list/668'
  ),
  'l10-15': lesson(
    'Đọc trống đồng và truyền thuyết bằng hai cách phù hợp',
    [
      'Khi quan sát trống đồng Đông Sơn, nên tách mô tả khỏi diễn giải. Có thể ghi rõ hình người, thuyền, động vật và hoa văn hình học trước khi hỏi chúng phản ánh hoạt động nào. Hình trang trí là nguồn quan trọng nhưng đã qua lựa chọn và cách thể hiện của người chế tác. Vì vậy không nên coi một cảnh trên mặt trống như bức ảnh ghi nguyên vẹn mọi sinh hoạt của cư dân Việt cổ.',
      'Kĩ thuật chế tác và sự phân bố hiện vật gợi những câu hỏi về chuyên môn hóa, trao đổi và vị trí của đồ đồng trong cộng đồng. Để giải thích, cần kết hợp công cụ sản xuất, khuôn đúc, mộ táng và nơi cư trú. Dấu tích Cổ Loa giúp tìm hiểu tổ chức không gian và hoạt động phòng vệ; còn truyền thuyết về An Dương Vương cho thấy một lớp kí ức văn hóa được lưu truyền.'
    ],
    [
      ['Truyền thuyết có thể dùng để chứng minh trực tiếp mọi chi tiết về thành Cổ Loa không?', 'Truyền thuyết lưu giữ kí ức, giá trị và cách kể của cộng đồng. Khảo cổ cung cấp dấu tích vật chất với phương pháp kiểm chứng riêng. Cần đối chiếu hai nguồn và không biến yếu tố thần kì thành sự kiện đã được xác nhận.'],
      ['Một hoa văn trên trống đồng nên được trình bày theo trình tự nào?', 'Trước hết mô tả hình dạng và vị trí quan sát được. Tiếp theo đưa ra cách giải thích, kèm hiện vật hoặc nghiên cứu để đối chiếu. Cuối cùng nêu phần còn chưa chắc chắn nếu bằng chứng chưa đủ.']
    ],
    'Bảo tàng Lịch sử quốc gia · Nghệ thuật Đông Sơn',
    'https://baotanglichsu.vn/VI/Articles/3101/68748/nghe-thuat-djong-son.html'
  ),
  'l10-16': lesson(
    'Từ đền tháp Chăm đến một truyền thống văn hóa đang sống',
    [
      'Đền tháp Mỹ Sơn nên được đặt trong quan hệ với địa hình, tín ngưỡng và những giai đoạn xây dựng khác nhau. Khi nhìn ảnh tháp, học sinh có thể xác định vật liệu gạch, bộ phận trang trí bằng đá và các biểu tượng điêu khắc. Từ mô tả ấy mới đặt câu hỏi về kĩ thuật, chức năng và người sử dụng. Không nên chỉ từ màu gạch hoặc kiểu dáng mà tự suy ra niên đại chính xác.',
      'Ảnh hưởng Ấn Độ thể hiện ở nhiều yếu tố tôn giáo và nghệ thuật, nhưng cư dân Chăm đã lựa chọn và sáng tạo trong điều kiện riêng. Một công trình cần được giải thích bằng cả ý tưởng tiếp nhận lẫn tay nghề, vật liệu và tổ chức tại chỗ. Nhìn giao lưu như quá trình chủ động sẽ tránh cách trình bày Chăm-pa chỉ là nơi thụ hưởng văn hóa của một trung tâm khác.'
    ],
    [
      ['Vì sao tiếp nhận hình tượng tôn giáo không đồng nghĩa thiếu sáng tạo?', 'Hình tượng được thể hiện bằng vật liệu, kĩ thuật và cách bố trí cụ thể tại nơi tiếp nhận. Người chế tác có thể điều chỉnh theo nhu cầu và thẩm mĩ địa phương. Cần phân tích những lựa chọn ấy thay vì chỉ xác định nguồn ảnh hưởng.'],
      ['Một bài giới thiệu tháp Chăm nên phân biệt những lớp thời gian nào?', 'Nên phân biệt thời gian xây dựng, những lần tu bổ và tình trạng quan sát hiện nay. Đời sống cộng đồng hiện tại cũng không hoàn toàn giống thời dựng tháp. Ghi rõ các lớp thời gian giúp người đọc hiểu sự tiếp nối và biến đổi.']
    ],
    'UNESCO · Khu đền tháp Mỹ Sơn',
    'https://whc.unesco.org/en/list/949/'
  ),
  'l10-17': lesson(
    'Từ dấu tích Óc Eo đến nhận định về mạng lưới giao thương',
    [
      'Khi gặp một món trang sức hoặc đồng tiền có liên hệ với vùng xa, trước hết cần xác định nơi phát hiện, chất liệu và lớp văn hóa. Hiện vật cho thấy khả năng có mối liên hệ nhưng chưa tự giải thích toàn bộ hành trình của nó. Hàng hóa có thể qua nhiều khâu trung gian, được trao đổi lại hoặc được chế tác theo mẫu tiếp nhận. Muốn nhận định về giao thương phải dùng một tập hợp bằng chứng.',
      'Với Óc Eo, cần đặt đồ vật trong quan hệ với nơi cư trú, nền kiến trúc, dấu tích sản xuất và đường thủy. Các nhóm bằng chứng hỗ trợ tìm hiểu sự gắn bó giữa nông nghiệp, thủ công và trao đổi. Một trung tâm giao thương không nhất thiết chỉ sống bằng buôn bán. Vùng sản xuất và cộng đồng nội địa cũng góp phần tạo hàng hóa, cung cấp lương thực và duy trì các tuyến kết nối.'
    ],
    [
      ['Phát hiện một đồng tiền từ vùng xa có chắc chứng minh người ở vùng ấy từng đến trực tiếp không?', 'Chưa chắc vì đồng tiền có thể được trao đổi qua trung gian. Cần xem niên đại, bối cảnh và các nhóm hiện vật đi kèm. Tập hợp chứng cứ rộng hơn mới giúp đánh giá con đường lưu chuyển.'],
      ['Tại sao không nên dùng Phù Nam và Óc Eo như hai tên hoàn toàn đồng nghĩa?', 'Hai khái niệm được hình thành từ những loại nguồn khác nhau. Một tên gắn với thư tịch và lịch sử chính trị, còn một tên gắn với phân loại khảo cổ. Chúng có liên hệ nhưng phạm vi cần được giải thích, không tự mặc định trùng nhau.']
    ],
    'UNESCO · Hồ sơ Danh sách dự kiến Di tích khảo cổ Óc Eo – Ba Thê',
    'https://whc.unesco.org/en/tentativelists/6572/'
  ),
  'l10-18': lesson(
    'Thăng Long và cách nhận diện sự tiếp nối của Đại Việt',
    [
      'Một địa điểm kinh đô có thể lưu nhiều lớp kiến trúc thuộc các thời kì khác nhau. Khi tìm hiểu Thăng Long, việc ghi nhận lớp đất, nền móng, đồ gốm và công trình còn lại giúp nhận diện quá trình xây dựng, sử dụng và thay đổi. Không nên coi tất cả dấu tích trong cùng một khu vực đều được tạo ra cùng lúc. Tính liên tục của một trung tâm không có nghĩa hình thức của nó đứng yên.',
      'Thành tựu Đại Việt cần được nối với nền tảng độc lập, sản xuất, giáo dục và giao lưu. Một văn bản chữ Nôm, một đồ gốm hay một công trình tôn giáo có thể cho thấy sự kết hợp giữa yếu tố kế thừa và lựa chọn mới. Muốn chứng minh tính sáng tạo, cần chỉ ra đặc điểm cụ thể và hoàn cảnh sử dụng, thay vì chỉ khẳng định chung rằng văn hóa có bản sắc riêng.'
    ],
    [
      ['Nhiều lớp kiến trúc tại một địa điểm kinh đô giúp giải thích điều gì?', 'Chúng giúp theo dõi các giai đoạn xây dựng và sử dụng. Quan hệ giữa các lớp cho thấy cả sự tiếp nối lẫn thay đổi. Cần đối chiếu niên đại và công năng trước khi gắn dấu tích với một triều đại.'],
      ['Vì sao một bia ghi danh không đại diện đầy đủ cơ hội học tập của mọi người?', 'Bia tập trung vào những người được lựa chọn để ghi danh. Nó không tự cho biết hoàn cảnh của toàn bộ dân cư. Cần sử dụng thêm nguồn về trường học, gia đình và đời sống xã hội để mở rộng cách nhìn.']
    ],
    'UNESCO · Khu trung tâm Hoàng thành Thăng Long – Hà Nội',
    'https://whc.unesco.org/en/list/1328/'
  ),
  'l10-19': lesson(
    'Tìm hiểu cộng đồng bằng tư liệu và tiếng nói của chủ thể',
    [
      'Một hiện vật trong bảo tàng thường cần chú thích về tên gọi, công dụng, địa điểm, thời gian và người sử dụng. Những thông tin ấy giúp thấy đồ vật thuộc một hoàn cảnh cụ thể, không đại diện cho mọi người trong cộng đồng ở mọi thời điểm. Khi quan sát trang phục hoặc nhà ở, nên đặt câu hỏi về lao động, môi trường và trao đổi, thay vì suy tính cách của con người từ hình thức bên ngoài.',
      'Danh mục các dân tộc, nhóm ngôn ngữ và không gian cư trú là những công cụ tìm hiểu khác nhau. Sự gần gũi về ngôn ngữ không tự chứng minh các cộng đồng có đời sống giống hệt; cùng một cộng đồng cũng có khác biệt theo vùng, thế hệ và điều kiện sinh hoạt. Cần tránh dùng một ảnh lễ hội để mô tả toàn bộ cuộc sống thường ngày hoặc coi biến đổi văn hóa là mất đi bản sắc.'
    ],
    [
      ['Vì sao một bộ trang phục trưng bày cần có địa điểm và niên đại?', 'Trang phục có thể thay đổi theo vùng, thời gian và mục đích sử dụng. Chú thích giúp người xem hiểu đúng trường hợp đang quan sát. Thiếu thông tin ấy dễ dẫn đến việc coi một mẫu là đại diện bất biến cho cả cộng đồng.'],
      ['Sử dụng tiếng nói của người trong cộng đồng bổ sung điều gì cho nguồn bảo tàng?', 'Họ có thể giải thích cách sử dụng, ý nghĩa và biến đổi trong đời sống. Lời kể cần được ghi rõ hoàn cảnh như mọi nguồn khác. Kết hợp các góc nhìn giúp sản phẩm phong phú mà vẫn giữ khả năng kiểm chứng.']
    ],
    'Bảo tàng Dân tộc học Việt Nam · Tài liệu giới thiệu các không gian trưng bày',
    'https://www.vme.org.vn/modules/frontend/themes/vme.org.vn/assets/files/To-roi-VN.pdf'
  ),
  'l10-20': lesson(
    'Đoàn kết từ sự tham gia, bình đẳng và hợp tác cụ thể',
    [
      'Để hiểu sức mạnh đoàn kết trong lịch sử, cần tìm các hình thức phối hợp cụ thể: đóng góp nguồn lực, trao đổi kinh nghiệm, phân công nhiệm vụ và cùng giải quyết khó khăn. Một lời kêu gọi chỉ tạo hiệu quả khi được chuyển thành hoạt động có người tham gia và điều kiện thực hiện. Phân tích theo chủ thể và công việc sẽ làm rõ đóng góp đa dạng của nhiều cộng đồng, thay vì chỉ kể một khẩu hiệu chung.',
      'Sự thống nhất của quốc gia không đòi hỏi mọi cộng đồng phải có cùng trang phục, tiếng nói hoặc cách thực hành văn hóa. Tôn trọng khác biệt có thể tạo thêm điều kiện để mọi người tham gia vào mục tiêu chung. Tuyên bố của UNESCO về đa dạng văn hóa gợi cách nhìn sự đa dạng gắn với trao đổi và sáng tạo. Khi vận dụng vào lịch sử Việt Nam, vẫn cần dẫn chứng cụ thể của từng thời kì.'
    ],
    [
      ['Đoàn kết có đồng nghĩa mọi thành viên luôn phải có cùng ý kiến không?', 'Không, khác biệt ý kiến vẫn có thể tồn tại trong hợp tác. Điều cần thiết là tôn trọng, có mục tiêu chung và cách giải quyết bất đồng. Sự tham gia thực chất quan trọng hơn việc chỉ thể hiện đồng ý bên ngoài.'],
      ['Khi phân tích một hoạt động đoàn kết trong lịch sử, cần tìm những bằng chứng nào?', 'Nên tìm người tham gia, nguồn lực được đóng góp và công việc phối hợp. Sau đó đối chiếu kết quả với điều kiện thực hiện. Những bằng chứng ấy giúp giải thích cơ chế tạo nên sức mạnh chung.']
    ],
    'UNESCO · Tuyên bố toàn cầu về đa dạng văn hóa năm 2001',
    'https://www.unesco.org/en/legal-affairs/unesco-universal-declaration-cultural-diversity'
  ),
  'l10-21': lesson(
    'Lập hồ sơ một thực hành văn hóa mà không tách khỏi đời sống',
    [
      'Một nghề thủ công gồm nhiều yếu tố hơn sản phẩm hoàn chỉnh. Cần quan sát nguyên liệu, công cụ, kĩ năng, cách truyền dạy và hoàn cảnh người thợ làm nghề. Đồ vật có thể được lưu trong bảo tàng, nhưng việc duy trì kĩ năng còn cần người học và môi trường thực hành. Bởi vậy, khi khảo sát đời sống văn hóa, học sinh nên tìm cả vật thể lẫn những tri thức và quan hệ gắn với nó.',
      'Văn hóa được truyền lại nhưng cũng được cộng đồng điều chỉnh trong hoàn cảnh mới. Thay đổi vật liệu, thời gian tổ chức hoặc cách giới thiệu chưa đủ để kết luận một thực hành đã mất giá trị. Cần hỏi người thực hành coi điều gì là quan trọng và thay đổi ấy phục vụ nhu cầu nào. Khung tiếp cận di sản phi vật thể của UNESCO nhấn mạnh vai trò cộng đồng, sự trao truyền và khả năng tái tạo.'
    ],
    [
      ['Giữ lại một dụng cụ cũ đã đủ bảo vệ một nghề truyền thống chưa?', 'Dụng cụ lưu giữ thông tin về vật liệu và kĩ thuật. Nghề còn cần người biết làm, người học và điều kiện thực hành. Bảo vệ đồ vật nên được gắn với việc duy trì tri thức và vai trò của cộng đồng.'],
      ['Vì sao phải ghi rõ một cảnh trong hồ sơ là trình diễn theo đề nghị?', 'Một cảnh trình diễn có thể khác sinh hoạt thường ngày về thời gian và cách sắp xếp. Chú thích giúp người xem hiểu hoàn cảnh tạo lập tư liệu. Nhờ vậy sản phẩm vừa có giá trị minh họa vừa không gây nhầm lẫn về điều đã quan sát.']
    ],
    'UNESCO · Công ước bảo vệ di sản văn hóa phi vật thể, Điều 2',
    'https://ich.unesco.org/doc/src/2003_Convention_Basic_Texts-_2020_version-EN.pdf'
  )
};
