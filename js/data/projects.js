/**
 * Project Visual Previews (High-resolution screenshots with In-Page Lightbox triggers)
 */
const projectVisuals = {
    project1: `
        <div class="w-full rounded-xl overflow-hidden border border-surfaceBorder bg-surfaceMuted shadow-2xl relative group">
            <button type="button" onclick="openImageModal('assets/huyhoang.jpg', 'Huyhoang JSC Enterprise Platform')" class="w-full text-left block relative group cursor-zoom-in" title="Click to view full image in modal">
                <img src="assets/huyhoang.jpg" alt="Huyhoang JSC Enterprise Platform" class="w-full h-auto object-cover rounded-xl transition-all duration-300 group-hover:brightness-105" loading="lazy">
                <div class="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-md border border-white/20 text-[11px] font-mono text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1.5 shadow-lg">
                    <i data-lucide="maximize-2" class="w-3.5 h-3.5"></i>
                    <span>View Full Image</span>
                </div>
            </button>
        </div>
    `,
    project2: `
        <div class="w-full rounded-xl overflow-hidden border border-surfaceBorder bg-surfaceMuted shadow-2xl relative group">
            <button type="button" onclick="openImageModal('assets/moneymate.png', 'MoneyMate — Live Deployment & Android Companion')" class="w-full text-left block relative group cursor-zoom-in" title="Click to view full image in modal">
                <img src="assets/moneymate.png" alt="MoneyMate Application" class="w-full h-auto object-cover rounded-xl transition-all duration-300 group-hover:brightness-105" loading="lazy">
                <div class="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-md border border-white/20 text-[11px] font-mono text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1.5 shadow-lg">
                    <i data-lucide="maximize-2" class="w-3.5 h-3.5"></i>
                    <span>View Full Image</span>
                </div>
            </button>
        </div>
    `,
    project3: `
        <div class="w-full rounded-xl overflow-hidden border border-surfaceBorder bg-surfaceMuted shadow-2xl relative group">
            <button type="button" onclick="openImageModal('assets/viphenix.png', 'Viphenix Global Technical Solutions Corporate Portal')" class="w-full text-left block relative group cursor-zoom-in" title="Click to view full image in modal">
                <img src="assets/viphenix.png" alt="Viphenix Global Technical Solutions" class="w-full h-auto object-cover rounded-xl transition-all duration-300 group-hover:brightness-105" loading="lazy">
                <div class="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-md border border-white/20 text-[11px] font-mono text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1.5 shadow-lg">
                    <i data-lucide="maximize-2" class="w-3.5 h-3.5"></i>
                    <span>View Full Image</span>
                </div>
            </button>
        </div>
    `
};

/**
 * Detailed Case Study Content (Bilingual specifications)
 */
