import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { toast } from "sonner";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Cảm ơn bạn! Chúng tôi sẽ phản hồi sớm nhất.");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <Layout>
      <section className="section-padding bg-accent">
        <div className="container-custom text-center">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">Liên hệ</p>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold mb-4">Liên hệ với chúng tôi</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Chúng tôi luôn sẵn sàng hỗ trợ bạn lên kế hoạch cho chuyến du lịch Đồng Tháp.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h2 className="font-heading text-2xl font-bold mb-6">Thông tin liên hệ</h2>
                <div className="space-y-4">
                  {[
                    { icon: MapPin, label: "Địa chỉ", value: "Phụng Hiệp, TP. Cần Thơ" },
                    { icon: Phone, label: "Điện thoại", value: "0901059690" },
                    { icon: Mail, label: "Email", value: "nguyengia221108@gmail.com" },
                    { icon: Clock, label: "Giờ làm việc", value: "Thứ 2 – Thứ 7: 7:30 – 17:00" },
                  ].map((c) => (
                    <div key={c.label} className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-accent"><c.icon size={18} className="text-primary" /></div>
                      <div>
                        <p className="text-sm text-muted-foreground">{c.label}</p>
                        <p className="font-medium">{c.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-xl bg-accent border border-border">
                <h3 className="font-heading font-semibold mb-3">Liên kết nhanh</h3>
                <div className="space-y-2">
                  <Link to="/diem-den" className="block text-sm text-primary hover:underline">→ Xem điểm đến</Link>
                  <Link to="/cam-nang" className="block text-sm text-primary hover:underline">→ Cẩm nang du lịch</Link>
                  <Link to="/lap-ke-hoach" className="block text-sm text-primary hover:underline">→ Lập kế hoạch chuyến đi</Link>
                  <Link to="/blog" className="block text-sm text-primary hover:underline">→ Blog du lịch</Link>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <form onSubmit={handleSubmit} className="p-8 rounded-2xl bg-card border border-border shadow-sm">
                <h2 className="font-heading text-2xl font-bold mb-6">Gửi tin nhắn</h2>
                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Họ tên</label>
                    <input
                      type="text" required
                      value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="Nguyễn Văn A"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Email</label>
                    <input
                      type="email" required
                      value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="email@example.com"
                    />
                  </div>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">Chủ đề</label>
                  <input
                    type="text" required
                    value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Tư vấn chuyến đi"
                  />
                </div>
                <div className="mb-6">
                  <label className="block text-sm font-medium mb-1">Tin nhắn</label>
                  <textarea
                    required rows={5}
                    value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                    placeholder="Nội dung tin nhắn..."
                  />
                </div>
                <button type="submit" className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity">
                  <Send size={18} /> Gửi tin nhắn
                </button>
              </form>
            </div>
          </div>

          {/* Map */}
          <div className="mt-12 rounded-2xl overflow-hidden border border-border h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d251637.95196956795!2d105.46833!3d10.4536!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x310a64d5e09e6581%3A0x7bcd0c3e1b7e2e5c!2zxJDhu5NuZyBUaMOhcA!5e0!3m2!1svi!2svn!4v1700000000000!5m2!1svi!2svn"
              width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Bản đồ Đồng Tháp"
            />
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
