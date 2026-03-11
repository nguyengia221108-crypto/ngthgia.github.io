import { useParams, Link, Navigate } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { destinations } from "@/data/destinations";
import { ArrowLeft, MapPin, Lightbulb, Activity } from "lucide-react";

const DestinationDetail = () => {
  const { slug } = useParams();
  const dest = destinations.find((d) => d.slug === slug);

  if (!dest) return <Navigate to="/diem-den" replace />;

  const otherDests = destinations.filter((d) => d.id !== dest.id);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px]">
        <img src={dest.image} alt={dest.name} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="container-custom">
            <Link to="/diem-den" className="inline-flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground mb-4 transition-colors">
              <ArrowLeft size={16} /> Quay lại Điểm đến
            </Link>
            <h1 className="font-heading text-3xl sm:text-5xl font-bold text-primary-foreground">{dest.name}</h1>
            <div className="flex items-center gap-2 mt-2 text-primary-foreground/70">
              <MapPin size={16} /> <span>Đồng Tháp, Việt Nam</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Main */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="font-heading text-2xl font-bold mb-4">Giới thiệu</h2>
                <p className="text-muted-foreground leading-relaxed">{dest.longDesc}</p>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-bold mb-4 flex items-center gap-2">
                  <Activity size={20} className="text-primary" /> Hoạt động tham quan
                </h2>
                <ul className="space-y-3">
                  {dest.activities.map((a, i) => (
                    <li key={i} className="flex items-start gap-3 p-3 rounded-lg bg-accent">
                      <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold flex-shrink-0">{i + 1}</span>
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-bold mb-4 flex items-center gap-2">
                  <Lightbulb size={20} className="text-golden" /> Mẹo du lịch
                </h2>
                <ul className="space-y-2">
                  {dest.tips.map((t, i) => (
                    <li key={i} className="flex items-start gap-2 text-muted-foreground">
                      <span className="text-primary mt-1">•</span> {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="p-6 rounded-xl bg-accent border border-border">
                <h3 className="font-heading font-semibold text-lg mb-4">Liên kết hữu ích</h3>
                <div className="space-y-2">
                  <Link to="/cam-nang" className="block p-3 rounded-lg bg-card hover:bg-muted transition-colors text-sm font-medium">📖 Cẩm nang du lịch</Link>
                  <Link to="/am-thuc" className="block p-3 rounded-lg bg-card hover:bg-muted transition-colors text-sm font-medium">🍜 Ẩm thực địa phương</Link>
                  <Link to="/thu-vien-anh" className="block p-3 rounded-lg bg-card hover:bg-muted transition-colors text-sm font-medium">📸 Thư viện ảnh</Link>
                  <Link to="/lap-ke-hoach" className="block p-3 rounded-lg bg-card hover:bg-muted transition-colors text-sm font-medium">📋 Lập kế hoạch</Link>
                  <Link to="/lien-he" className="block p-3 rounded-lg bg-card hover:bg-muted transition-colors text-sm font-medium">📞 Liên hệ tư vấn</Link>
                </div>
              </div>

              <div className="p-6 rounded-xl bg-primary text-primary-foreground">
                <h3 className="font-heading font-semibold text-lg mb-2">Lên kế hoạch ngay!</h3>
                <p className="text-primary-foreground/80 text-sm mb-4">Bạn muốn đến {dest.name}? Hãy lập kế hoạch chuyến đi ngay.</p>
                <Link to="/lap-ke-hoach" className="block text-center px-4 py-2 bg-primary-foreground text-primary font-semibold rounded-lg hover:opacity-90 transition-opacity">
                  Lập kế hoạch
                </Link>
              </div>

              <div>
                <h3 className="font-heading font-semibold text-lg mb-4">Điểm đến khác</h3>
                <div className="space-y-3">
                  {otherDests.map((d) => (
                    <Link key={d.id} to={`/diem-den/${d.slug}`} className="flex gap-3 group">
                      <img src={d.image} alt={d.name} className="w-20 h-16 rounded-lg object-cover flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-sm group-hover:text-primary transition-colors">{d.name}</p>
                        <p className="text-xs text-muted-foreground line-clamp-2">{d.shortDesc}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default DestinationDetail;