const projectModalContent = {
    en: {
        project1: {
            tag: "HUYHOANGJSC ENTERPRISE PLATFORM",
            title: "Huyhoangjsc Enterprise Platform (HRM & Internal Chat)",
            visualKey: "project1",
            imageCaption: "Huyhoangjsc Live Internal Operations Platform",
            content: `
                <p><strong>Overview:</strong> An internal operations platform built for <a href="https://home.huyhoangjsc.com" target="_blank" rel="noopener noreferrer" class="text-textPrimary underline decoration-surfaceBorder hover:text-accentSky">Huyhoangjsc</a>. The system separates heavy HR data processing from instant team messaging so employees experience fast responses on both.</p>
                <div class="p-3 rounded-lg bg-surfaceMuted border border-surfaceBorder space-y-2">
                    <div class="text-xs font-mono text-textPrimary font-semibold">1. HR & Payroll Module (HRM)</div>
                    <p class="text-xs text-textSecondary leading-relaxed">
                        Handles attendance tracking, payroll calculation, shift schedules, and summary reports. Heavy batch jobs run in the background through <code>BullMQ + Redis</code> queues so the web interface never stalls, while payroll and contract records are stored accurately in <code>PostgreSQL</code>.
                    </p>
                </div>
                <div class="p-3 rounded-lg bg-surfaceMuted border border-surfaceBorder space-y-2">
                    <div class="text-xs font-mono text-textPrimary font-semibold">2. Real-time Internal Chat</div>
                    <p class="text-xs text-textSecondary leading-relaxed">
                        Connects teams across departments with instant messaging and live online status via <code>WebSocket</code>. Conversation history is stored in <code>MongoDB</code> for fast search and smooth scrolling.
                    </p>
                </div>
                <p class="text-xs text-textMuted">
                    <strong>File & Media Uploads:</strong> Contracts and chat attachments upload directly to cloud storage using secure <code>AWS S3 Pre-signed URLs</code>, keeping transfers fast without overloading the main server.
                </p>
            `
        },
        project2: {
            tag: "PERSONAL FINANCE APP",
            title: "MoneyMate — Automatic Bank Expense Tracker",
            visualKey: "project2",
            imageCaption: "MoneyMate Web Dashboard & Android Companion App",
            content: `
                <p><strong>Problem Solved:</strong> Most people stop using expense trackers because typing every transaction by hand takes too much time. MoneyMate automates tracking by reading bank balance alerts on Android and recording transactions in real time. Live showcase: <a href="https://moneymate.hostless.site/about" target="_blank" rel="noopener noreferrer" class="text-textPrimary underline decoration-surfaceBorder hover:text-accentSky">moneymate.hostless.site/about</a>.</p>
                <div class="p-3 rounded-lg bg-surfaceMuted border border-surfaceBorder space-y-2">
                    <div class="text-xs font-mono text-textPrimary font-semibold">Key Features & Implementation:</div>
                    <ul class="list-disc list-inside space-y-1.5 text-xs text-textSecondary">
                        <li><strong>24/7 Android Background Service:</strong> Uses <code>NotificationListenerService</code> to keep listening reliably (even when the phone is locked) for alerts from major Vietnamese banks (VCB, TCB, MB, ACB, ShopeePay, etc.).</li>
                        <li><strong>On-Device Parsing:</strong> Extracts amount (+/-), timestamp, account, and note right on the phone to protect user privacy before syncing.</li>
                        <li><strong>Spring Boot & PostgreSQL Backend:</strong> Secured REST API with duplicate-transaction protection and automatic expense categorization.</li>
                        <li><strong>React Dashboard:</strong> Clean overview of total balance, monthly income vs. spending, and full transaction history.</li>
                    </ul>
                </div>
            `
        },
        project3: {
            tag: "CLIENT WEBSITE DELIVERY",
            title: "Viphenix Global Technical Solutions — Corporate Website",
            visualKey: "project3",
            imageCaption: "Viphenix Global Technical Solutions International Website",
            content: `
                <p><strong>Overview:</strong> Official website for <a href="https://viphenix-tech.com" target="_blank" rel="noopener noreferrer" class="text-textPrimary underline decoration-surfaceBorder hover:text-accentSky">Viphenix Global Technical Solutions Ltd. (viphenix-tech.com)</a> — an international energy consulting and cross-border trade company connecting partners across China, Qatar, Italy, England, and Vietnam.</p>
                <div class="p-3 rounded-lg bg-surfaceMuted border border-surfaceBorder space-y-2">
                    <div class="text-xs font-mono text-textPrimary font-semibold">Key Highlights:</div>
                    <ul class="list-disc list-inside space-y-1.5 text-xs text-textSecondary">
                        <li><strong>Fast Static Pages with Astro:</strong> Ships lightweight HTML with minimal JavaScript, reaching 98/100 on Google PageSpeed and fast first paint (FCP &lt; 0.4s).</li>
                        <li><strong>Lightweight Multi-Language Switcher:</strong> Built in plain JavaScript for instant language switching without adding heavy library weight.</li>
                        <li><strong>Search-Ready SEO:</strong> Configured structured company data (<code>JSON-LD</code>), canonical URLs, automatic XML sitemaps, and social-share previews.</li>
                        <li><strong>Automated Global Hosting:</strong> Deployed via <code>Netlify CI/CD</code> and global CDN servers so visitors worldwide experience fast, reliable loading.</li>
                    </ul>
                </div>
            `
        }
    },
    vi: {
        project1: {
            tag: "HỆ THỐNG DOANH NGHIỆP HUYHOANGJSC",
            title: "Hệ thống Doanh nghiệp Huyhoangjsc (Nhân sự & Chat nội bộ)",
            visualKey: "project1",
            imageCaption: "Hệ thống Quản trị Nội bộ Huyhoangjsc đang vận hành thực tế",
            content: `
                <p><strong>Tổng quan:</strong> Nền tảng vận hành nội bộ cho <a href="https://home.huyhoangjsc.com" target="_blank" rel="noopener noreferrer" class="text-textPrimary underline decoration-surfaceBorder hover:text-accentSky">Huyhoangjsc</a>. Hệ thống tách riêng hai mảng — xử lý số liệu nhân sự nặng (HRM) và nhắn tin tức thời (Chat) — để cả hai hoạt động mượt mà mà không làm chậm lẫn nhau.</p>
                <div class="p-3 rounded-lg bg-surfaceMuted border border-surfaceBorder space-y-2">
                    <div class="text-xs font-mono text-textPrimary font-semibold">1. Phân hệ Quản trị Nhân sự (HRM)</div>
                    <p class="text-xs text-textSecondary leading-relaxed">
                        Hỗ trợ chấm công, xếp ca, tính lương và xuất báo cáo tổng hợp. Các tác vụ nặng được chuyển chạy ngầm qua hàng đợi <code>BullMQ + Redis</code> để giao diện không bị đơ/chậm. Dữ liệu bảng lương và hợp đồng được lưu trữ chính xác, an toàn trên <code>PostgreSQL</code>.
                    </p>
                </div>
                <div class="p-3 rounded-lg bg-surfaceMuted border border-surfaceBorder space-y-2">
                    <div class="text-xs font-mono text-textPrimary font-semibold">2. Phân hệ Chat nội bộ thời gian thực</div>
                    <p class="text-xs text-textSecondary leading-relaxed">
                        Kết nối nhân sự các phòng ban bằng tin nhắn tức thời và trạng thái trực tuyến qua <code>WebSocket</code>. Lịch sử hội thoại được lưu trên <code>MongoDB</code> giúp tìm kiếm và tải tin nhắn nhanh chóng.
                    </p>
                </div>
                <p class="text-xs text-textMuted">
                    <strong>Tải tài liệu & hình ảnh:</strong> Hợp đồng và tệp đính kèm được tải thẳng lên kho lưu trữ đám mây qua <code>AWS S3 Pre-signed URLs</code>, giúp thao tác nhanh và giảm tải cho máy chủ chính.
                </p>
            `
        },
        project2: {
            tag: "ỨNG DỤNG TÀI CHÍNH CÁ NHÂN",
            title: "MoneyMate — Tự động ghi chép thu chi từ thông báo ngân hàng",
            visualKey: "project2",
            imageCaption: "Giao diện Web MoneyMate và ứng dụng Android đồng hành",
            content: `
                <p><strong>Vấn đề giải quyết:</strong> Nhiều ứng dụng quản lý chi tiêu ít được duy trì vì tốn thời gian ghi chép thủ công. MoneyMate tự động đọc thông báo biến động số dư trên Android và cập nhật thu chi theo thời gian thực. Xem giới thiệu tại: <a href="https://moneymate.hostless.site/about" target="_blank" rel="noopener noreferrer" class="text-textPrimary underline decoration-surfaceBorder hover:text-accentSky">moneymate.hostless.site/about</a>.</p>
                <div class="p-3 rounded-lg bg-surfaceMuted border border-surfaceBorder space-y-2">
                    <div class="text-xs font-mono text-textPrimary font-semibold">Tính năng & Kỹ thuật chính:</div>
                    <ul class="list-disc list-inside space-y-1.5 text-xs text-textSecondary">
                        <li><strong>Dịch vụ nền Android 24/7:</strong> Dùng <code>NotificationListenerService</code> hoạt động ổn định cả khi khóa màn hình để nhận thông báo từ các ngân hàng/ví phổ biến tại Việt Nam (VCB, TCB, MB, ACB, ShopeePay...).</li>
                        <li><strong>Bóc tách thông tin ngay trên máy:</strong> Trích xuất số tiền (+/-), thời gian, tài khoản và nội dung giao dịch ngay tại điện thoại để bảo mật trước khi đồng bộ.</li>
                        <li><strong>Máy chủ Spring Boot & PostgreSQL:</strong> API bảo mật, chống ghi trùng giao dịch và tự động phân loại danh mục chi tiêu.</li>
                        <li><strong>Bảng điều khiển React:</strong> Hiển thị trực quan tổng tài sản, biểu đồ thu chi theo tháng và lịch sử giao dịch.</li>
                    </ul>
                </div>
            `
        },
        project3: {
            tag: "DỰ ÁN WEBSITE KHÁCH HÀNG",
            title: "Viphenix Global Technical Solutions — Website Doanh nghiệp Quốc tế",
            visualKey: "project3",
            imageCaption: "Giao diện website quốc tế Viphenix Global Technical Solutions",
            content: `
                <p><strong>Tổng quan:</strong> Website chính thức của <a href="https://viphenix-tech.com" target="_blank" rel="noopener noreferrer" class="text-textPrimary underline decoration-surfaceBorder hover:text-accentSky">Viphenix Global Technical Solutions Ltd. (viphenix-tech.com)</a> — đơn vị tư vấn kỹ thuật năng lượng và kết nối thương mại quốc tế giữa Trung Quốc, Qatar, Ý, Anh và Việt Nam.</p>
                <div class="p-3 rounded-lg bg-surfaceMuted border border-surfaceBorder space-y-2">
                    <div class="text-xs font-mono text-textPrimary font-semibold">Điểm nổi bật:</div>
                    <ul class="list-disc list-inside space-y-1.5 text-xs text-textSecondary">
                        <li><strong>Tải trang cực nhanh với Astro:</strong> Trang web xuất dạng HTML gọn nhẹ, tối thiểu mã chạy nền, đạt điểm Google PageSpeed 98/100 (FCP &lt; 0.4s).</li>
                        <li><strong>Chuyển ngôn ngữ mượt & nhẹ:</strong> Tự xây dựng bằng JavaScript thuần, đổi ngôn ngữ tức thì mà không làm nặng website.</li>
                        <li><strong>Tối ưu tìm kiếm (SEO):</strong> Thiết lập dữ liệu có cấu trúc <code>JSON-LD</code>, thẻ canonical, sitemap tự động và ảnh xem trước đẹp khi chia sẻ mạng xã hội.</li>
                        <li><strong>Triển khai tự động toàn cầu:</strong> Tự động cập nhật qua <code>Netlify CI/CD</code> và phân phối qua CDN toàn cầu giúp tốc độ truy cập ổn định ở nhiều quốc gia.</li>
                    </ul>
                </div>
            `
        }
    }
};

if (typeof window !== 'undefined') {
    window.projectVisuals = projectVisuals;
    window.projectModalContent = projectModalContent;
}
