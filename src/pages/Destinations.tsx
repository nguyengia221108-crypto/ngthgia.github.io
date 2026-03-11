import Layout from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { destinations } from "@/data/destinations";
import { ArrowRight } from "lucide-react";

const Destinations = () => (
  <Layout>
    <section className="section-padding bg-accent">
      <div className="container-custom text-center">
        <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">Điểm đến</p>
        <h1 className="font-heading text-4xl sm:text-5xl font-bold mb-4">Khám phá Đồng Tháp</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Những địa danh tuyệt đẹp đang chờ bạn khám phá tại vùng đất Sen Hồng.
        </p>
      </div>
    </section>

    <section className="section-padding">
      <div className="container-custom">
        <div className="grid sm:grid-cols-2 gap-8">
          {destinations.map((d) => (
            <Link
              key={d.id}
              to={`/diem-den/${d.slug}`}
              className="group rounded-2xl overflow-hidden bg-card border border-border hover-lift"
            >
              <div className="aspect-[16/9] overflow-hidden">
                <img src={d.image} alt={d.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <h2 className="font-heading text-2xl font-bold mb-2 group-hover:text-primary transition-colors">{d.name}</h2>
                <p className="text-muted-foreground mb-4">{d.shortDesc}</p>
                <span className="inline-flex items-center gap-2 text-primary font-semibold">
                  Khám phá chi tiết <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">Bạn muốn tìm hiểu thêm?</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/cam-nang" className="px-6 py-3 bg-secondary text-secondary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity">Cẩm nang du lịch</Link>
            <Link to="/lap-ke-hoach" className="px-6 py-3 border border-border font-semibold rounded-lg hover:bg-muted transition-colors">Lập kế hoạch</Link>
          </div>
        </div>
      </div>
    </section>
  </Layout>
);

export default Destinations;
