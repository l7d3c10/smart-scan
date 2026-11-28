import { Link, Navigate } from 'react-router-dom';
import {
  ArrowDown, ArrowRight, Check, Clock3, FileScan, Files, FolderKanban,
  ScanLine, ShieldCheck, Sparkles, Star,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import '../styles/landing.css';

const features = [
  { icon: Files, number: '01', title: 'Một kho tài liệu rõ ràng', text: 'Tìm kiếm, phân loại và sắp xếp hồ sơ trong những thư mục dễ quản lý.' },
  { icon: ScanLine, number: '02', title: 'Số hóa trong vài bước', text: 'Tải ảnh lên, làm rõ nội dung bằng OpenCV và lưu kết quả ngay vào hồ sơ.' },
  { icon: ShieldCheck, number: '03', title: 'Kiểm soát quyền truy cập', text: 'Tài liệu riêng tư theo tài khoản, có phân quyền và nhật ký hoạt động.' },
];

export default function LandingPage() {
  const { user } = useAuth();
  if (user) return <Navigate to="/tong-quan" replace />;

  return (
    <main className="landing-page">
      <header className="landing-header">
        <a className="landing-brand" href="#top" aria-label="SmartScan, về đầu trang">
          <span className="landing-brand-mark"><FileScan size={21} strokeWidth={2.2} /></span>
          <span>Smart<span>Scan</span></span>
        </a>
        <nav className="landing-nav" aria-label="Điều hướng landing page">
          <a href="#tinh-nang">Tính năng</a>
          <a href="#quy-trinh">Quy trình</a>
          <a href="#an-toan">Bảo mật</a>
        </nav>
        <div className="landing-nav-actions">
          <Link className="landing-login" to="/dang-nhap">Đăng nhập</Link>
          <Link className="landing-button landing-button-small" to="/dang-ky">Bắt đầu miễn phí <ArrowRight size={15} /></Link>
        </div>
      </header>

      <section className="landing-hero" id="top">
        <div className="landing-hero-copy">
          <div className="landing-eyebrow"><span className="landing-live-dot" /> Không gian tài liệu số của bạn</div>
          <h1>Đưa giấy tờ<br />vào <span>đúng vị trí.</span></h1>
          <p className="landing-hero-description">Số hóa, sắp xếp và tìm lại tài liệu nhanh chóng trong một không gian làm việc gọn gàng, an toàn.</p>
          <div className="landing-hero-actions">
            <Link className="landing-button" to="/dang-ky">Tạo tài khoản miễn phí <ArrowRight size={17} /></Link>
            <a className="landing-text-link" href="#tinh-nang">Khám phá SmartScan <ArrowDown size={15} /></a>
          </div>
          <div className="landing-proof"><span className="landing-proof-avatars"><i>M</i><i>A</i><i>S</i></span><span><strong>Sẵn sàng cho nhóm của bạn</strong><small>Bắt đầu với tài khoản cá nhân</small></span></div>
        </div>

        <div className="landing-hero-visual" aria-label="Minh họa bảng điều khiển SmartScan">
          <div className="landing-orbit landing-orbit-one" />
          <div className="landing-orbit landing-orbit-two" />
          <div className="landing-float-card landing-float-top"><span className="landing-float-icon"><ScanLine size={17} /></span><span><strong>Đã số hóa</strong><small>Ảnh được xử lý rõ nét</small></span><Check size={16} /></div>
          <div className="landing-dashboard-card">
            <div className="landing-preview-top"><div className="landing-preview-brand"><span>SS</span><b>SmartScan</b></div><span className="landing-preview-user">Minh K. <i>MK</i></span></div>
            <div className="landing-preview-body">
              <div className="landing-preview-side"><span className="selected"><Files size={13} /> Tổng quan</span><span><FolderKanban size={13} /> Thư mục</span><span><Star size={13} /> Yêu thích</span><span><Clock3 size={13} /> Gần đây</span></div>
              <div className="landing-preview-content">
                <div className="landing-preview-heading"><div><small>THỨ HAI, 24 THÁNG 11</small><strong>Không gian của bạn</strong></div><span>+ Tài liệu mới</span></div>
                <div className="landing-preview-stats"><div><span>Tổng tài liệu</span><b>128 <i>+12%</i></b><div className="landing-mini-bars"><i /><i /><i /><i /><i /><i /><i /></div></div><div><span>Đã xử lý</span><b>96 <em>75%</em></b><div className="landing-progress"><i /></div></div></div>
                <div className="landing-preview-table"><div className="landing-table-heading"><b>Tài liệu gần đây</b><small>Xem tất cả →</small></div><div className="landing-doc-row"><span className="landing-doc-icon doc-blue"><FileScan size={14} /></span><span><b>Hợp đồng dịch vụ</b><small>Hợp đồng · Hôm nay</small></span><i>Đã xử lý</i></div><div className="landing-doc-row"><span className="landing-doc-icon doc-orange"><FileScan size={14} /></span><span><b>Hóa đơn tháng 11</b><small>Hóa đơn · Hôm qua</small></span><i>Đã xử lý</i></div><div className="landing-doc-row"><span className="landing-doc-icon doc-green"><FileScan size={14} /></span><span><b>Biên bản cuộc họp</b><small>Biên bản · 22/11/2026</small></span><i>Mới thêm</i></div></div>
              </div>
            </div>
          </div>
          <div className="landing-float-card landing-float-bottom"><span className="landing-shield-icon"><ShieldCheck size={19} /></span><span><strong>Tài liệu riêng tư</strong><small>Chỉ bạn và người được cấp quyền</small></span></div>
          <div className="landing-sparkle landing-sparkle-one"><Sparkles size={21} /></div>
          <div className="landing-sparkle landing-sparkle-two"><span /></div>
        </div>
        <a className="landing-scroll-hint" href="#tinh-nang"><span /> Cuộn để khám phá</a>
      </section>

      <section className="landing-features" id="tinh-nang">
        <div className="landing-section-heading"><div><span className="landing-section-kicker">MỌI THỨ Ở ĐÚNG CHỖ</span><h2>Tập trung vào công việc,<br /><span>không phải tìm giấy tờ.</span></h2></div><p>Từ ảnh chụp trên bàn làm việc đến kho hồ sơ dễ tra cứu — SmartScan kết nối toàn bộ quy trình.</p></div>
        <div className="landing-feature-grid">{features.map(({ icon: Icon, number, title, text }) => <article className="landing-feature-card" key={number}><div className="landing-feature-top"><span className="landing-feature-icon"><Icon size={20} /></span><span>{number}</span></div><h3>{title}</h3><p>{text}</p><ArrowRight className="landing-feature-arrow" size={18} /></article>)}</div>
      </section>

      <section className="landing-process" id="quy-trinh">
        <div className="landing-process-copy"><span className="landing-section-kicker">TỪ ẢNH CHỤP ĐẾN HỒ SƠ</span><h2>Ba bước.<br />Một kho tài liệu<br /><span>ngăn nắp hơn.</span></h2><p>Không cần quy trình phức tạp. Tải ảnh lên, tinh chỉnh kết quả và lưu vào đúng nơi cần tìm.</p><Link className="landing-process-link" to="/dang-ky">Thử SmartScan ngay <ArrowRight size={16} /></Link></div>
        <div className="landing-steps"><div className="landing-step"><span className="landing-step-number">01</span><div className="landing-step-icon"><Files size={21} /></div><div><b>Tải ảnh tài liệu</b><small>JPG hoặc PNG từ máy tính của bạn</small></div><Check size={17} /></div><div className="landing-step-line" /><div className="landing-step"><span className="landing-step-number">02</span><div className="landing-step-icon step-active"><ScanLine size={21} /></div><div><b>Làm rõ và căn chỉnh</b><small>OpenCV tìm viền, nắn phẳng tài liệu</small></div><span className="landing-step-tag">TỰ ĐỘNG</span></div><div className="landing-step-line" /><div className="landing-step"><span className="landing-step-number">03</span><div className="landing-step-icon"><FolderKanban size={21} /></div><div><b>Lưu và tìm lại dễ dàng</b><small>Phân loại theo thư mục, từ khóa, ngày</small></div><Check size={17} /></div></div>
      </section>

      <section className="landing-security" id="an-toan"><div className="landing-security-icon"><ShieldCheck size={25} /></div><div><span className="landing-section-kicker">AN TOÀN NGAY TỪ THIẾT KẾ</span><h2>Hồ sơ của bạn,<br className="landing-mobile-break" /> quyền kiểm soát của bạn.</h2><p>Phân quyền rõ ràng, phiên đăng nhập bảo vệ bằng CSRF và ảnh lưu riêng tư theo tài khoản.</p></div><div className="landing-security-points"><span><Check size={15} /> Tài liệu theo chủ sở hữu</span><span><Check size={15} /> Nhật ký thao tác</span><span><Check size={15} /> Quản lý quyền Admin</span></div></section>

      <section className="landing-cta"><div className="landing-cta-glow" /><span className="landing-section-kicker">BẮT ĐẦU TỪ HÔM NAY</span><h2>Để tài liệu tự tìm<br />được đường về.</h2><p>Tạo tài khoản miễn phí và bắt đầu xây dựng kho hồ sơ gọn gàng.</p><Link className="landing-button landing-button-light" to="/dang-ky">Bắt đầu với SmartScan <ArrowRight size={17} /></Link><small>Đã có tài khoản? <Link to="/dang-nhap">Đăng nhập</Link></small></section>

      <footer className="landing-footer"><a className="landing-brand" href="#top"><span className="landing-brand-mark"><FileScan size={19} /></span><span>Smart<span>Scan</span></span></a><small>Số hóa gọn gàng. Quản lý an tâm.</small><span>© 2026 SmartScan · Đồ án liên môn</span></footer>
    </main>
  );
}
