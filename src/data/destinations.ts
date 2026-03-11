import tramChimImg from "@/assets/tram-chim.jpg";
import saDecImg from "@/assets/sa-dec.jpg";
import gaoGiongImg from "@/assets/gao-giong.jpg";
import xeoQuytImg from "@/assets/xeo-quyt.jpg";

export interface Destination {
  id: string;
  slug: string;
  name: string;
  shortDesc: string;
  longDesc: string;
  image: string;
  activities: string[];
  tips: string[];
}

export const destinations: Destination[] = [
  {
    id: "tram-chim",
    slug: "tram-chim",
    name: "Vườn quốc gia Tràm Chim",
    shortDesc: "Khu Ramsar thế giới với hệ sinh thái đất ngập nước độc đáo, nơi sinh sống của sếu đầu đỏ quý hiếm.",
    longDesc: "Vườn quốc gia Tràm Chim nằm ở huyện Tam Nông, tỉnh Đồng Tháp, là khu Ramsar thứ 2000 của thế giới. Với diện tích hơn 7.500 ha, nơi đây là ngôi nhà của hơn 230 loài chim, đặc biệt là loài sếu đầu đỏ (Grus antigone) quý hiếm. Hệ sinh thái đất ngập nước Đồng Tháp Mười được bảo tồn nguyên vẹn với những cánh đồng tràm bạt ngàn, sen hồng rực rỡ và hàng trăm loài thực vật thủy sinh.",
    image: tramChimImg,
    activities: [
      "Ngắm sếu đầu đỏ (mùa khô từ tháng 12 đến tháng 5)",
      "Đi xuồng khám phá kênh rạch",
      "Ngắm hoàng hôn trên đồng tràm",
      "Quan sát chim và chụp ảnh thiên nhiên",
      "Tham quan tháp quan sát",
    ],
    tips: [
      "Nên đến vào sáng sớm để ngắm chim",
      "Mang theo ống nhòm và máy ảnh tele",
      "Mùa nước nổi (tháng 9-11) có phong cảnh đẹp nhất",
      "Thuê hướng dẫn viên địa phương để có trải nghiệm tốt hơn",
    ],
  },
  {
    id: "sa-dec",
    slug: "sa-dec-flower-village",
    name: "Làng hoa Sa Đéc",
    shortDesc: "Thủ phủ hoa kiểng miền Tây với hàng trăm loại hoa rực rỡ sắc màu quanh năm.",
    longDesc: "Làng hoa Sa Đéc là một trong những làng hoa lâu đời nhất Việt Nam, nằm bên bờ sông Tiền thơ mộng. Với hơn 2.000 hộ dân trồng hoa, nơi đây cung cấp hoa kiểng cho cả vùng Đồng bằng sông Cửu Long. Vào dịp Tết Nguyên Đán, làng hoa như bừng sáng với hàng triệu bông hoa đua nở, thu hút hàng ngàn du khách đến tham quan và chụp ảnh.",
    image: saDecImg,
    activities: [
      "Tham quan vườn hoa và chụp ảnh",
      "Tìm hiểu nghề trồng hoa truyền thống",
      "Mua hoa kiểng làm quà",
      "Thăm nhà cổ Huỳnh Thủy Lê",
      "Thưởng thức hủ tiếu Sa Đéc",
    ],
    tips: [
      "Thời điểm đẹp nhất: tháng 12 đến tháng 2 (cận Tết)",
      "Đi vào buổi sáng để tránh nắng",
      "Mặc trang phục nhẹ nhàng để chụp ảnh đẹp",
      "Kết hợp tham quan chợ Sa Đéc",
    ],
  },
  {
    id: "gao-giong",
    slug: "gao-giong",
    name: "Khu du lịch sinh thái Gáo Giồng",
    shortDesc: "Khu sinh thái nguyên sơ với rừng tràm xanh mát và đàn cò bay trắng xóa.",
    longDesc: "Khu du lịch sinh thái Gáo Giồng nằm ở huyện Cao Lãnh, là điểm đến lý tưởng cho du khách yêu thiên nhiên. Với hơn 1.600 ha rừng tràm nguyên sinh, nơi đây là nơi trú ngụ của hàng vạn con cò, vạc và nhiều loài chim quý. Du khách có thể ngồi xuồng len lỏi qua những tán tràm xanh mát, ngắm nhìn đàn cò bay về tổ vào buổi chiều – một trải nghiệm khó quên.",
    image: gaoGiongImg,
    activities: [
      "Đi xuồng xuyên rừng tràm",
      "Ngắm đàn cò bay về tổ lúc hoàng hôn",
      "Câu cá giải trí",
      "Thưởng thức ẩm thực đồng quê",
      "Tham quan tháp quan sát chim",
    ],
    tips: [
      "Nên đến vào buổi chiều để ngắm cò",
      "Mang theo thuốc chống muỗi",
      "Mặc áo dài tay và đội nón",
      "Có thể ở lại qua đêm trong nhà sàn",
    ],
  },
  {
    id: "xeo-quyt",
    slug: "xeo-quyt",
    name: "Khu di tích Xẻo Quýt",
    shortDesc: "Căn cứ cách mạng lịch sử giữa rừng tràm, nơi lưu giữ ký ức chiến tranh.",
    longDesc: "Khu di tích Xẻo Quýt là căn cứ cách mạng nằm sâu trong rừng tràm thuộc huyện Cao Lãnh. Trong kháng chiến, đây là nơi đóng quân của Tỉnh ủy Kiến Phong (nay là Đồng Tháp). Du khách đến đây sẽ được trải nghiệm cuộc sống giữa rừng tràm ngập nước, tham quan các công trình tái hiện lịch sử và thưởng thức không khí trong lành của thiên nhiên hoang dã.",
    image: xeoQuytImg,
    activities: [
      "Tham quan di tích lịch sử cách mạng",
      "Đi xuồng ba lá xuyên rừng tràm",
      "Nghe kể chuyện lịch sử từ hướng dẫn viên",
      "Thưởng thức đặc sản địa phương",
      "Chụp ảnh cầu khỉ và nhà sàn",
    ],
    tips: [
      "Dành ít nhất 2-3 giờ để tham quan",
      "Nên thuê hướng dẫn viên",
      "Mang giày dép chống trượt",
      "Tránh mùa mưa lớn (tháng 8-10)",
    ],
  },
];
