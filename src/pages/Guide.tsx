import Layout from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { Calendar, Bus, Clock } from "lucide-react";

const Guide = () => (
  <Layout>
    <section className="section-padding bg-accent">
      <div className="container-custom text-center">
        <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">Cẩm nang</p>
        <h1 className="font-heading text-4xl sm:text-5xl font-bold mb-4">Cẩm nang du lịch Đồng Tháp</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Tất cả những gì bạn cần biết để có chuyến đi hoàn hảo đến Đất Sen Hồng.
        </p>
      </div>
    </section>

    <section className="section-padding">
      <div className="container-custom max-w-4xl space-y-12">
        {/* Best Time */}
        <div className="p-8 rounded-2xl bg-card border border-border">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-full bg-accent"><Calendar size={24} className="text-primary" /></div>
            <h2 className="font-heading text-2xl font-bold">Thời điểm đẹp nhất</h2>
          </div>
          <div className="space-y-3 text-muted-foreground">
            <p><strong className="text-foreground">Mùa sen (tháng 5-8):</strong> Đây là lúc sen nở rộ, cánh đồng sen trải dài tuyệt đẹp. Lý tưởng để tham quan <Link to="/diem-den/tram-chim" className="text-primary underline">Tràm Chim</Link>.</p>
            <p><strong className="text-foreground">Mùa nước nổi (tháng 9-11):</strong> Thời điểm đặc biệt để trải nghiệm <Link to="/am-thuc" className="text-primary underline">lẩu cá linh bông điên điển</Link> và ngắm phong cảnh mùa lũ.</p>
            <p><strong className="text-foreground">Mùa hoa (tháng 12-2):</strong> <Link to="/diem-den/sa-dec-flower-village" className="text-primary underline">Làng hoa Sa Đéc</Link> rực rỡ sắc màu, đặc biệt dịp cận Tết.</p>
            <p><strong className="text-foreground">Mùa khô (tháng 12-5):</strong> Thời tiết dễ chịu, phù hợp cho mọi hoạt động ngoài trời.</p>
          </div>
        </div>

        {/* Transport */}
        <div className="p-8 rounded-2xl bg-card border border-border">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-full bg-accent"><Bus size={24} className="text-secondary" /></div>
            <h2 className="font-heading text-2xl font-bold">Cách di chuyển</h2>
          </div>
          <div className="space-y-3 text-muted-foreground">
            <p><strong className="text-foreground">Từ TP.HCM:</strong> Khoảng 165 km, đi xe khách mất 3-4 tiếng. Nhiều hãng xe chạy thường xuyên từ bến xe Miền Tây.</p>
            <p><strong className="text-foreground">Đường thủy:</strong> Có thể đi tàu cao tốc từ TP.HCM đến Cao Lãnh qua sông Tiền.</p>
            <p><strong className="text-foreground">Di chuyển nội tỉnh:</strong> Thuê xe máy hoặc ô tô. Có thể đi xe buýt giữa các huyện.</p>
          </div>
        </div>

        {/* Itineraries */}
        <div className="p-8 rounded-2xl bg-card border border-border">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-full bg-accent"><Clock size={24} className="text-golden" /></div>
            <h2 className="font-heading text-2xl font-bold">Lịch trình gợi ý</h2>
          </div>

          <div className="space-y-6">
            <div className="p-4 rounded-xl bg-accent">
              <h3 className="font-heading font-semibold text-lg mb-3">🗓️ Lịch trình 1 ngày</h3>
              <ul className="space-y-2 text-muted-foreground text-sm">
                <li><strong className="text-foreground">Sáng:</strong> Tham quan <Link to="/diem-den/sa-dec-flower-village" className="text-primary underline">Làng hoa Sa Đéc</Link>, thưởng thức <Link to="/am-thuc" className="text-primary underline">hủ tiếu Sa Đéc</Link></li>
                <li><strong className="text-foreground">Trưa:</strong> Di chuyển đến <Link to="/diem-den/xeo-quyt" className="text-primary underline">Xẻo Quýt</Link>, ăn trưa tại nhà hàng sinh thái</li>
                <li><strong className="text-foreground">Chiều:</strong> Khám phá <Link to="/diem-den/gao-giong" className="text-primary underline">Gáo Giồng</Link>, ngắm cò bay về tổ</li>
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-accent">
              <h3 className="font-heading font-semibold text-lg mb-3">🗓️ Lịch trình 3 ngày</h3>
              <ul className="space-y-2 text-muted-foreground text-sm">
                <li><strong className="text-foreground">Ngày 1:</strong> <Link to="/diem-den/tram-chim" className="text-primary underline">Tràm Chim</Link> – ngắm sếu đầu đỏ, khám phá đồng tràm</li>
                <li><strong className="text-foreground">Ngày 2:</strong> <Link to="/diem-den/sa-dec-flower-village" className="text-primary underline">Làng hoa Sa Đéc</Link> + <Link to="/diem-den/xeo-quyt" className="text-primary underline">Xẻo Quýt</Link></li>
                <li><strong className="text-foreground">Ngày 3:</strong> <Link to="/diem-den/gao-giong" className="text-primary underline">Gáo Giồng</Link> + chợ nổi + mua đặc sản về</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 justify-center">
          <Link to="/lap-ke-hoach" className="px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity">Lập kế hoạch ngay</Link>
          <Link to="/diem-den" className="px-6 py-3 border border-border font-semibold rounded-lg hover:bg-muted transition-colors">Xem điểm đến</Link>
          <Link to="/blog" className="px-6 py-3 border border-border font-semibold rounded-lg hover:bg-muted transition-colors">Đọc Blog</Link>
        </div>
      </div>
    </section>
  </Layout>
);

export default Guide;
