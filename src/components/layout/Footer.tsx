import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Facebook, Instagram, Youtube } from "lucide-react";
import { useState } from "react";

const Footer = () => {
  const [email, setEmail] = useState("");

  return (
    <footer className="bg-foreground text-background">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🪷</span>
              <span className="font-heading text-xl font-bold">Đồng Tháp</span>
            </div>
            <p className="text-background/70 text-sm leading-relaxed">
              Khám phá vẻ đẹp Đất Sen Hồng – nơi thiên nhiên hòa quyện cùng văn hóa Đồng bằng sông Cửu Long.
            </p>
            <div className="flex gap-3 mt-4">
              <a href="#" className="p-2 rounded-full bg-background/10 hover:bg-primary transition-colors"><Facebook size={18} /></a>
              <a href="#" className="p-2 rounded-full bg-background/10 hover:bg-primary transition-colors"><Instagram size={18} /></a>
              <a href="#" className="p-2 rounded-full bg-background/10 hover:bg-primary transition-colors"><Youtube size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Khám phá</h3>
            <div className="space-y-2">
              {[
                { to: "/", label: "Trang chủ" },
                { to: "/gioi-thieu", label: "Giới thiệu" },
                { to: "/diem-den", label: "Điểm đến" },
                { to: "/am-thuc", label: "Ẩm thực" },
                { to: "/thu-vien-anh", label: "Thư viện ảnh" },
              ].map((l) => (
                <Link key={l.to} to={l.to} className="block text-sm text-background/70 hover:text-primary transition-colors">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* More Links */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Hỗ trợ</h3>
            <div className="space-y-2">
              {[
                { to: "/cam-nang", label: "Cẩm nang du lịch" },
                { to: "/blog", label: "Blog" },
                { to: "/lap-ke-hoach", label: "Lập kế hoạch" },
                { to: "/lien-he", label: "Liên hệ" },
              ].map((l) => (
                <Link key={l.to} to={l.to} className="block text-sm text-background/70 hover:text-primary transition-colors">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Liên hệ</h3>
            <div className="space-y-3 text-sm text-background/70">
              <div className="flex items-center gap-2"><MapPin size={16} /> <span>Phụng Hiệp, TP. Cần Thơ</span></div>
              <div className="flex items-center gap-2"><Phone size={16} /> <span>0901059690</span></div>
              <div className="flex items-center gap-2"><Mail size={16} /> <span>nguyengia221108@gmail.com</span></div>
            </div>
            <div className="mt-4">
              <p className="text-sm font-medium mb-2">Đăng ký nhận tin</p>
              <div className="flex">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email của bạn"
                  className="flex-1 px-3 py-2 text-sm rounded-l-md bg-background/10 border border-background/20 text-background placeholder:text-background/40 focus:outline-none focus:border-primary"
                />
                <button className="px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-r-md hover:opacity-90 transition-opacity">
                  Gửi
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-background/10 mt-12 pt-6 text-center text-sm text-background/50">
          THPT CD Nhóm 6 - 2026 Du lịch Đồng Tháp – Đất Sen Hồng. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
