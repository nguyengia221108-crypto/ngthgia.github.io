import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import LazyImage from "@/components/LazyImage";
import { ScrollReveal } from "@/hooks/useScrollReveal";
import heroImg from "@/assets/hero-lotus.jpg";
import lotusCloseup from "@/assets/lotus-closeup.jpg";
import { destinations } from "@/data/destinations";
import { MapPin, Utensils, Camera, BookOpen, ArrowRight } from "lucide-react";

const features = [
  { icon: MapPin, label: "Điểm đến", desc: "Khám phá thiên nhiên tuyệt đẹp", to: "/diem-den" },
  { icon: Utensils, label: "Ẩm thực", desc: "Thưởng thức đặc sản miền Tây", to: "/am-thuc" },
  { icon: Camera, label: "Thư viện ảnh", desc: "Bộ sưu tập hình ảnh đẹp", to: "/thu-vien-anh" },
  { icon: BookOpen, label: "Cẩm nang", desc: "Hướng dẫn du lịch chi tiết", to: "/cam-nang" },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero - no lazy load for above-fold */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <img src={heroImg} alt="Cánh đồng sen Đồng Tháp" className="absolute inset-0 w-full h-full object-cover" loading="eager" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/30 to-transparent" />
        <div className="relative z-10 text-center px-4 max-w-4xl animate-fade-in">
          <p className="text-primary-foreground/80 font-body text-lg mb-4 tracking-widest uppercase">Chào mừng đến với</p>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
            Khám phá Đồng Tháp
            <span className="block text-primary mt-2">Đất Sen Hồng</span>
          </h1>
          <p className="text-primary-foreground/80 text-lg sm:text-xl mb-8 max-w-2xl mx-auto">
            Hành trình khám phá vùng đất thiên nhiên tươi đẹp, con người hiền hòa và văn hóa đặc sắc của miền Tây sông nước.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/diem-den" className="px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity text-lg">
              Khám phá điểm đến
            </Link>
            <Link to="/lap-ke-hoach" className="px-8 py-4 bg-primary-foreground/20 backdrop-blur-sm text-primary-foreground font-semibold rounded-lg border border-primary-foreground/30 hover:bg-primary-foreground/30 transition-colors text-lg">
              Lên kế hoạch chuyến đi
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding bg-card">
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <ScrollReveal key={f.label} delay={i * 100}>
                <Link
                  to={f.to}
                  className="group p-6 rounded-xl bg-background border border-border hover-lift text-center block"
                >
                  <div className="w-14 h-14 rounded-full bg-accent flex items-center justify-center mx-auto mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <f.icon size={24} />
                  </div>
                  <h3 className="font-heading font-semibold text-lg mb-1">{f.label}</h3>
                  <p className="text-sm text-muted-foreground">{f.desc}</p>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="section-padding">
        <div className="container-custom">
          <ScrollReveal>
            <div className="text-center mb-12">
              <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">Điểm đến nổi bật</p>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-4">Những địa danh không thể bỏ lỡ</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Đồng Tháp sở hữu nhiều điểm đến tuyệt vời, từ vườn quốc gia đến làng hoa, mỗi nơi đều mang một vẻ đẹp riêng.
              </p>
            </div>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {destinations.map((d, i) => (
              <ScrollReveal key={d.id} delay={i * 100}>
                <Link
                  to={`/diem-den/${d.slug}`}
                  className="group rounded-xl overflow-hidden bg-card border border-border hover-lift block"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <LazyImage src={d.image} alt={d.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-heading font-semibold text-lg mb-2 group-hover:text-primary transition-colors">{d.name}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{d.shortDesc}</p>
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
                      Khám phá <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal>
            <div className="text-center mt-10">
              <Link to="/diem-den" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity">
                Xem tất cả điểm đến <ArrowRight size={18} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* About Teaser */}
      <section className="section-padding bg-accent">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <div>
                <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">Về Đồng Tháp</p>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-6">Vùng đất của Sen Hồng và sông nước</h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Đồng Tháp nằm ở vùng Đồng bằng sông Cửu Long, nổi tiếng với những cánh đồng sen bạt ngàn, 
                  hệ sinh thái đất ngập nước phong phú và nền văn hóa miền Tây đậm đà bản sắc. 
                  Nơi đây không chỉ là điểm đến du lịch mà còn là nơi lưu giữ những giá trị văn hóa truyền thống quý báu.
                </p>
                <div className="flex gap-4">
                  <Link to="/gioi-thieu" className="px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity">
                    Tìm hiểu thêm
                  </Link>
                  <Link to="/blog" className="px-6 py-3 border border-border text-foreground font-semibold rounded-lg hover:bg-muted transition-colors">
                    Đọc Blog
                  </Link>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={150}>
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <LazyImage src={lotusCloseup} alt="Hoa sen Đồng Tháp" className="w-full h-80 lg:h-96 object-cover" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <ScrollReveal>
        <section className="section-padding bg-primary text-primary-foreground text-center">
          <div className="container-custom">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-4">Sẵn sàng khám phá Đồng Tháp?</h2>
            <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
              Lên kế hoạch cho chuyến đi của bạn ngay hôm nay và trải nghiệm vẻ đẹp Đất Sen Hồng.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/lap-ke-hoach" className="px-8 py-4 bg-primary-foreground text-primary font-semibold rounded-lg hover:opacity-90 transition-opacity">
                Lập kế hoạch ngay
              </Link>
              <Link to="/lien-he" className="px-8 py-4 border-2 border-primary-foreground text-primary-foreground font-semibold rounded-lg hover:bg-primary-foreground/10 transition-colors">
                Liên hệ tư vấn
              </Link>
            </div>
          </div>
        </section>
      </ScrollReveal>
    </Layout>
  );
};

export default Index;
