import Layout from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import heroImg from "@/assets/dong-thap-countryside.jpg";
import lotusImg from "@/assets/lotus-closeup.jpg";
import floatingImg from "@/assets/floating-market.jpg";

const About = () => (
  <Layout>
    <section className="relative h-[50vh] min-h-[350px] flex items-center justify-center">
      <img src={heroImg} alt="Đồng Tháp" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-foreground/50" />
      <div className="relative z-10 text-center">
        <h1 className="font-heading text-4xl sm:text-5xl font-bold text-primary-foreground mb-4">Giới thiệu Đồng Tháp</h1>
        <p className="text-primary-foreground/80 text-lg">Đất Sen Hồng – Vùng đất của thiên nhiên và con người</p>
      </div>
    </section>

    <section className="section-padding">
      <div className="container-custom max-w-4xl">
        <div className="prose prose-lg max-w-none">
          <h2 className="font-heading text-3xl font-bold mb-6">Vùng đất Sen Hồng</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Đồng Tháp là tỉnh thuộc vùng Đồng bằng sông Cửu Long, phía Bắc giáp Campuchia, 
            phía Nam giáp Vĩnh Long và Cần Thơ, phía Đông giáp Long An và Tiền Giang, phía Tây giáp An Giang. 
            Tỉnh có diện tích tự nhiên khoảng 3.374 km² với dân số hơn 1,6 triệu người.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Đồng Tháp được mệnh danh là "Đất Sen Hồng" bởi những cánh đồng sen bạt ngàn trải dài khắp tỉnh. 
            Hoa sen không chỉ là biểu tượng của vẻ đẹp thanh khiết mà còn gắn liền với đời sống, 
            văn hóa và ẩm thực của người dân nơi đây.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mt-12">
          <div className="rounded-xl overflow-hidden">
            <img src={lotusImg} alt="Hoa sen" className="w-full h-64 object-cover" />
          </div>
          <div className="rounded-xl overflow-hidden">
            <img src={floatingImg} alt="Chợ nổi" className="w-full h-64 object-cover" />
          </div>
        </div>

        <div className="mt-12 grid sm:grid-cols-3 gap-6">
          {[
            { num: "3.374", label: "km² diện tích", sub: "Vùng đất rộng lớn" },
            { num: "1.6M", label: "dân số", sub: "Con người hiền hòa" },
            { num: "4+", label: "điểm đến nổi bật", sub: "Thiên nhiên tuyệt đẹp" },
          ].map((s) => (
            <div key={s.label} className="text-center p-6 rounded-xl bg-accent">
              <p className="text-3xl font-heading font-bold text-primary">{s.num}</p>
              <p className="font-semibold mt-1">{s.label}</p>
              <p className="text-sm text-muted-foreground">{s.sub}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-4 justify-center">
          <Link to="/diem-den" className="px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity">Khám phá điểm đến</Link>
          <Link to="/am-thuc" className="px-6 py-3 border border-border font-semibold rounded-lg hover:bg-muted transition-colors">Ẩm thực địa phương</Link>
          <Link to="/cam-nang" className="px-6 py-3 border border-border font-semibold rounded-lg hover:bg-muted transition-colors">Cẩm nang du lịch</Link>
        </div>
      </div>
    </section>
  </Layout>
);

export default About;
