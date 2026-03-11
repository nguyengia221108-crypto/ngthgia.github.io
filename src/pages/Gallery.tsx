import { useState } from "react";
import Layout from "@/components/layout/Layout";
import LazyImage from "@/components/LazyImage";
import { ScrollReveal } from "@/hooks/useScrollReveal";
import { Link } from "react-router-dom";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import heroImg from "@/assets/hero-lotus.jpg";
import tramChimImg from "@/assets/tram-chim.jpg";
import saDecImg from "@/assets/sa-dec.jpg";
import gaoGiongImg from "@/assets/gao-giong.jpg";
import xeoQuytImg from "@/assets/xeo-quyt.jpg";
import lotusImg from "@/assets/lotus-closeup.jpg";
import countrysideImg from "@/assets/dong-thap-countryside.jpg";
import floatingImg from "@/assets/floating-market.jpg";
import huTieuImg from "@/assets/hu-tieu.jpg";
import nemImg from "@/assets/nem-lai-vung.jpg";
import caLocImg from "@/assets/ca-loc-nuong.jpg";
import lauImg from "@/assets/lau-ca-linh.jpg";

const images = [
  { src: heroImg, title: "Cánh đồng sen", link: "/diem-den/tram-chim" },
  { src: tramChimImg, title: "Tràm Chim", link: "/diem-den/tram-chim" },
  { src: saDecImg, title: "Làng hoa Sa Đéc", link: "/diem-den/sa-dec-flower-village" },
  { src: gaoGiongImg, title: "Gáo Giồng", link: "/diem-den/gao-giong" },
  { src: xeoQuytImg, title: "Xẻo Quýt", link: "/diem-den/xeo-quyt" },
  { src: lotusImg, title: "Hoa sen Đồng Tháp" },
  { src: countrysideImg, title: "Đồng quê Đồng Tháp" },
  { src: floatingImg, title: "Chợ nổi miền Tây" },
  { src: huTieuImg, title: "Hủ tiếu Sa Đéc", link: "/am-thuc" },
  { src: nemImg, title: "Nem Lai Vung", link: "/am-thuc" },
  { src: caLocImg, title: "Cá lóc nướng trui", link: "/am-thuc" },
  { src: lauImg, title: "Lẩu cá linh", link: "/am-thuc" },
];

const Gallery = () => {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const navigate = (dir: number) => {
    if (lightbox === null) return;
    setLightbox((lightbox + dir + images.length) % images.length);
  };

  return (
    <Layout>
      <section className="section-padding bg-accent">
        <div className="container-custom text-center">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">Thư viện ảnh</p>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold mb-4">Hình ảnh Đồng Tháp</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Khám phá vẻ đẹp Đất Sen Hồng qua những bức ảnh ấn tượng.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {images.map((img, i) => (
              <ScrollReveal key={i} delay={(i % 3) * 100}>
                <div
                  className="break-inside-avoid group relative rounded-xl overflow-hidden cursor-pointer"
                  onClick={() => setLightbox(i)}
                >
                  <LazyImage
                    src={img.src}
                    alt={img.title}
                    className="w-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors flex items-end">
                    <div className="p-4 w-full translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <p className="text-primary-foreground font-semibold">{img.title}</p>
                      {img.link && (
                        <Link
                          to={img.link}
                          onClick={(e) => e.stopPropagation()}
                          className="text-sm text-primary underline"
                        >
                          Xem chi tiết →
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox with transitions */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-foreground/90 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setLightbox(null)}
        >
          <button className="absolute top-4 right-4 text-primary-foreground p-2 hover:bg-primary-foreground/10 rounded-full transition-colors">
            <X size={28} />
          </button>
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-foreground p-2 hover:bg-primary-foreground/10 rounded-full transition-colors"
            onClick={(e) => { e.stopPropagation(); navigate(-1); }}
          >
            <ChevronLeft size={32} />
          </button>
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-primary-foreground p-2 hover:bg-primary-foreground/10 rounded-full transition-colors"
            onClick={(e) => { e.stopPropagation(); navigate(1); }}
          >
            <ChevronRight size={32} />
          </button>
          <img
            src={images[lightbox].src}
            alt={images[lightbox].title}
            className="max-w-full max-h-[85vh] object-contain rounded-lg animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="absolute bottom-6 text-primary-foreground font-heading text-xl">{images[lightbox].title}</p>
        </div>
      )}
    </Layout>
  );
};

export default Gallery;
