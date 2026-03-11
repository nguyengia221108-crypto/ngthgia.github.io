import Layout from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { MapPin, Utensils, BookOpen, Phone, Calendar, Users } from "lucide-react";

const quickLinks = [
  { icon: MapPin, label: "Điểm đến", desc: "Khám phá các địa danh nổi bật", to: "/diem-den", color: "bg-primary" },
  { icon: Utensils, label: "Ẩm thực", desc: "Thưởng thức đặc sản miền Tây", to: "/am-thuc", color: "bg-secondary" },
  { icon: BookOpen, label: "Cẩm nang", desc: "Hướng dẫn du lịch chi tiết", to: "/cam-nang", color: "bg-golden" },
  { icon: Phone, label: "Liên hệ", desc: "Tư vấn và hỗ trợ", to: "/lien-he", color: "bg-nature-green" },
];

const Plan = () => (
  <Layout>
    <section className="section-padding bg-accent">
      <div className="container-custom text-center">
        <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">Lập kế hoạch</p>
        <h1 className="font-heading text-4xl sm:text-5xl font-bold mb-4">Lên kế hoạch chuyến đi</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Chuẩn bị mọi thứ cho chuyến du lịch Đồng Tháp hoàn hảo của bạn.
        </p>
      </div>
    </section>

    <section className="section-padding">
      <div className="container-custom">
        {/* Quick Links */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {quickLinks.map((ql) => (
            <Link
              key={ql.label}
              to={ql.to}
              className="group p-6 rounded-xl bg-card border border-border hover-lift text-center"
            >
              <div className={`w-14 h-14 rounded-full ${ql.color} text-primary-foreground flex items-center justify-center mx-auto mb-4`}>
                <ql.icon size={24} />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-1">{ql.label}</h3>
              <p className="text-sm text-muted-foreground">{ql.desc}</p>
            </Link>
          ))}
        </div>

        {/* Planning Steps */}
        <div className="max-w-3xl mx-auto">
          <h2 className="font-heading text-2xl font-bold text-center mb-8">Các bước lập kế hoạch</h2>
          <div className="space-y-6">
            {[
              { step: 1, icon: Calendar, title: "Chọn thời gian", desc: "Xem cẩm nang để chọn thời điểm phù hợp nhất.", link: "/cam-nang" },
              { step: 2, icon: MapPin, title: "Chọn điểm đến", desc: "Khám phá các địa danh và lên lịch trình tham quan.", link: "/diem-den" },
              { step: 3, icon: Utensils, title: "Khám phá ẩm thực", desc: "Tìm hiểu những món đặc sản không thể bỏ lỡ.", link: "/am-thuc" },
              { step: 4, icon: Users, title: "Liên hệ tư vấn", desc: "Cần hỗ trợ? Liên hệ với chúng tôi.", link: "/lien-he" },
            ].map((s) => (
              <Link key={s.step} to={s.link} className="flex gap-4 p-6 rounded-xl bg-card border border-border hover:bg-muted transition-colors group">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg flex-shrink-0">
                  {s.step}
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-lg group-hover:text-primary transition-colors">{s.title}</h3>
                  <p className="text-sm text-muted-foreground">{s.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  </Layout>
);

export default Plan;
