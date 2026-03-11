import Layout from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import huTieuImg from "@/assets/hu-tieu.jpg";
import nemImg from "@/assets/nem-lai-vung.jpg";
import caLocImg from "@/assets/ca-loc-nuong.jpg";
import lauCaLinhImg from "@/assets/lau-ca-linh.jpg";

const dishes = [
  { name: "Hủ tiếu Sa Đéc", image: huTieuImg, rating: 4.8, desc: "Món ăn đặc trưng của Sa Đéc với sợi hủ tiếu dai mềm, nước lèo trong veo, thịt heo, tôm và rau sống tươi ngon." },
  { name: "Nem Lai Vung", image: nemImg, rating: 4.7, desc: "Nem chua nổi tiếng của huyện Lai Vung, vị chua ngọt thanh, thường ăn kèm với tỏi và ớt hiểm." },
  { name: "Cá lóc nướng trui", image: caLocImg, rating: 4.9, desc: "Cá lóc tươi nướng nguyên con bằng rơm, thịt cá thơm ngọt, cuốn bánh tráng rau sống chấm nước mắm me." },
  { name: "Lẩu cá linh bông điên điển", image: lauCaLinhImg, rating: 4.8, desc: "Đặc sản mùa nước nổi, cá linh non nấu lẩu chua cùng bông điên điển vàng rực, hương vị đồng quê." },
];

const Cuisine = () => (
  <Layout>
    <section className="section-padding bg-accent">
      <div className="container-custom text-center">
        <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">Ẩm thực</p>
        <h1 className="font-heading text-4xl sm:text-5xl font-bold mb-4">Đặc sản Đồng Tháp</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Thưởng thức những món ăn đậm chất miền Tây, từ hủ tiếu Sa Đéc đến lẩu cá linh mùa nước nổi.
        </p>
      </div>
    </section>

    <section className="section-padding">
      <div className="container-custom">
        <div className="grid sm:grid-cols-2 gap-8">
          {dishes.map((d) => (
            <div key={d.name} className="group rounded-2xl overflow-hidden bg-card border border-border hover-lift">
              <div className="aspect-[16/10] overflow-hidden">
                <img src={d.image} alt={d.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="font-heading text-xl font-bold">{d.name}</h2>
                  <div className="flex items-center gap-1 text-golden">
                    <Star size={16} fill="currentColor" />
                    <span className="text-sm font-semibold">{d.rating}</span>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">{d.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">Muốn trải nghiệm ẩm thực tại chỗ?</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/diem-den" className="px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity">Xem điểm đến</Link>
            <Link to="/lap-ke-hoach" className="px-6 py-3 border border-border font-semibold rounded-lg hover:bg-muted transition-colors">Lập kế hoạch</Link>
          </div>
        </div>
      </div>
    </section>
  </Layout>
);

export default Cuisine;
