import Layout from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { ArrowRight, Clock } from "lucide-react";
import lotusImg from "@/assets/lotus-closeup.jpg";
import gaoGiongImg from "@/assets/gao-giong.jpg";
import saDecImg from "@/assets/sa-dec.jpg";

const posts = [
  {
    title: "Top 10 địa điểm chụp ảnh đẹp nhất Đồng Tháp",
    excerpt: "Đồng Tháp không chỉ nổi tiếng với cánh đồng sen mà còn sở hữu nhiều góc chụp ảnh tuyệt đẹp. Từ Tràm Chim đến làng hoa Sa Đéc, mỗi nơi đều là một bức tranh thiên nhiên sống động.",
    image: saDecImg,
    date: "15/02/2026",
    readTime: "5 phút đọc",
    links: [
      { to: "/diem-den", label: "Xem điểm đến" },
      { to: "/thu-vien-anh", label: "Thư viện ảnh" },
    ],
  },
  {
    title: "Khám phá các khu du lịch sinh thái nổi bật tại Đồng Tháp",
    excerpt: "Gáo Giồng, Tràm Chim, Xẻo Quýt – những khu sinh thái mang đến trải nghiệm gần gũi thiên nhiên, từ đi xuồng qua rừng tràm đến ngắm chim trời bay lượn.",
    image: gaoGiongImg,
    date: "10/02/2026",
    readTime: "7 phút đọc",
    links: [
      { to: "/diem-den/gao-giong", label: "Gáo Giồng" },
      { to: "/diem-den/tram-chim", label: "Tràm Chim" },
      { to: "/cam-nang", label: "Cẩm nang" },
    ],
  },
  {
    title: "Mùa sen Đồng Tháp – Khi Đất Sen Hồng thức giấc",
    excerpt: "Tháng 5 đến tháng 8, Đồng Tháp khoác lên mình tấm áo hồng rực rỡ của hoa sen. Đây là thời điểm đẹp nhất trong năm để ghé thăm vùng đất này.",
    image: lotusImg,
    date: "05/02/2026",
    readTime: "6 phút đọc",
    links: [
      { to: "/thu-vien-anh", label: "Thư viện ảnh" },
      { to: "/cam-nang", label: "Cẩm nang du lịch" },
      { to: "/diem-den/tram-chim", label: "Tràm Chim" },
    ],
  },
];

const Blog = () => (
  <Layout>
    <section className="section-padding bg-accent">
      <div className="container-custom text-center">
        <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">Blog</p>
        <h1 className="font-heading text-4xl sm:text-5xl font-bold mb-4">Blog du lịch Đồng Tháp</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Chia sẻ kinh nghiệm, câu chuyện và cảm hứng du lịch tại Đất Sen Hồng.
        </p>
      </div>
    </section>

    <section className="section-padding">
      <div className="container-custom max-w-4xl space-y-8">
        {posts.map((post, i) => (
          <article key={i} className="group rounded-2xl overflow-hidden bg-card border border-border hover-lift">
            <div className="grid md:grid-cols-5">
              <div className="md:col-span-2 aspect-[16/10] md:aspect-auto overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="md:col-span-3 p-6 flex flex-col justify-center">
                <div className="flex items-center gap-3 text-sm text-muted-foreground mb-2">
                  <span>{post.date}</span>
                  <span className="flex items-center gap-1"><Clock size={14} /> {post.readTime}</span>
                </div>
                <h2 className="font-heading text-xl font-bold mb-2 group-hover:text-primary transition-colors">{post.title}</h2>
                <p className="text-muted-foreground text-sm mb-4">{post.excerpt}</p>
                <div className="flex flex-wrap gap-2">
                  {post.links.map((l) => (
                    <Link key={l.to} to={l.to} className="text-xs px-3 py-1 rounded-full bg-accent text-accent-foreground hover:bg-primary hover:text-primary-foreground transition-colors">
                      {l.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  </Layout>
);

export default Blog;
