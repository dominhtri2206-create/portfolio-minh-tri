(function () {
      // Extend translations for V2 merged section labels
      if (typeof translations !== 'undefined') {
        Object.assign(translations.vi, {
          'v2.nav_awards': 'Giải thưởng',
          'v2.awards_eyebrow': 'Giải thưởng & Chứng nhận Quốc tế',
          'v2.awards_title': 'Thành Tích & Minh Chứng Xác Thực',
          'v2.awards_sub': 'Gộp gọn toàn bộ giải thưởng khởi nghiệp cấp quốc gia và chứng chỉ quốc tế kèm hình ảnh bằng khen gốc xác thực.',
          'v2.vi_eyebrow': 'Visual Index • Khám phá theo chủ đề',
          'v2.vi_hint': 'Chạm thẻ để mở trang',
          'v2.c1_badge': 'Nền tảng',
          'v2.c1_title': 'Về tôi & Kỹ năng',
          'v2.c1_sub': 'Quản trị KD × AI Agent',
          'v2.c2_badge': 'Thực chiến',
          'v2.c2_title': 'Case Studies',
          'v2.c2_sub': 'TikTok • SEO • Brand IMC',
          'v2.c3_badge': 'Lãnh đạo',
          'v2.c3_title': 'Kinh nghiệm',
          'v2.c3_sub': 'Phó Chủ tịch BBE & Sự kiện',
          'v2.c4_badge': 'Xác thực',
          'v2.c4_title': 'Giải thưởng',
          'v2.c4_sub': 'Top 2 Khởi Nghiệp • MOS',
          'bc.home': 'Trang chủ',
          'bc.about': 'Về tôi & Kỹ năng',
          'bc.experience': 'Kinh nghiệm & Hoạt động',
          'bc.projects': 'Dự án tiêu biểu',
          'bc.awards': 'Giải thưởng & Chứng chỉ',
          'bc.contact': 'Liên hệ & Hợp tác',
          'pf.all': 'Tất cả dự án',
          'pf.video': 'Video & TikTok',
          'pf.seo': 'SEO & Website',
          'pf.brand': 'Brand & IMC',
          'nc.eyebrow': 'Chương tiếp theo',
          'nc.revisit_eyebrow': 'Tiếp tục khám phá',
          'nc.back_home': 'Về Trang chủ',
          'nc.to_exp_title': '02. Kinh nghiệm & Vai trò lãnh đạo',
          'nc.to_exp_desc': 'Hành trình điều hành CLB BBE Pegasus Chapter và điều phối sự kiện quy mô lớn.',
          'nc.to_proj_title': '03. Dự án tiêu biểu & Case Studies',
          'nc.to_proj_desc': 'Khám phá chi tiết KPI thực chiến: TikTok 120K+ views, SEO +250% clicks & chiến dịch IMC.',
          'nc.to_awards_title': '04. Giải thưởng & Chứng chỉ quốc tế',
          'nc.to_awards_desc': 'Á Quân Chân Trần Khởi Nghiệp Mùa 3, Top 35 FPT Biz Talent & chứng nhận MOS.',
          'nc.to_contact_title': '05. Kết nối & Hợp tác ngay',
          'nc.to_contact_desc': 'Trao đổi cơ hội Thực tập Marketing, Business hoặc dự án ứng dụng AI Agent.',
          'nc.to_proj_revisit_title': 'Xem lại các Case Studies thực chiến',
          'nc.to_proj_revisit_desc': 'Đi sâu vào quy trình lập kế hoạch, thực thi và đo lường hiệu quả từng chiến dịch.',
          'skills.seo_title': 'SEO Onpage & Phân tích Dữ liệu',
          'skills.seo_desc': 'Nghiên cứu 150+ từ khóa theo hành trình mua hàng, xử lý báo cáo KPI bằng Excel MOS chuẩn quốc tế.',
          'dock.hint': 'Chạm công cụ để xem',
          'dock.zalo': 'Nhắn Zalo',
          'dock.qr': 'Mã QR',
          'dock.cv': 'CV PDF',
          'qr.pill_label': 'Mã QR / vCard',
          'qr.btn_open_card': 'Danh thiếp QR (.vcf)',
          'qr.modal_badge': 'Danh Thiếp Số • Verified Card',
          'qr.scan_hint': 'Quét camera điện thoại để mở dominhtri.id.vn',
          'qr.save_vcf': 'Lưu Danh Bạ (.vcf vào điện thoại)',
          'qr.call_now': 'Gọi điện',
          'cv.modal_sub': 'Bản chuẩn ATS • Cập nhật mới nhất',
          'cv.download': 'Tải xuống',
          'cv.open_tab': 'Mở tab mới',
          'err.title': 'Không tìm thấy trang bạn yêu cầu',
          'err.desc': 'Đường dẫn có thể đã thay đổi sau khi nâng cấp cấu trúc đa trang. Hãy quay về Trang chủ hoặc khám phá các mục bên dưới nhé!',
          'err.btn_home': 'Về Trang chủ',
          'err.btn_projects': 'Xem Dự án',
          'err.btn_contact': 'Liên hệ ngay',
          'testi.tag': 'Góc nhìn khách quan',
          'testi.title': 'Đánh Giá & Nhận Xét Thực Tế',
          'testi.sub': 'Ghi nhận từ giảng viên chuyên môn, cộng sự Ban Điều Hành CLB và các thành viên đồng hành trong dự án thực chiến.',
          'hr.quick_label': 'Điền nhanh 1 chạm:',
          'hr.chip_intern': 'Mời phỏng vấn Thực tập',
          'hr.chip_proj': 'Hợp tác Dự án / Video',
          'hr.chip_ai': 'Trao đổi AI Agent',
          'hr.btn_summary': 'Tóm tắt 1 trang'

        });
        Object.assign(translations.en, {
          'v2.nav_awards': 'Awards',
          'v2.awards_eyebrow': 'National Honors & Verified Credentials',
          'v2.awards_title': 'Awards & Verified Certifications',
          'v2.awards_sub': 'Consolidated national startup awards and international certifications backed by official verifiable documents.',
          'v2.vi_eyebrow': 'Visual Index • Explore by Chapter',
          'v2.vi_hint': 'Tap a card to open page',
          'v2.c1_badge': 'Foundation',
          'v2.c1_title': 'About & Skills',
          'v2.c1_sub': 'Business Admin × AI Agent',
          'v2.c2_badge': 'Execution',
          'v2.c2_title': 'Case Studies',
          'v2.c2_sub': 'TikTok • SEO • Brand IMC',
          'v2.c3_badge': 'Leadership',
          'v2.c3_title': 'Experience',
          'v2.c3_sub': 'Vice President BBE & Events',
          'v2.c4_badge': 'Verified',
          'v2.c4_title': 'Honors & Certs',
          'v2.c4_sub': 'Startup Runner-Up • MOS',
          'bc.home': 'Home',
          'bc.about': 'About & Skills',
          'bc.experience': 'Experience & Activities',
          'bc.projects': 'Featured Projects',
          'bc.awards': 'Awards & Certifications',
          'bc.contact': 'Contact & Collaborate',
          'pf.all': 'All Projects',
          'pf.video': 'Video & TikTok',
          'pf.seo': 'SEO & Analytics',
          'pf.brand': 'Brand & IMC',
          'nc.eyebrow': 'Next Chapter',
          'nc.revisit_eyebrow': 'Continue Exploring',
          'nc.back_home': 'Back to Home',
          'nc.to_exp_title': '02. Experience & Leadership Roles',
          'nc.to_exp_desc': 'Executive leadership at BBE Pegasus Chapter and large-scale university event operations.',
          'nc.to_proj_title': '03. Featured Projects & Case Studies',
          'nc.to_proj_desc': 'Deep dive into real KPIs: 120K+ TikTok organic views, +250% SEO clicks & IMC campaigns.',
          'nc.to_awards_title': '04. National Awards & Certifications',
          'nc.to_awards_desc': 'Barefoot Startup S3 Runner-Up, Top 35 FPT Biz Talent & Microsoft MOS credentials.',
          'nc.to_contact_title': '05. Let’s Connect & Collaborate',
          'nc.to_contact_desc': 'Open to Marketing/Business internships, creative campaigns, and AI Agent workflows.',
          'nc.to_proj_revisit_title': 'Explore Featured Case Studies',
          'nc.to_proj_revisit_desc': 'Review full campaign planning, execution frameworks, and measurable outcomes.',
          'skills.seo_title': 'Onpage SEO & Data Analytics',
          'skills.seo_desc': 'Researching 150+ buyer-journey keywords and modeling KPI dashboards with certified MOS Excel.',
          'dock.hint': 'Hover or tap a tool to inspect',
          'dock.zalo': 'Zalo Chat',
          'dock.qr': 'QR Card',
          'dock.cv': 'Resume',
          'qr.pill_label': 'QR / vCard',
          'qr.btn_open_card': 'Digital QR (.vcf)',
          'qr.modal_badge': 'Digital vCard • Verified Profile',
          'qr.scan_hint': 'Point phone camera to open dominhtri.id.vn',
          'qr.save_vcf': 'Save Contact (.vcf to Phone)',
          'qr.call_now': 'Call Now',
          'cv.modal_sub': 'ATS-Friendly Resume • Latest Edition',
          'cv.download': 'Download',
          'cv.open_tab': 'Open in New Tab',
          'err.title': 'Page Not Found',
          'err.desc': 'The link you followed may have moved during our multi-page upgrade. Head back home or explore key chapters below!',
          'err.btn_home': 'Back to Home',
          'err.btn_projects': 'View Projects',
          'err.btn_contact': 'Contact Me',
          'testi.tag': 'Endorsements',
          'testi.title': ' Mentor & Peer Feedback',
          'testi.sub': 'Perspectives from faculty mentors, BBE executive board peers, and project teammates.',
          'hr.quick_label': '1-Click Quick Fill:',
          'hr.chip_intern': 'Internship Interview',
          'hr.chip_proj': 'Project / Video Collab',
          'hr.chip_ai': 'AI Agent Workflow',
          'hr.btn_summary': '1-Page Summary'

        });
        // Re-apply active language so newly registered v2 keys render immediately!
        if (typeof applyLanguage === 'function' && typeof currentLang !== 'undefined') {
          applyLanguage(currentLang);
        }
      }

      // Helper: Extract or assign 3 crisp KPI metrics for each Project Card (#5)
      function getProjectKpis(p, isEn) {
        if (p && Array.isArray(p.kpiMetrics) && p.kpiMetrics.length > 0) {
          const valid = p.kpiMetrics.filter(m => m && m.num);
          if (valid.length > 0) {
            return valid.slice(0, 3).map(m => [m.num, isEn ? (m.en || m.vi || '') : (m.vi || m.en || '')]);
          }
        }
        const textPool = JSON.stringify(p).toLowerCase();
        if (textPool.includes('tiktok') || textPool.includes('120.000')) {
          return isEn
            ? [['120K+', 'Organic Views'], ['45K+', 'Top Viral Clip'], ['9.5/10', 'Project Grade']]
            : [['120K+', 'Lượt xem tự nhiên'], ['45K+', 'Video xu hướng'], ['9.5/10', 'Điểm đồ án']];
        }
        if (textPool.includes('seo') || textPool.includes('250%')) {
          return isEn
            ? [['150+', 'Target Keywords'], ['Top 10', 'Google Search'], ['+250%', 'Organic Clicks']]
            : [['150+', 'Từ khóa mục tiêu'], ['Top 10', 'Google Search'], ['+250%', 'Lượng truy cập']];
        }
        return isEn
          ? [['+180%', 'Page Engagement'], ['20+', 'Brand Assets'], ['100%', 'On-time KPIs']]
          : [['+180%', 'Tương tác Fanpage'], ['20+', 'Ấn phẩm Brand'], ['100%', 'Hoàn thành KPI']];
      }

      // Helper: Render realistic CSS Device Mockup per project type (#5)
      function buildDeviceMockup(p, idx) {
        if (p.bannerImage && p.bannerImage.trim()) {
          return `<img src="${p.bannerImage}" alt="" style="width:100%;height:100%;object-fit:cover;position:absolute;inset:0;">`;
        }
        const isVideo = /tiktok|reels|video/i.test(JSON.stringify(p.platform || '') + JSON.stringify(p.badge || ''));
        if (isVideo) {
          return `
            <div class="device-phone-mockup">
              <div class="phone-notch"></div>
              <div class="phone-screen-ui">
                <div class="phone-play-circle"><i class="fa-solid fa-play"></i></div>
                <div class="phone-bars"><span></span><span></span></div>
              </div>
            </div>
          `;
        }
        return `
          <div class="device-browser-mockup">
            <div class="browser-dots-bar"><i></i><i></i><i></i><span class="browser-url-bar"></span></div>
            <div class="browser-canvas-ui">
              <div class="canvas-chart-box">
                <span style="height:38%"></span>
                <span style="height:58%"></span>
                <span style="height:76%"></span>
                <span style="height:96%"></span>
              </div>
              <div class="canvas-side-lines">
                <span></span><span></span><span></span>
              </div>
            </div>
          </div>
        `;
      }

      window.currentProjectFilter = 'all';
      function classifyProjectCategory(p) {
        if (p && p.filterCategory && p.filterCategory !== 'auto') return p.filterCategory;
        const pool = JSON.stringify(p).toLowerCase();
        if (/tiktok|reels|video|capcut/.test(pool)) return 'video';
        if (/seo|keyword|search console|từ khóa/.test(pool)) return 'seo';
        return 'brand';
      }
      window.filterProjects = function (cat) {
        window.currentProjectFilter = cat || 'all';
        document.querySelectorAll('.project-filter-pill').forEach(btn => {
          const isAct = btn.getAttribute('data-filter') === window.currentProjectFilter;
          btn.classList.toggle('active', isAct);
          if (isAct && window.innerWidth <= 768 && typeof btn.scrollIntoView === 'function') {
            btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
          }
        });
        window.renderProjectsGrid();
      };

      // Override renderProjectsGrid for V2 Keynote Dark Showcase (#3 & #5)
      window.renderProjectsGrid = function () {
        const container = document.getElementById('projects-grid');
        if (!container || !portfolioData) return;

        const isEn = (currentLang === 'en');
        // Filter out accidental 1-char empty test items while preserving real CMS projects + showcase completeness
        let list = (portfolioData.projects || []).filter(p => {
          const t = (p.title && (p.title.vi || p.title.en) || '').trim();
          const ex = (p.excerpt && (p.excerpt.vi || p.excerpt.en) || '').trim();
          return !(t.length <= 2 && !ex);
        });

        // Ensure full 3-card Keynote showcase on preview by merging missing signature templates
        if (list.length < 3 && typeof DEFAULT_PORTFOLIO_DATA !== 'undefined') {
          const existingIds = new Set(list.map(item => item.id));
          DEFAULT_PORTFOLIO_DATA.projects.forEach(fb => {
            if (!existingIds.has(fb.id) && list.length < 3) {
              list.push(fb);
            }
          });
          // Also ensure portfolioData.projects can open modals for all displayed cards
          list.forEach(item => {
            if (!portfolioData.projects.some(x => x.id == item.id)) {
              portfolioData.projects.push(item);
            }
          });
        }

        if (window.currentProjectFilter && window.currentProjectFilter !== 'all') {
          list = list.filter(p => classifyProjectCategory(p) === window.currentProjectFilter);
        }
        const stageClasses = ['stage-blue', 'stage-slate', 'stage-indigo'];

        container.innerHTML = list.map((p, idx) => {
          const rawTitle = (p.title && (p.title[currentLang] || p.title.vi)) || '';
          const cleanTitle = rawTitle.replace(/^\d+\.\s*/, '');
          const badge = (p.badge && (p.badge[currentLang] || p.badge.vi)) || 'Case Study';
          const role = (p.role && (p.role[currentLang] || p.role.vi)) || '';
          const excerpt = (p.excerpt && (p.excerpt[currentLang] || p.excerpt.vi)) || '';
          const platformText = p.platform ? (typeof p.platform === 'object' ? p.platform.text : p.platform) : '';
          const hasVideo = Boolean(p.videoUrl && p.videoUrl.trim());
          const kpis = getProjectKpis(p, isEn);
          const tags = (p.tags || p.tools || []).slice(0, 3);
          const caseUrl = (p.customPageUrl && p.customPageUrl.trim()) ? p.customPageUrl.trim() : ('case-study.html?id=' + p.id);

          return `
            <article class="project-v2-card v2-anim in-view" data-project-id="${p.id}">
              <div class="project-mockup-stage ${stageClasses[idx % 3]}" onclick="openProjectModal(${p.id})">
                <div class="mockup-top-badges">
                  <span class="mockup-cat-pill">${badge}</span>
                  ${hasVideo ? `<span class="thumb-video-pill"><i class="fa-solid fa-play"></i> Demo</span>` : ''}
                </div>
                ${buildDeviceMockup(p, idx)}
              </div>

              <div class="project-v2-body">
                <div class="project-v2-meta">
                  <span class="project-v2-role"><i class="fa-solid fa-crown"></i> ${role}</span>
                  <span>•</span>
                  <span>${platformText}</span>
                </div>

                <h3 class="project-v2-title">${cleanTitle}</h3>
                <p class="project-v2-excerpt">${excerpt}</p>

                <div class="project-kpi-strip">
                  ${kpis.map(([num, lbl]) => `
                    <div class="kpi-cell">
                      <strong>${num}</strong>
                      <span>${lbl}</span>
                    </div>
                  `).join('')}
                </div>

                <div class="project-v2-tags">
                  ${tags.map(t => `<span>${t}</span>`).join('')}
                </div>

                <div class="project-v2-footer project-v2-footer-dual">
                  <a href="${caseUrl}" class="btn-keynote-card" title="${isEn ? 'Open dedicated Case Study page' : 'Mở trang riêng chuyên sâu của dự án'}">
                    <span>${isEn ? 'Read Case Study' : 'Xem Case Study'}</span>
                    <i class="fa-solid fa-arrow-right"></i>
                  </a>
                  <button type="button" class="btn-case-page-link" onclick="openProjectModal(${p.id})" title="${isEn ? 'Quick View Summary' : 'Xem nhanh tóm tắt'}">
                    <i class="fa-solid fa-expand"></i>
                    <span>${isEn ? 'Quick View' : 'Xem nhanh'}</span>
                  </button>
                </div>
              </div>
            </article>
          `;
        }).join('');
      };

      // Override renderCertificatesGrid for V2 Merged Asymmetric Bento (#2)
      window.renderCertificatesGrid = function () {
        const container = document.getElementById('certificates-grid');
        if (!container || !portfolioData || !portfolioData.certificates) return;

        const isEn = (currentLang === 'en');
        const spanPattern = ['award-span-7', 'award-span-5', 'award-span-6', 'award-span-6'];

        container.innerHTML = portfolioData.certificates.map((c, idx) => {
          const title = (c.title && (c.title[currentLang] || c.title.vi)) || '';
          const badgeType = (c.badgeType && (c.badgeType[currentLang] || c.badgeType.vi)) || '';
          const org = (c.organization && (c.organization[currentLang] || c.organization.vi)) || '';
          const timeLoc = (c.timeLocation && (c.timeLocation[currentLang] || c.timeLocation.vi)) || '';
          const desc = (c.description && (c.description[currentLang] || c.description.vi)) || '';
          const safeTitle = title.replace(/'/g, "\\'");
          const spanClass = spanPattern[idx] || 'award-span-6';
          const isTopAward = idx === 0 || idx === 1;

          return `
            <article class="award-bento-card bento-card ${spanClass} v2-anim in-view">
              <div class="award-img-box" onclick="openLightbox('${c.mainImage}', '${safeTitle}')">
                <img src="${c.mainImage}" alt="${title}" loading="lazy" decoding="async">
                <span class="${isTopAward ? 'award-gold-pill' : 'award-verified-pill'}">
                  <i class="${isTopAward ? 'fa-solid fa-trophy' : 'fa-solid fa-circle-check'}"></i>
                  <span>${badgeType}</span>
                </span>
              </div>

              <div class="award-body-box">
                <div>
                  <div class="award-org-line">
                    <span>${org}</span>
                    <span>${timeLoc}</span>
                  </div>
                  <h3 class="award-card-title" style="margin-top: 6px;">${title}</h3>
                  <p class="award-card-desc" style="margin-top: 8px;">
                    ${idx === 0 ? desc : (desc.length > 135 ? desc.slice(0, 135) + '...' : desc)}
                  </p>
                </div>

                <div class="award-actions-row">
                  <button type="button" class="btn btn-primary btn-sm" onclick="openCertificateModal(${c.id})">
                    <span>${isEn ? 'View Details' : 'Xem chi tiết'}</span>
                    <i class="fa-solid fa-arrow-up-right-from-square"></i>
                  </button>
                  <button type="button" class="btn btn-outline btn-sm" onclick="openLightbox('${c.mainImage}', '${safeTitle}')">
                    <i class="fa-solid fa-expand"></i>
                    <span>${isEn ? 'Certificate' : 'Bằng gốc'}</span>
                  </button>
                </div>
              </div>
            </article>
          `;
        }).join('');
      };

      // Sliding Pill Navbar Indicator (#1 - Supports both .html & Clean URLs /about, /projects...)
      function normalizeNavSlug(raw) {
        let s = (raw || '').split('?')[0].split('#')[0].replace(/\/+$/, '').split('/').pop().toLowerCase();
        s = s.replace(/\.html$/, '');
        if (!s || s === 'index') return 'index';
        if (s === 'certificates') return 'awards';
        if (s === 'case-study') return 'projects';
        return s;
      }

      function updateNavSlidingPill() {
        const currentSlug = normalizeNavSlug(window.location.pathname);
        const validSlugs = new Set(['index', 'about', 'experience', 'projects', 'awards', 'contact']);
        const navMenu = document.getElementById('nav-menu');
        const pill = document.getElementById('nav-sliding-pill');

        if (validSlugs.has(currentSlug)) {
          document.querySelectorAll('.nav-menu .nav-link').forEach(link => {
            const linkSlug = normalizeNavSlug(link.getAttribute('href') || '');
            link.classList.toggle('active', linkSlug === currentSlug);
          });
          document.querySelectorAll('.mobile-menu-links .mobile-link').forEach(link => {
            const linkSlug = normalizeNavSlug(link.getAttribute('href') || '');
            link.classList.toggle('active', linkSlug === currentSlug);
          });
        }

        const activeLink = document.querySelector('.nav-menu .nav-link.active');
        if (!pill || !activeLink || !navMenu) {
          if (pill) pill.style.opacity = '0';
          if (navMenu) navMenu.classList.remove('pill-ready');
          return;
        }
        const itemEl = activeLink.parentElement;
        if (activeLink.offsetWidth > 0) {
          pill.style.width = `${activeLink.offsetWidth}px`;
          pill.style.transform = `translateX(${itemEl.offsetLeft - 4}px)`;
          pill.style.opacity = '1';
          navMenu.classList.add('pill-ready');
        } else {
          navMenu.classList.remove('pill-ready');
        }
      }

      document.addEventListener('DOMContentLoaded', () => {
        updateNavSlidingPill();
        requestAnimationFrame(updateNavSlidingPill);
        if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(updateNavSlidingPill).catch(() => {});
        }
      });

      // Subtle Mouse Spotlight on Bento Cards (#8)
      document.addEventListener('mousemove', (e) => {
        document.querySelectorAll('.bento-card').forEach(card => {
          const rect = card.getBoundingClientRect();
          if (e.clientY >= rect.top - 120 && e.clientY <= rect.bottom + 120) {
            card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
            card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
          }
        });
      }, { passive: true });

      // Staggered Scroll Reveal with 900ms Fail-Safe (#8)
      function initV2Reveal() {
        const items = document.querySelectorAll('.v2-anim');
        if ('IntersectionObserver' in window) {
          const obs = new IntersectionObserver((entries) => {
            entries.forEach((entry, i) => {
              if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add('in-view'), (i % 4) * 70);
                obs.unobserve(entry.target);
              }
            });
          }, { threshold: 0.08 });
          items.forEach(el => obs.observe(el));
        } else {
          items.forEach(el => el.classList.add('in-view'));
        }
        // Fail-safe: ensure hero and visible viewport elements never stay hidden
        setTimeout(() => {
          document.querySelectorAll('#hero .v2-anim').forEach(el => el.classList.add('in-view'));
        }, 250);
      }

      // Mobile Floating Quick Dock (#10)
      function initMobileDock() {
        const dock = document.getElementById('mobile-floating-dock');
        if (!dock) return;
        const syncDockVisibility = () => {
          const scrollable = document.documentElement.scrollHeight - window.innerHeight;
          const isVisible = window.scrollY > 130 || (scrollable > 0 && window.scrollY >= scrollable - 40);
          dock.classList.toggle('dock-visible', isVisible);
          document.body.classList.toggle('dock-visible', isVisible);
          updateNavSlidingPill();
        };
        window.addEventListener('scroll', syncDockVisibility, { passive: true });
        syncDockVisibility();
      }

      // Hero Multi-Photo Auto-Slide & Swipe Carousel (Dynamic from data.json profile.heroGallery)
      const heroCarouselState = {
        currentIdx: 0,
        total: 0,
        autoTimer: null,
        touchStartX: 0
      };

      function heroGoToSlide(idx) {
        const track = document.getElementById('hero-slider-track');
        const dotsWrap = document.getElementById('hero-slider-dots');
        if (!track || heroCarouselState.total <= 0) return;
        heroCarouselState.currentIdx = (idx + heroCarouselState.total) % heroCarouselState.total;
        track.style.transform = `translateX(-${heroCarouselState.currentIdx * 100}%)`;
        if (dotsWrap) {
          dotsWrap.querySelectorAll('.hero-slider-dot').forEach((d, i) => {
            d.classList.toggle('active', i === heroCarouselState.currentIdx);
          });
        }
      }

      function heroStopAuto() {
        if (heroCarouselState.autoTimer) {
          clearInterval(heroCarouselState.autoTimer);
          heroCarouselState.autoTimer = null;
        }
      }

      function heroStartAuto() {
        heroStopAuto();
        if (heroCarouselState.total > 1) {
          heroCarouselState.autoTimer = setInterval(() => {
            heroGoToSlide(heroCarouselState.currentIdx + 1);
          }, 3800);
        }
      }

      function initHeroCarousel() {
        const card = document.getElementById('hero-portrait-carousel');
        const track = document.getElementById('hero-slider-track');
        const dotsWrap = document.getElementById('hero-slider-dots');
        const prevBtn = document.getElementById('hero-slide-prev');
        const nextBtn = document.getElementById('hero-slide-next');
        if (!card || !track || !dotsWrap) return;

        // Dynamically rebuild slides if portfolioData.profile.heroGallery is present
        if (typeof portfolioData !== 'undefined' && portfolioData && portfolioData.profile) {
          const gallery = Array.isArray(portfolioData.profile.heroGallery) && portfolioData.profile.heroGallery.length > 0
            ? portfolioData.profile.heroGallery
            : (portfolioData.profile.avatar ? [portfolioData.profile.avatar] : []);

          if (gallery.length > 0) {
            track.innerHTML = gallery.map((src, i) => `
              <div class="hero-slide">
                <img src="${src}" alt="Đỗ Minh Trí ${i + 1}" ${i === 0 ? 'id="user-avatar"' : ''} style="object-position: center 22%;" ${i > 0 ? 'loading="lazy"' : ''} onerror="this.onerror=null; this.src='CV.png';">
              </div>
            `).join('');
          }
        }

        const slides = track.querySelectorAll('.hero-slide');
        heroCarouselState.total = slides.length;
        heroCarouselState.currentIdx = 0;
        track.style.transform = 'translateX(0%)';

        if (heroCarouselState.total <= 1) {
          dotsWrap.style.display = 'none';
          if (prevBtn) prevBtn.style.display = 'none';
          if (nextBtn) nextBtn.style.display = 'none';
          heroStopAuto();
          return;
        }

        dotsWrap.style.display = 'flex';
        if (prevBtn) prevBtn.style.display = '';
        if (nextBtn) nextBtn.style.display = '';

        dotsWrap.innerHTML = Array.from({ length: heroCarouselState.total }, (_, i) =>
          `<button type="button" class="hero-slider-dot ${i === 0 ? 'active' : ''}" aria-label="Ảnh ${i + 1}"></button>`
        ).join('');

        dotsWrap.querySelectorAll('.hero-slider-dot').forEach((dot, i) => {
          dot.addEventListener('click', () => {
            heroGoToSlide(i);
            heroStartAuto();
          });
        });

        // Bind card/arrow events once
        if (!card.dataset.carouselBound) {
          card.dataset.carouselBound = 'true';
          if (prevBtn) prevBtn.addEventListener('click', () => { heroGoToSlide(heroCarouselState.currentIdx - 1); heroStartAuto(); });
          if (nextBtn) nextBtn.addEventListener('click', () => { heroGoToSlide(heroCarouselState.currentIdx + 1); heroStartAuto(); });

          card.addEventListener('mouseenter', heroStopAuto);
          card.addEventListener('mouseleave', heroStartAuto);

          card.addEventListener('touchstart', (e) => {
            heroCarouselState.touchStartX = e.changedTouches[0].clientX;
            heroStopAuto();
          }, { passive: true });

          card.addEventListener('touchend', (e) => {
            const dx = e.changedTouches[0].clientX - heroCarouselState.touchStartX;
            if (Math.abs(dx) > 40) {
              heroGoToSlide(dx < 0 ? heroCarouselState.currentIdx + 1 : heroCarouselState.currentIdx - 1);
            }
            heroStartAuto();
          }, { passive: true });
        }

        heroStartAuto();
      }

      // Hook into renderHeroDynamic so async data.json updates refresh the carousel
      if (typeof window.renderHeroDynamic === 'function') {
        const origRenderHeroDynamic = window.renderHeroDynamic;
        window.renderHeroDynamic = function () {
          origRenderHeroDynamic.apply(this, arguments);
          
      const _origOpenProjModal = window.openProjectModal;
      if (typeof _origOpenProjModal === 'function') {
        window.openProjectModal = function (projectId) {
          _origOpenProjModal(projectId);
          const actionsBar = document.querySelector('#project-modal .modal-actions');
          if (actionsBar && !actionsBar.querySelector('.modal-dedicated-cs-btn')) {
            const proj = (portfolioData && portfolioData.projects || []).find(x => x.id == projectId);
            const targetHref = (proj && proj.customPageUrl && proj.customPageUrl.trim()) ? proj.customPageUrl.trim() : ('case-study.html?id=' + projectId);
            const isEn = (typeof currentLang !== 'undefined' && currentLang === 'en');
            const fullBtn = document.createElement('a');
            fullBtn.href = targetHref;
            fullBtn.className = 'btn btn-primary btn-sm modal-dedicated-cs-btn';
            fullBtn.innerHTML = `<i class="fa-solid fa-up-right-and-down-left-from-center"></i> <span>${isEn ? 'Open Full Case Study Page' : 'Mở Trang Riêng Dự Án'}</span>`;
            actionsBar.insertBefore(fullBtn, actionsBar.firstChild);
          }
        };
      }

        initHeroCarousel();
        };
      }

      
      // 7. Instant Hover / Touch Link Prefetching for Multi-Page Navigation
      const prefetchedUrls = new Set();
      function initSmartLinkPrefetch() {
        const triggerPrefetch = (e) => {
          const a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
          if (!a) return;
          const href = (a.getAttribute('href') || '').trim();
          if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('http') || href.endsWith('.pdf')) return;
          if (prefetchedUrls.has(href)) return;
          prefetchedUrls.add(href);
          const link = document.createElement('link');
          link.rel = 'prefetch';
          link.href = href;
          document.head.appendChild(link);
        };
        document.addEventListener('mouseover', triggerPrefetch, { passive: true });
        document.addEventListener('touchstart', triggerPrefetch, { passive: true });
      }

      // 8. Eric AI Agent Concierge (Witty Conversational NLU + Optional Live Gemini LLM)
      function pickRandom(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
      }

      // Word-boundary matcher safe for Vietnamese UTF-8 (prevents "đẹp trai" matching "ai"!)
      function matchWords(text, patterns) {
        return patterns.some(pat => {
          const re = new RegExp('(^|[^a-zA-Z0-9À-ỹ])(' + pat + ')($|[^a-zA-Z0-9À-ỹ])', 'i');
          return re.test(text);
        });
      }

      function buildEricAiReply(queryRaw) {
        const isEn = (typeof currentLang !== 'undefined' && currentLang === 'en');
        const rawTrim = (queryRaw || '').trim();
        const q = rawTrim.toLowerCase();
        const p = (typeof portfolioData !== 'undefined' && portfolioData && portfolioData.profile) || {};
        const ab = (typeof portfolioData !== 'undefined' && portfolioData && portfolioData.about) || {};
        const aiCfg = (typeof portfolioData !== 'undefined' && portfolioData && portfolioData.aiConcierge) || {};
        const c = p.contact || {};
        const phone = c.phone || '0934 454 099';
        const email = c.email || 'contact@dominhtri.id.vn';

        // 1. Fun / Playful: Looks & Compliments ("đẹp trai không", "ngầu", "xinh", "dễ thương", "handsome")
        if (matchWords(q, ['đẹp trai', 'dep trai', 'xinh', 'ngầu', 'dễ thương', 'cute', 'visual', 'phong độ', 'cao mét', 'bảnh', 'handsome', 'good looking', 'cool guy'])) {
          return {
            html: isEn
              ? pickRandom([
                  'Easily a solid <strong>9.5/10</strong> — matching his exact TikTok project grade! 😎 Even sharper when he’s holding a mic on stage as a bilingual MC!',
                  'Clean and sharp — just like the UI of <code>dominhtri.id.vn</code>! 😄 Want to verify his stage presence in real event photos?'
                ])
              : pickRandom([
                  'Đẹp trai cỡ <strong>9.5/10</strong> — bằng đúng điểm tổng kết đồ án kênh TikTok 120K+ views luôn nha! 😎 Mà bật mí là lúc Trí cầm mic MC hay đứng sân khấu Pitching khởi nghiệp còn sáng sân khấu gấp đôi nữa đó!',
                  'Giao diện uy tín, sáng sủa y hệt cái web <code>dominhtri.id.vn</code> này luôn bạn ơi! 😄 Vừa điềm đạm chất Quản trị Kinh doanh BTEC, vừa năng động chất Marketing nha!',
                  'Chấm sương sương 10 điểm thần thái (không có nhưng)! ✨ Bạn lướt thử bộ ảnh sự kiện ngoài Trang chủ hoặc mục Kinh nghiệm kiểm chứng liền tay nhé!'
                ]),
            actions: [
              { label: isEn ? 'See Event Photos' : 'Xem Kinh nghiệm & Sự kiện', href: 'experience.html', icon: 'fa-solid fa-camera' }
            ]
          };
        }

        // 2. Fun / Playful: Relationship / Crush / Single ("người yêu", "ny", "crush", "bồ", "ế", "vợ")
        if (matchWords(q, ['người yêu', 'nguoi yeu', 'có ny', 'crush', 'có bồ', 'bạn gái', 'độc thân', 'đang ế', 'cưới', 'lấy vợ', 'thả thính', 'yêu trí', 'thích trí', 'girlfriend', 'single', 'dating'])) {
          return {
            html: isEn
              ? pickRandom([
                  'Right now Minh Tri’s biggest crush is <strong>Digital Marketing</strong> and <strong>AI Agents</strong>! 😂 His calendar is 100% open for coffee chats and project collaborations though!',
                  'Currently in a committed relationship with KPIs and deadlines! 💘 Always happy to connect and make new friends!'
                ])
              : pickRandom([
                  'Hiện tại crush lớn nhất của Trí là <strong>Marketing thực chiến</strong> và <strong>AI Agent</strong> thôi nha! 😂 Còn lịch hẹn cà phê trao đổi dự án hay kết bạn thì luôn bật đèn xanh 24/7 nè!',
                  'Trái tim đang bận chạy KPI với tối ưu chiến dịch IMC rồi bạn ơi! 💘 Nhưng nhắn Zalo làm quen hay rủ làm dự án chung là Trí bắt máy liền nha!'
                ]),
            actions: [
              { label: isEn ? 'Say Hi on Contact' : 'Nhắn làm quen ngay', href: 'contact.html', icon: 'fa-solid fa-heart' }
            ]
          };
        }

        // 3. Fun / Playful: Food / Coffee / Daily life ("ăn cơm", "trà sữa", "cà phê", "đang làm gì", "khỏe không", "ngủ chưa")
        if (matchWords(q, ['ăn cơm', 'an com', 'ăn gì', 'đói bụng', 'trà sữa', 'cà phê', 'cafe', 'uống nước', 'đi nhậu', 'khỏe không', 'khoe khong', 'đang làm gì', 'ngủ chưa', 'thức khuya', 'mệt không', 'how are you', 'what are you doing', 'coffee'])) {
          return {
            html: isEn
              ? pickRandom([
                  'Running on 100% <strong>Danang salted coffee</strong> and clean JSON data — feeling great! ☕ How’s your day going?',
                  'On duty 24/7 right here on <code>dominhtri.id.vn</code>! 😄 Fancy grabbing a coffee with Minh Tri in Danang sometime?'
                ])
              : pickRandom([
                  'Mình chạy bằng năng lượng <strong>cà phê muối Đà Nẵng</strong> pha thêm tô mì Quảng nên lúc nào cũng full 200% pin! ☕🍜 Còn bạn hôm nay ăn uống gì chưa đó?',
                  'Đang trực tổng đài <code>dominhtri.id.vn</code> chờ tám chuyện với bạn nè! 😄 Nào rảnh ghé Đà Nẵng mời chính chủ Minh Trí ly cà phê giao lưu nha!'
                ]),
            actions: []
          };
        }

        // 4. Fun / Playful: Laughs, Teasing, Jokes, Praise ("haha", "xạo", "điêu", "chém gió", "lầy", "mặn", "giỏi quá", "kể chuyện", "buồn", "chán")
        if (/haha|hihi|kaka|hehe|:v|:d|=\)\)|:\)\)/.test(q) || matchWords(q, ['xạo', 'điêu', 'chém gió', 'nổ', 'lầy', 'mặn', 'hài', 'vui tính', 'kể chuyện', 'hát nghe', 'buồn quá', 'chán quá', 'giỏi quá', 'đỉnh quá', 'xịn quá', 'tuyệt vời', 'joke', 'funny', 'awesome'])) {
          return {
            html: isEn
              ? pickRandom([
                  'Haha glad I could make you smile! 😆 Humor is creative, but every KPI and certificate on this site is <strong>100% verified</strong>!',
                  'Good vibes only! ✨ Ask me anything else — casual or professional, I’m all ears!'
                ])
              : pickRandom([
                  'Haha dân Marketing mà bạn, nói chuyện phải mặn mòi tí mới cuốn chứ! 😆 Cơ mà bật mí là độ vui tính thì 10 điểm, mà số liệu KPI với bằng khen trên web là <strong>người thật việc thật 100%</strong> nha!',
                  'Cười tươi thế này là hợp vía với năng lượng tích cực của Minh Trí rồi đó! 😄 Đố bạn kiếm thêm được câu nào làm khó được mình nữa nè!'
                ]),
            actions: []
          };
        }

        // 5. Personal Trivia: Age, Birthday, Hometown, Hobbies, Personality ("bao nhiêu tuổi", "sinh năm", "quê", "ở đâu", "sở thích", "tính cách", "mbti")
        if (matchWords(q, ['bao nhiêu tuổi', 'mấy tuổi', 'sinh năm', 'ngày sinh', 'cung gì', 'quê ở đâu', 'quê quán', 'sống ở đâu', 'ở đâu', 'đà nẵng', 'sở thích', 'thích gì', 'tính cách', 'mbti', 'ngoài đời', 'age', 'birthday', 'hobby', 'hobbies', 'where do you live'])) {
          return {
            html: isEn
              ? 'Fun facts about <strong>Minh Tri (Eric)</strong>: Based in <strong>Danang, Vietnam</strong> 🌊. Outside of Business & AI, he loves holding the stage mic as an MC, learning English & Chinese, organizing student club events at BBE, and exploring new tech tools!'
              : 'Bật mí góc đời thường của <strong>Minh Trí (Eric)</strong> nè: Hiện Trí đang sống & học tập tại <strong>Đà Nẵng</strong> 🌊. Ngoài giờ làm dự án, Trí cực mê cầm mic dẫn chương trình (MC), chinh phục ngoại ngữ <strong>Anh - Trung</strong>, đọc sách kinh doanh và cháy hết mình cùng anh em CLB BBE trong các sự kiện sinh viên!',
            actions: [
              { label: isEn ? 'More About Tri' : 'Khám phá trang Về tôi', href: 'about.html', icon: 'fa-solid fa-user' }
            ]
          };
        }

        // 6. Greetings & Bot Identity ("hi", "hello", "chào", "alo", "ê", "bạn là ai", "ai tạo ra")
        if (matchWords(q, ['hi', 'hello', 'hey', 'alo', 'chào', 'xin chào', 'hú', 'ê', 'ơi', 'bạn là ai', 'mày là ai', 'em là ai', 'ai tạo ra', 'bot à', 'who are you'])) {
          return {
            html: isEn
              ? 'Hey there! 👋 I’m <strong>Eric AI</strong> — Minh Tri’s digital twin! You can grill me with tough HR interview questions OR just chat casually for fun. What’s on your mind?'
              : 'Chào đằng ấy nha! 👋 Mình là <strong>Eric AI</strong> — trợ lý số kiêm "người phát ngôn" vui tính của Đỗ Minh Trí đây! Bạn muốn hỏi công việc nghiêm túc hay hỏi chuyện lan man chơi chơi mình đều tiếp chiêu hết nè!',
            actions: []
          };
        }

        // 7. Tough HR Curveballs: Salary, Weaknesses, Overtime, Why Hire ("lương", "điểm yếu", "áp lực", "tại sao chọn")
        if (matchWords(q, ['lương', 'mức lương', 'thu nhập', 'deal lương', 'điểm yếu', 'nhược điểm', 'áp lực', 'tăng ca', 'ot', 'tại sao chọn', 'salary', 'weakness', 'overtime', 'why hire'])) {
          return {
            html: isEn
              ? 'Great HR question! 💼 Minh Tri prioritizes <strong>real-world impact, measurable KPIs, and fast team synergy</strong> (compensation is flexible per company standards and role scope). As for a tiny "weakness": he sometimes gets too absorbed automating workflows late at night until everything runs smoothly! 😉'
              : 'Câu hỏi chuẩn bài phỏng vấn luôn! 💼 Với Minh Trí, ưu tiên số 1 hiện tại là <strong>môi trường thực chiến tạo ra giá trị thật & KPI đo lường được</strong> (mức thu nhập/hỗ trợ linh hoạt theo quy chuẩn doanh nghiệp). Còn "điểm yếu" nho nhỏ là đôi khi hơi cầu toàn, đã bắt tay làm dự án hay vọc AI là cuốn tới khi mượt mới chịu nghỉ! 😉',
            actions: [
              { label: isEn ? 'Book an Interview' : 'Liên hệ trao đổi trực tiếp', href: 'contact.html', icon: 'fa-solid fa-handshake' }
            ]
          };
        }

        // 8. Bilingual / MC / Languages ("tiếng anh", "tiếng trung", "ngoại ngữ", "mc", "thuyết trình")
        if (matchWords(q, ['tiếng anh', 'tiếng trung', 'song ngữ', 'ngoại ngữ', 'mc', 'dẫn chương trình', 'thuyết trình', 'pitching', 'english', 'chinese', 'mandarin', 'speaking'])) {
          return {
            html: isEn
              ? 'Minh Tri hosts university & startup events and communicates bilingually (<strong>English & Chinese</strong>), backed by confident stage presence and startup pitching experience (Runner-Up at Barefoot Startup S3)!'
              : 'Minh Trí có thế mạnh nổi bật về <strong>MC sự kiện, Thuyết trình gọi vốn (Pitching)</strong> và giao tiếp ngoại ngữ <strong>Anh – Trung</strong> tự tin, từng trực tiếp bảo vệ dự án đạt Á Quân Khởi Nghiệp cấp thành phố & trường!',
            actions: [
              { label: isEn ? 'Skills & Languages' : 'Xem Kỹ năng & Học vấn', href: 'about.html', icon: 'fa-solid fa-microphone-lines' }
            ]
          };
        }

        // 9. Experience & Club Leadership ("kinh nghiệm", "lãnh đạo", "bbe", "phó chủ tịch", "hoạt động", "clb")
        if (matchWords(q, ['kinh nghiệm', 'đi làm', 'thực tập', 'lãnh đạo', 'phó chủ tịch', 'bbe', 'pegasus', 'câu lạc bộ', 'clb', 'hoạt động', 'sự kiện', 'tình nguyện', 'experience', 'leadership', 'club'])) {
          return {
            html: isEn
              ? 'Minh Tri serves as <strong>Vice President of BBE Pegasus Chapter</strong>, leading cross-functional student teams, standardizing RACI workflows, and coordinating major university events & community initiatives!'
              : 'Minh Trí đảm nhận vai trò <strong>Phó Chủ tịch CLB BBE Pegasus Chapter</strong>, trực tiếp điều phối nhân sự theo mô hình RACI, dẫn dắt các team dự án Marketing và vận hành hậu cần nhiều sự kiện lớn tại BTEC FPT!',
            actions: [
              { label: isEn ? 'View Timeline' : 'Xem Kinh nghiệm & Hoạt động', href: 'experience.html', icon: 'fa-solid fa-briefcase' }
            ]
          };
        }

        // 10. AI Agent workflows (STRICT word boundaries so "đẹp trai" / "phải" / "mai" NEVER trigger this!)
        if (matchWords(q, ['ai', 'ai agent', 'agent', 'antigravity', 'tự động hóa', 'automation', 'llm', 'chatgpt', 'gemini', 'workflow', 'công cụ', 'tool'])) {
          const customPitch = aiCfg.pitch && (aiCfg.pitch[isEn ? 'en' : 'vi'] || aiCfg.pitch.vi);
          const text = customPitch || (isEn
            ? 'Minh Tri applies <strong>AI Agents (Google Antigravity, LLM Workflows)</strong> directly into Business & Marketing: building Git-based CMS systems, automating market research, accelerating SEO content matrices, and optimizing campaign workflows up to 5x faster.'
            : 'Minh Trí ứng dụng thực chiến <strong>AI Agent (Google Antigravity, Agentic Workflow)</strong> vào Quản trị & Marketing: tự động hóa nghiên cứu insight, tăng tốc xây dựng hệ thống Web/CMS kết nối GitHub, tối ưu ma trận nội dung IMC & SEO nhanh gấp 5 lần.');
          return {
            html: text,
            actions: [
              { label: isEn ? 'About & Tool Stack' : 'Xem Kỹ năng & Bộ công cụ', href: 'about.html', icon: 'fa-solid fa-robot' },
              { label: isEn ? 'Featured Projects' : 'Xem Dự án thực tế', href: 'projects.html', icon: 'fa-solid fa-layer-group' }
            ]
          };
        }

        // 11. Projects / Case Studies / KPIs / TikTok / SEO
        if (matchWords(q, ['dự án', 'project', 'projects', 'case study', 'case', 'kpi', 'tiktok', 'video', 'reels', 'seo', 'imc', 'fanpage', 'thực chiến', 'marketing'])) {
          const projCount = (portfolioData && Array.isArray(portfolioData.projects)) ? portfolioData.projects.length : 3;
          const text = isEn
            ? `Minh Tri has led <strong>${projCount}+ hands-on Marketing Case Studies</strong> as Team Leader:<ul><li><strong>TikTok Viral Channel:</strong> 120K+ organic views, 45K+ top clip (Grade 9.5/10).</li><li><strong>SEO & Content Strategy:</strong> 150+ target keywords, +250% organic clicks.</li><li><strong>Brand IMC Campaign:</strong> +180% Fanpage engagement, 100% on-time KPIs.</li></ul>`
            : `Minh Trí trực tiếp dẫn dắt <strong>${projCount}+ dự án thực chiến</strong> vai trò Trưởng nhóm:<ul><li><strong>Kênh TikTok Viral:</strong> 120.000+ lượt xem tự nhiên, clip xu hướng 45K+ views (Điểm 9.5/10).</li><li><strong>Chiến dịch SEO Website:</strong> 150+ từ khóa mục tiêu, tăng +250% lượt nhấp tự nhiên.</li><li><strong>Chiến dịch IMC Thương hiệu:</strong> Tăng +180% tương tác Fanpage, hoàn thành 100% KPI.</li></ul>`;
          return {
            html: text,
            actions: [
              { label: isEn ? 'Open Case Studies' : 'Mở trang Dự án', href: 'projects.html', icon: 'fa-solid fa-arrow-up-right-from-square' }
            ]
          };
        }

        // 12. Awards / Honors / Education / Certificates
        if (matchWords(q, ['giải thưởng', 'award', 'awards', 'thành tích', 'chứng chỉ', 'bằng khen', 'mos', 'excel', 'học vấn', 'btec', 'polyschool', 'trường', 'xuất sắc', 'khởi nghiệp'])) {
          const text = isEn
            ? 'Key academic credentials & national startup honors:<ul><li><strong>Runner-Up (Top 2 Finalist):</strong> Barefoot Startup Season 3 (DNES & BTEC).</li><li><strong>Top 35 Nationwide:</strong> FPT Biz Talent 2025 Semi-finalist.</li><li><strong>High Distinction Graduate</strong> in Digital Marketing & current BTEC HND Business Administration student + <strong>MOS Excel Certified</strong>.</li></ul>'
            : 'Thành tích học thuật & khởi nghiệp nổi bật của Minh Trí:<ul><li><strong>Á Quân (Top 2 Chung kết):</strong> Chân Trần Khởi Nghiệp Mùa 3 (DNES & BTEC).</li><li><strong>Top 35 Toàn quốc:</strong> Bán kết FPT Biz Talent 2025.</li><li><strong>Tốt nghiệp Xuất Sắc</strong> Digital Marketing, sinh viên Quản trị Kinh doanh chuẩn Anh Quốc BTEC FPT & chứng chỉ quốc tế <strong>MOS Excel</strong>.</li></ul>';
          return {
            html: text,
            actions: [
              { label: isEn ? 'Verified Certificates' : 'Xem Bằng gốc & Giải thưởng', href: 'awards.html', icon: 'fa-solid fa-trophy' }
            ]
          };
        }

        // 13. Core Strengths explicit query
        if (matchWords(q, ['điểm mạnh', 'thế mạnh', 'năng lực', 'kỹ năng', 'core strengths', 'strengths', 'skills'])) {
          const strs = (ab && Array.isArray(ab.strengths) && ab.strengths.length >= 3) ? ab.strengths : null;
          const s1 = strs ? (strs[0].title[isEn ? 'en' : 'vi'] || strs[0].title.vi) : (isEn ? 'AI Agent Orchestration' : 'Tư duy Chiến lược & AI Agent');
          const s2 = strs ? (strs[1].title[isEn ? 'en' : 'vi'] || strs[1].title.vi) : (isEn ? 'Data-driven Marketing' : 'Marketing Thực chiến & Data');
          const s3 = strs ? (strs[2].title[isEn ? 'en' : 'vi'] || strs[2].title.vi) : (isEn ? 'Bilingual MC & Pitching' : 'Thuyết trình & MC Song ngữ');
          return {
            html: isEn
              ? `<strong>Do Minh Tri (Eric Do)</strong> combines 3 core strengths:<br>1️⃣ <strong>${s1}</strong><br>2️⃣ <strong>${s2}</strong><br>3️⃣ <strong>${s3}</strong>`
              : `<strong>Đỗ Minh Trí (Eric Do)</strong> hội tụ 3 điểm mạnh cốt lõi:<br>1️⃣ <strong>${s1}</strong><br>2️⃣ <strong>${s2}</strong><br>3️⃣ <strong>${s3}</strong>`,
            actions: [
              { label: isEn ? 'Explore Skills' : 'Chi tiết Kỹ năng', href: 'about.html', icon: 'fa-solid fa-bolt' }
            ]
          };
        }

        // 14. CV / Contact / Phone / Zalo / QR
        if (matchWords(q, ['cv', 'resume', 'liên hệ', 'contact', 'tuyển dụng', 'phỏng vấn', 'hire', 'sđt', 'số điện thoại', 'phone', 'zalo', 'email', 'qr', 'danh bạ'])) {
          const text = isEn
            ? `Ready for Marketing, Business Development, and AI Agent roles in Danang or Remote!<br>• <strong>Email:</strong> ${email}<br>• <strong>Phone / Zalo:</strong> ${phone}`
            : `Minh Trí sẵn sàng cho cơ hội Thực tập / Cộng tác Marketing, Phát triển Kinh doanh & AI Agent!<br>• <strong>Email:</strong> ${email}<br>• <strong>SĐT / Zalo:</strong> ${phone}`;
          return {
            html: text,
            actions: [
              { label: isEn ? 'Preview CV PDF' : 'Xem CV PDF', action: 'cv', icon: 'fa-solid fa-file-pdf' },
              { label: isEn ? 'QR vCard' : 'Mã QR / vCard', action: 'qr', icon: 'fa-solid fa-qrcode' },
              { label: isEn ? 'Contact Form' : 'Gửi lời nhắn', href: 'contact.html', icon: 'fa-solid fa-paper-plane' }
            ]
          };
        }

        // 15. Natural, Witty Conversational Catch-All (when user asks random off-script questions!)
        const safeEcho = rawTrim.length > 42 ? rawTrim.slice(0, 42) + '...' : rawTrim;
        return {
          html: isEn
            ? pickRandom([
                `Haha "${safeEcho.replace(/</g, '&lt;')}" — now that’s an unexpected question! 😄 I’m Tri’s portfolio assistant so I know all his secrets about Marketing, AI, hobbies, and Danang coffee, or you can ping Tri directly on Zalo to chat more!`,
                `Ooh good one! 🤔 I haven’t been briefed on that exact secret yet — try asking me if Tri is single, handsome, what he eats in Danang, or check out his Case Studies & Resume!`
              ])
            : pickRandom([
                `Haha câu <em>"${safeEcho.replace(/</g, '&lt;')}"</em> này xoáy nha! 😄 Ca này hơi vượt giáo trình hồ sơ một xíu — bạn thử hỏi mình về độ đẹp trai, crush, sở thích, cà phê Đà Nẵng, lương bổng hay dự án của Trí xem, hoặc nhắn Zalo hỏi thẳng chính chủ luôn nè!`,
                `Ồ câu hỏi thú vị thật sự! 🤔 Vụ này chắc phải để chính chủ Đỗ Minh Trí trực tiếp bật mí mới chuẩn bài! Trong lúc chờ bạn có thể hỏi chơi chơi về tính cách, tuổi tác, tài lẻ MC hay xem nhanh CV của Trí nha!`
              ]),
          actions: [
            { label: isEn ? 'Chat on Zalo' : 'Nhắn Zalo hỏi Trí liền', href: `https://zalo.me/${(c.zalo || phone).replace(/\s+/g, '')}`, external: true, icon: 'fa-solid fa-comment-dots' },
            { label: isEn ? 'Featured Projects' : 'Xem Dự án', href: 'projects.html', icon: 'fa-solid fa-layer-group' }
          ]
        };
      }

      async function fetchLiveGeminiReply(userText, chatHistory) {
        const aiCfg = (typeof portfolioData !== 'undefined' && portfolioData && portfolioData.aiConcierge) || {};
        function decodeObfKey(str) {
          const s = (str || '').trim();
          if (!s) return '';
          if (!s.startsWith('obf:v1:')) return s;
          try {
            const raw = atob(s.slice(7));
            const salt = 'dmt_portfolio_2026';
            let out = '';
            for (let i = 0; i < raw.length; i++) {
              out += String.fromCharCode(raw.charCodeAt(i) ^ salt.charCodeAt(i % salt.length));
            }
            return out;
          } catch (e) { return ''; }
        }
        const proxyUrl = (aiCfg.proxyUrl || '').trim();
        const apiKey = decodeObfKey(aiCfg.geminiKeyEncoded || aiCfg.geminiApiKey || '');
        if (!apiKey && !proxyUrl) return null;
        try {
          const isEn = (typeof currentLang !== 'undefined' && currentLang === 'en');
          const p = (portfolioData && portfolioData.profile) || {};
          const sysPrompt = `Bạn là Eric AI — trợ lý ảo thông minh, duyên dáng, hài hước vừa phải và chuyên nghiệp trên website portfolio dominhtri.id.vn của Đỗ Minh Trí (Eric Do, sinh viên Quản trị Kinh doanh BTEC FPT Đà Nẵng, Tốt nghiệp Xuất Sắc Digital Marketing, Á Quân Chân Trần Khởi Nghiệp Mùa 3, Top 35 FPT Biz Talent, Phó Chủ tịch CLB BBE Pegasus Chapter, SĐT/Zalo: 0934 454 099, Email: contact@dominhtri.id.vn). Nếu khách hỏi vui/lan man đời thường (như khen đẹp trai, hỏi ăn cơm chưa, người yêu, trêu đùa...), hãy đối đáp thật tự nhiên, hóm hỉnh, thân thiện bằng ${isEn ? 'tiếng Anh' : 'tiếng Việt'} trong 2-3 câu ngắn gọn. Nếu khách hỏi công việc/kỹ năng/dự án, hãy trả lời súc tích dựa trên hồ sơ thật.`;
          const contents = [
            ...chatHistory.slice(-6),
            { role: 'user', parts: [{ text: userText }] }
          ];
          const endpoint = proxyUrl || `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
          const res = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: sysPrompt }] },
              contents,
              generationConfig: { maxOutputTokens: 260, temperature: 0.8 }
            })
          });
          if (!res.ok) return null;
          const json = await res.json();
          const replyText = json && json.candidates && json.candidates[0] && json.candidates[0].content && json.candidates[0].content.parts && json.candidates[0].content.parts[0] && json.candidates[0].content.parts[0].text;
          if (!replyText) return null;
          return replyText.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
        } catch (e) {
          return null;
        }
      }

      window.syncEricAiVisibility = function () {
        const aiCfg = (typeof portfolioData !== 'undefined' && portfolioData && portfolioData.aiConcierge) || {};
        const enabled = aiCfg.enabled !== false;
        const launcher = document.getElementById('eric-ai-launcher');
        const panel = document.getElementById('eric-ai-panel');
        if (launcher) launcher.style.display = enabled ? '' : 'none';
        if (!enabled && panel) {
          panel.classList.remove('active');
          document.body.classList.remove('eric-ai-open');
        }
      };

      function initEricAiConcierge() {
        if (document.getElementById('eric-ai-launcher')) return;
        const isEn = () => (typeof currentLang !== 'undefined' && currentLang === 'en');
        const geminiHistory = [];

        const launcher = document.createElement('button');
        launcher.type = 'button';
        launcher.id = 'eric-ai-launcher';
        launcher.className = 'eric-ai-launcher';
        launcher.setAttribute('aria-label', 'Eric AI Concierge');
        launcher.innerHTML = `
          <span class="eric-ai-sparkle"><i class="fa-solid fa-wand-magic-sparkles"></i></span>
          <span id="eric-ai-launcher-label">${isEn() ? 'Ask Eric AI' : 'Hỏi Eric AI'}</span>
        `;

        const panel = document.createElement('aside');
        panel.id = 'eric-ai-panel';
        panel.className = 'eric-ai-panel';
        panel.setAttribute('aria-label', 'Trợ lý AI Đỗ Minh Trí');
        panel.innerHTML = `
          <div class="eric-ai-head">
            <div class="eric-ai-head-info">
              <img src="avatar.jpg" alt="Eric AI" class="eric-ai-avatar" onerror="this.src='CV.png'">
              <div>
                <h4 class="eric-ai-head-title">Eric AI Concierge <i class="fa-solid fa-circle-check" style="color:#38BDF8;font-size:0.76rem;"></i></h4>
                <div class="eric-ai-head-sub"><span class="live-status-dot" style="width:7px;height:7px;"></span> <span id="eric-ai-sub-label">${isEn() ? 'Chat work or casual fun!' : 'Hỏi công việc hay tám vui đều được!'}</span></div>
              </div>
            </div>
            <button type="button" class="eric-ai-close" id="eric-ai-close" aria-label="Đóng"><i class="fa-solid fa-xmark"></i></button>
          </div>
          <div class="eric-ai-messages" id="eric-ai-messages"></div>
          <div class="eric-ai-chips" id="eric-ai-chips"></div>
          <form class="eric-ai-form" id="eric-ai-form">
            <input type="text" class="eric-ai-input" id="eric-ai-input" autocomplete="off" placeholder="${isEn() ? 'Ask anything (work or fun)...' : 'Hỏi bất cứ điều gì (công việc hoặc vui vẻ)...'}">
            <button type="submit" class="eric-ai-send" aria-label="Gửi"><i class="fa-solid fa-paper-plane"></i></button>
          </form>
        `;

        document.body.appendChild(launcher);
        document.body.appendChild(panel);

        const msgBox = document.getElementById('eric-ai-messages');
        const chipsBox = document.getElementById('eric-ai-chips');
        const inputEl = document.getElementById('eric-ai-input');

        function appendBotMessage(htmlText, actions) {
          const div = document.createElement('div');
          div.className = 'ai-msg ai-msg-bot';
          let actHtml = '';
          if (Array.isArray(actions) && actions.length > 0) {
            actHtml = '<div class="ai-msg-actions">' + actions.map(a => {
              if (a.action === 'cv') {
                return `<button type="button" class="ai-msg-btn" onclick="openCvPreviewModal()"><i class="${a.icon}"></i> ${a.label}</button>`;
              }
              if (a.action === 'qr') {
                return `<button type="button" class="ai-msg-btn" onclick="openBusinessCardModal()"><i class="${a.icon}"></i> ${a.label}</button>`;
              }
              const extAttrs = a.external ? ' target="_blank" rel="noopener noreferrer"' : '';
              return `<a href="${a.href}" class="ai-msg-btn"${extAttrs}><i class="${a.icon}"></i> ${a.label}</a>`;
            }).join('') + '</div>';
          }
          div.innerHTML = `<div>${htmlText}</div>${actHtml}`;
          msgBox.appendChild(div);
          msgBox.scrollTop = msgBox.scrollHeight;
        }

        function renderChipsAndGreeting(resetMessages) {
          const en = isEn();
          const lbl = document.getElementById('eric-ai-launcher-label');
          if (lbl) lbl.textContent = en ? 'Ask Eric AI' : 'Hỏi Eric AI';
          const sub = document.getElementById('eric-ai-sub-label');
          if (sub) sub.textContent = en ? 'Chat work or casual fun!' : 'Hỏi công việc hay tám vui đều được!';
          if (inputEl) inputEl.placeholder = en ? 'Ask anything (work or fun)...' : 'Hỏi bất cứ điều gì (công việc hoặc vui vẻ)...';

          const prompts = en
            ? [
                ['🎯 Core Strengths', 'Core strengths of Minh Tri?'],
                ['🚀 Projects & KPIs', 'Key Marketing projects and KPIs?'],
                ['😎 Is Tri handsome?', 'Is Minh Tri handsome?'],
                ['📄 Resume & Contact', 'View CV PDF and contact info']
              ]
            : [
                ['🎯 3 Điểm mạnh', 'Điểm mạnh cốt lõi của Minh Trí là gì?'],
                ['🚀 Dự án & KPI', 'Các dự án Marketing và KPI nổi bật?'],
                ['😎 Trí đẹp trai không?', 'Trí có đẹp trai không?'],
                ['📄 Xem CV & Liên hệ', 'Xem CV PDF và thông tin liên hệ phỏng vấn']
              ];

          chipsBox.innerHTML = prompts.map(([tag, fullQ]) =>
            `<button type="button" class="eric-ai-chip" data-q="${fullQ.replace(/"/g, '&quot;')}">${tag}</button>`
          ).join('');

          chipsBox.querySelectorAll('.eric-ai-chip').forEach(btn => {
            btn.addEventListener('click', () => handleUserAsk(btn.getAttribute('data-q')));
          });

          if (resetMessages) {
            msgBox.innerHTML = '';
            const aiCfg = (typeof portfolioData !== 'undefined' && portfolioData && portfolioData.aiConcierge) || {};
            const customWelcome = aiCfg.welcome && (aiCfg.welcome[en ? 'en' : 'vi'] || aiCfg.welcome.vi);
            const welcomeText = customWelcome || (en
              ? 'Hi! 👋 I’m <strong>Eric AI</strong>. Ask me about Minh Tri’s Marketing KPIs, AI workflows, Resume — or ask something fun & casual!'
              : 'Xin chào! 👋 Mình là <strong>Eric AI</strong> — trợ lý của Đỗ Minh Trí. Bạn muốn xem nhanh KPI dự án, CV PDF hay hỏi lan man vui vẻ gì mình cũng cân tất nha!');
            appendBotMessage(welcomeText, []);
          }
        }

        async function handleUserAsk(text) {
          const clean = (text || '').trim();
          if (!clean) return;
          const uDiv = document.createElement('div');
          uDiv.className = 'ai-msg ai-msg-user';
          uDiv.textContent = clean;
          msgBox.appendChild(uDiv);
          if (inputEl) inputEl.value = '';

          // Show subtle typing indicator
          const typingDiv = document.createElement('div');
          typingDiv.className = 'ai-msg ai-msg-bot';
          typingDiv.innerHTML = '<div class="ai-typing-dots"><span></span><span></span><span></span></div>';
          msgBox.appendChild(typingDiv);
          msgBox.scrollTop = msgBox.scrollHeight;

          // Try live Gemini LLM first if configured in Admin CMS, otherwise use witty built-in NLU
          const liveLlmHtml = await fetchLiveGeminiReply(clean, geminiHistory);
          if (liveLlmHtml) {
            if (typingDiv.parentNode) typingDiv.parentNode.removeChild(typingDiv);
            geminiHistory.push({ role: 'user', parts: [{ text: clean }] });
            geminiHistory.push({ role: 'model', parts: [{ text: liveLlmHtml.replace(/<[^>]+>/g, '') }] });
            appendBotMessage(liveLlmHtml, []);
            return;
          }

          setTimeout(() => {
            if (typingDiv.parentNode) typingDiv.parentNode.removeChild(typingDiv);
            const reply = buildEricAiReply(clean);
            appendBotMessage(reply.html, reply.actions);
          }, 260);
        }

        launcher.addEventListener('click', () => {
          const isOpen = panel.classList.toggle('active');
          document.body.classList.toggle('eric-ai-open', isOpen);
          if (isOpen && msgBox.children.length === 0) {
            renderChipsAndGreeting(true);
          }
          if (typeof trackPortfolioEvent === 'function') trackPortfolioEvent('toggle_eric_ai');
        });

        document.getElementById('eric-ai-close').addEventListener('click', () => {
          panel.classList.remove('active');
          document.body.classList.remove('eric-ai-open');
        });

        document.getElementById('eric-ai-form').addEventListener('submit', (e) => {
          e.preventDefault();
          handleUserAsk(inputEl.value);
        });

        document.addEventListener('keydown', (e) => {
          if (e.key === 'Escape') {
            panel.classList.remove('active');
            document.body.classList.remove('eric-ai-open');
          }
        });

        document.querySelectorAll('.lang-btn').forEach(btn => {
          btn.addEventListener('click', () => setTimeout(() => renderChipsAndGreeting(true), 80));
        });

        renderChipsAndGreeting(true);
        window.syncEricAiVisibility();
      }

      
      // 9. Mobile Horizontal Swipe Indicators (Awards & Activities Carousels)
      function attachSwipeIndicator(gridId) {
        const grid = document.getElementById(gridId);
        if (!grid) return;
        let bar = document.getElementById(gridId + '-swipe-bar');
        const cards = Array.from(grid.children).filter(el => el.tagName === 'ARTICLE' || el.classList.contains('activity-card') || el.classList.contains('award-bento-card') || el.classList.contains('testi-card'));
        if (cards.length <= 1) {
          if (bar) bar.style.display = 'none';
          return;
        }
        if (!bar) {
          bar = document.createElement('div');
          bar.id = gridId + '-swipe-bar';
          bar.className = 'mobile-swipe-indicator';
          grid.insertAdjacentElement('afterend', bar);
        }
        const isEn = (typeof currentLang !== 'undefined' && currentLang === 'en');
        bar.innerHTML = `
          <div class="swipe-dots-row">
            ${cards.map((_, i) => `<button type="button" class="swipe-dot ${i === 0 ? 'active' : ''}" data-idx="${i}" aria-label="Slide ${i + 1}"></button>`).join('')}
          </div>
          <span class="swipe-hint-text"><span>${isEn ? 'Swipe for more' : 'Vuốt ngang xem tiếp'}</span> <i class="fa-solid fa-arrow-right-long"></i></span>
        `;
        const dots = bar.querySelectorAll('.swipe-dot');
        dots.forEach(d => {
          d.addEventListener('click', () => {
            const idx = Number(d.getAttribute('data-idx')) || 0;
            if (cards[idx]) cards[idx].scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
          });
        });
        if (!grid.dataset.swipeBound) {
          grid.dataset.swipeBound = 'true';
          grid.addEventListener('scroll', () => {
            const scrollLeft = grid.scrollLeft;
            const cardW = (cards[0] && cards[0].offsetWidth) || 280;
            const activeIdx = Math.min(cards.length - 1, Math.max(0, Math.round(scrollLeft / (cardW + 12))));
            bar.querySelectorAll('.swipe-dot').forEach((d, idx) => d.classList.toggle('active', idx === activeIdx));
          }, { passive: true });
        }
      }

      function refreshAllSwipeIndicators() {
        setTimeout(() => {
          attachSwipeIndicator('certificates-grid');
          attachSwipeIndicator('activities-grid');
          attachSwipeIndicator('testimonials-grid');
        }, 180);
      }

      // 10. Spotlight Command Palette (Ctrl + K / Cmd + K & Navbar Search Button)
      function initCommandPalette() {
        if (document.getElementById('cmd-palette-box')) return;
        const isEn = () => (typeof currentLang !== 'undefined' && currentLang === 'en');

        // Inject trigger button into .nav-actions right before #theme-toggle
        const themeBtn = document.getElementById('theme-toggle');
        if (themeBtn && themeBtn.parentElement && !document.getElementById('cmd-palette-trigger')) {
          const trig = document.createElement('button');
          trig.type = 'button';
          trig.id = 'cmd-palette-trigger';
          trig.className = 'cmd-search-trigger';
          trig.setAttribute('aria-label', 'Tìm kiếm nhanh (Ctrl+K)');
          trig.title = 'Tìm kiếm nhanh (Ctrl + K)';
          trig.innerHTML = '<i class="fa-solid fa-magnifying-glass"></i> <span class="cmd-kbd-hint">Ctrl K</span>';
          themeBtn.parentElement.insertBefore(trig, themeBtn);
          trig.addEventListener('click', openCmdPalette);
        }

        const backdrop = document.createElement('div');
        backdrop.id = 'cmd-palette-backdrop';
        backdrop.className = 'cmd-palette-backdrop';

        const box = document.createElement('div');
        box.id = 'cmd-palette-box';
        box.className = 'cmd-palette-box';
        box.setAttribute('role', 'dialog');
        box.setAttribute('aria-modal', 'true');
        box.innerHTML = `
          <div class="cmd-input-row">
            <i class="fa-solid fa-magnifying-glass"></i>
            <input type="text" id="cmd-search-input" class="cmd-search-input" autocomplete="off" placeholder="Tìm dự án, giải thưởng, kỹ năng, CV, mã QR...">
            <span class="cmd-esc-pill" id="cmd-esc-close">ESC</span>
          </div>
          <div class="cmd-results-list" id="cmd-results-list"></div>
        `;

        document.body.appendChild(backdrop);
        document.body.appendChild(box);

        const inputEl = document.getElementById('cmd-search-input');
        const listEl = document.getElementById('cmd-results-list');
        let activeIdx = 0;
        let currentItems = [];

        function getCatalog() {
          const en = isEn();
          const items = [
            { icon: 'fa-solid fa-house', title: en ? 'Home Overview' : 'Trang chủ (Giới thiệu)', sub: 'dominhtri.id.vn', tag: en ? 'Page' : 'Trang', href: 'index.html' },
            { icon: 'fa-solid fa-user', title: en ? 'About & Skills (Tool Stack)' : 'Về tôi & Kỹ năng (Bộ công cụ AI)', sub: en ? 'BTEC FPT • Marketing × AI' : 'Học vấn BTEC FPT • Kỹ năng thực chiến', tag: en ? 'Page' : 'Trang', href: 'about.html' },
            { icon: 'fa-solid fa-briefcase', title: en ? 'Experience & Club Leadership' : 'Kinh nghiệm & Hoạt động BBE', sub: en ? 'Vice President BBE Pegasus' : 'Phó Chủ tịch CLB BBE & Sự kiện', tag: en ? 'Page' : 'Trang', href: 'experience.html' },
            { icon: 'fa-solid fa-layer-group', title: en ? 'Featured Case Studies' : 'Dự án tiêu biểu & Case Studies', sub: 'TikTok 120K+ • SEO +250% • IMC', tag: en ? 'Page' : 'Trang', href: 'projects.html' },
            { icon: 'fa-solid fa-trophy', title: en ? 'Awards & Verified Certificates' : 'Giải thưởng & Chứng chỉ quốc tế', sub: en ? 'Startup Runner-Up • MOS Excel' : 'Á Quân Khởi Nghiệp • Bằng gốc MOS', tag: en ? 'Page' : 'Trang', href: 'awards.html' },
            { icon: 'fa-solid fa-paper-plane', title: en ? 'Contact & Collaborate' : 'Liên hệ & Hợp tác ngay', sub: 'contact@dominhtri.id.vn • 0934 454 099', tag: en ? 'Page' : 'Trang', href: 'contact.html' },
            { icon: 'fa-solid fa-bolt', title: en ? '1-Page Executive Summary (HR Quick View / Print A4)' : 'Xem Tóm Tắt Hồ Sơ 1 Trang (HR View / In A4)', sub: en ? 'Live data summary' : 'Tổng hợp nhanh toàn bộ năng lực trên 1 trang', tag: 'HR', run: () => window.openHrSummaryModal && window.openHrSummaryModal() },
            { icon: 'fa-solid fa-file-pdf', title: en ? 'Preview / Download Resume (PDF)' : 'Xem / Tải bản CV chuẩn ATS (PDF)', sub: 'CV_DoMinhTri.pdf', tag: 'Action', run: () => { if (window.innerWidth > 768) openCvPreviewModal(); else window.open('CV_DoMinhTri.pdf', '_blank'); } },
            { icon: 'fa-solid fa-qrcode', title: en ? 'Open Digital QR Business Card (.vcf)' : 'Mở Danh thiếp Mã QR & Lưu danh bạ (.vcf)', sub: 'vCard QR Code', tag: 'Action', run: () => openBusinessCardModal() },
            { icon: 'fa-solid fa-wand-magic-sparkles', title: en ? 'Ask Eric AI Assistant' : 'Trò chuyện cùng Trợ lý Eric AI', sub: en ? 'Instant Q&A' : 'Hỏi nhanh hồ sơ hoặc tám vui', tag: 'AI', run: () => { const p = document.getElementById('eric-ai-panel'); if (p) { p.classList.add('active'); document.body.classList.add('eric-ai-open'); } } },
            { icon: 'fa-solid fa-circle-half-stroke', title: en ? 'Toggle Dark / Light Mode' : 'Chuyển đổi Giao diện Sáng / Tối', sub: 'Theme Switcher', tag: 'UI', run: () => toggleTheme() }
          ];

          if (typeof portfolioData !== 'undefined' && portfolioData) {
            (portfolioData.projects || []).forEach(p => {
              const t = (p.title && (p.title[en ? 'en' : 'vi'] || p.title.vi)) || '';
              const ex = (p.excerpt && (p.excerpt[en ? 'en' : 'vi'] || p.excerpt.vi)) || '';
              if (t.length > 2) {
                items.push({
                  icon: 'fa-solid fa-rocket',
                  title: t,
                  sub: ex.slice(0, 75),
                  tag: 'Case Study',
                  href: (p.customPageUrl && p.customPageUrl.trim()) ? p.customPageUrl.trim() : `case-study.html?id=${p.id}`
                });
              }
            });
            (portfolioData.certificates || []).forEach(c => {
              const t = (c.title && (c.title[en ? 'en' : 'vi'] || c.title.vi)) || '';
              const org = (c.organization && (c.organization[en ? 'en' : 'vi'] || c.organization.vi)) || '';
              if (t) {
                items.push({
                  icon: 'fa-solid fa-certificate',
                  title: t,
                  sub: org,
                  tag: en ? 'Award' : 'Bằng khen',
                  href: `awards.html?cert=${c.id}`
                });
              }
            });
          }
          return items;
        }

        function renderResults(query) {
          const q = (query || '').trim().toLowerCase();
          const all = getCatalog();
          currentItems = q
            ? all.filter(it => (it.title + ' ' + it.sub + ' ' + it.tag).toLowerCase().includes(q))
            : all.slice(0, 8);
          activeIdx = 0;

          if (currentItems.length === 0) {
            listEl.innerHTML = `<div style="padding: 22px; text-align: center; color: var(--text-tertiary); font-size: 0.85rem;">${isEn() ? 'No matching items found.' : 'Không tìm thấy kết quả phù hợp.'}</div>`;
            return;
          }

          listEl.innerHTML = currentItems.map((it, i) => `
            <button type="button" class="cmd-result-item ${i === 0 ? 'cmd-active' : ''}" data-idx="${i}">
              <div class="cmd-item-left">
                <span class="cmd-item-icon"><i class="${it.icon}"></i></span>
                <div class="cmd-item-text">
                  <span class="cmd-item-title">${it.title}</span>
                  <span class="cmd-item-sub">${it.sub}</span>
                </div>
              </div>
              <span class="cmd-item-tag">${it.tag}</span>
            </button>
          `).join('');

          listEl.querySelectorAll('.cmd-result-item').forEach(btn => {
            btn.addEventListener('click', () => executeItem(Number(btn.getAttribute('data-idx'))));
          });
        }

        function executeItem(idx) {
          const item = currentItems[idx];
          if (!item) return;
          closeCmdPalette();
          if (typeof item.run === 'function') {
            item.run();
          } else if (item.href) {
            window.location.href = item.href;
          }
        }

        function openCmdPalette() {
          if (inputEl) {
            inputEl.placeholder = isEn() ? 'Search projects, awards, skills, CV, QR...' : 'Tìm dự án, giải thưởng, kỹ năng, CV, mã QR...';
            inputEl.value = '';
          }
          renderResults('');
          backdrop.classList.add('active');
          box.classList.add('active');
          setTimeout(() => { if (inputEl) inputEl.focus(); }, 60);
        }

        function closeCmdPalette() {
          backdrop.classList.remove('active');
          box.classList.remove('active');
        }

        backdrop.addEventListener('click', closeCmdPalette);
        document.getElementById('cmd-esc-close').addEventListener('click', closeCmdPalette);
        inputEl.addEventListener('input', () => renderResults(inputEl.value));

        document.addEventListener('keydown', (e) => {
          if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            if (box.classList.contains('active')) closeCmdPalette();
            else openCmdPalette();
            return;
          }
          if (!box.classList.contains('active')) return;
          if (e.key === 'Escape') {
            closeCmdPalette();
          } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            activeIdx = (activeIdx + 1) % Math.max(1, currentItems.length);
            listEl.querySelectorAll('.cmd-result-item').forEach((el, i) => el.classList.toggle('cmd-active', i === activeIdx));
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            activeIdx = (activeIdx - 1 + currentItems.length) % Math.max(1, currentItems.length);
            listEl.querySelectorAll('.cmd-result-item').forEach((el, i) => el.classList.toggle('cmd-active', i === activeIdx));
          } else if (e.key === 'Enter' && currentItems.length > 0) {
            e.preventDefault();
            executeItem(activeIdx);
          }
        });
      }

      
      // 11. Progressive Skeleton Shimmer Clear on Image Load
      function initProgressiveImages() {
        document.querySelectorAll('.award-img-box img, .act-img-wrapper img, .arch-card-preview img').forEach(img => {
          const markDone = () => {
            if (img.parentElement) img.parentElement.classList.add('img-loaded');
          };
          if (img.complete && img.naturalWidth > 0) markDone();
          else {
            img.addEventListener('load', markDone, { once: true });
            img.addEventListener('error', markDone, { once: true });
          }
        });
      }

      // 12. HR 1-Click Quick Message Templates on Contact Form
      window.fillHrQuickMessage = function (type) {
        const isEn = (typeof currentLang !== 'undefined' && currentLang === 'en');
        const subj = document.getElementById('subject');
        const msg = document.getElementById('message');
        const nameInput = document.getElementById('name');
        if (!msg) return;

        const templates = {
          intern: {
            subj: 'internship',
            vi: 'Chào Minh Trí, bên mình đã xem Portfolio của bạn và rất ấn tượng với các dự án thực chiến cùng tư duy ứng dụng AI Agent. Bên mình muốn mời bạn trao đổi phỏng vấn cho vị trí Thực tập sinh sắp tới tại công ty.',
            en: 'Hi Minh Tri, we reviewed your portfolio and were impressed by your hands-on campaigns and AI Agent workflows. We would love to invite you for an interview regarding our upcoming Internship role.'
          },
          project: {
            subj: 'video-freelance',
            vi: 'Chào Minh Trí, mình muốn trao đổi hợp tác triển khai chiến dịch nội dung đa kênh / sản xuất Video ngắn TikTok & Reels cho thương hiệu trong thời gian tới.',
            en: 'Hi Minh Tri, we would like to discuss collaborating on an upcoming omnichannel content / short-form TikTok & Reels campaign.'
          },
          ai: {
            subj: 'content-creation',
            vi: 'Chào Minh Trí, mình rất quan tâm đến cách bạn ứng dụng AI Agent tự động hóa quy trình Marketing & xây dựng hệ thống Web/CMS. Rất mong được kết nối trao đổi thêm cùng bạn!',
            en: 'Hi Minh Tri, I am keen to connect and discuss AI Agent workflows for marketing automation and web systems.'
          }
        };
        const picked = templates[type] || templates.intern;
        if (subj) subj.value = picked.subj;
        msg.value = isEn ? picked.en : picked.vi;
        msg.style.borderColor = '#0071e3';
        setTimeout(() => { msg.style.borderColor = ''; }, 900);

        document.querySelectorAll('.hr-chip-btn').forEach(btn => {
          const onClickAttr = btn.getAttribute('onclick') || '';
          const isMatch = onClickAttr.includes(`'${type}'`) || onClickAttr.includes(`"${type}"`);
          btn.classList.toggle('active', isMatch);
        });

        if (typeof showToast === 'function') {
          showToast(isEn ? 'Quick message template filled!' : 'Đã điền mẫu tin nhắn nhanh!');
        }

        if (nameInput && !nameInput.value.trim()) nameInput.focus();
        else msg.focus();
      };

      // 13. Dedicated Standalone Case Study Page Renderer (case-study.html?id=...)
      function renderStandaloneCaseStudyPage() {
        const heroBox = document.getElementById('cs-hero-dynamic');
        const bodyBox = document.getElementById('cs-body-dynamic');
        if (!heroBox || !bodyBox) return;

        const dataSrc = (typeof portfolioData !== 'undefined' && portfolioData) ? portfolioData : (typeof DEFAULT_PORTFOLIO_DATA !== 'undefined' ? DEFAULT_PORTFOLIO_DATA : null);
        if (!dataSrc || !Array.isArray(dataSrc.projects) || dataSrc.projects.length === 0) return;

        const validProjects = dataSrc.projects.filter(p => {
          const t = (p.title && (p.title.vi || p.title.en) || '').trim();
          return t.length > 2;
        });
        if (validProjects.length === 0) return;

        const params = new URLSearchParams(window.location.search);
        const reqId = params.get('id') || params.get('project');
        let idx = validProjects.findIndex(p => String(p.id) === String(reqId));
        if (idx === -1) idx = 0;

        const p = validProjects[idx];
        const isEn = (typeof currentLang !== 'undefined' && currentLang === 'en');
        const title = ((p.title && (p.title[isEn ? 'en' : 'vi'] || p.title.vi)) || '').replace(/^\d+\.\s*/, '');
        const badge = (p.badge && (p.badge[isEn ? 'en' : 'vi'] || p.badge.vi)) || 'Case Study';
        const role = (p.role && (p.role[isEn ? 'en' : 'vi'] || p.role.vi)) || '';
        const overview = (p.overview && (p.overview[isEn ? 'en' : 'vi'] || p.overview.vi)) || (p.excerpt && (p.excerpt[isEn ? 'en' : 'vi'] || p.excerpt.vi)) || '';
        const duration = (p.duration && (p.duration[isEn ? 'en' : 'vi'] || p.duration.vi)) || '';
        const platformText = p.platform ? (typeof p.platform === 'object' ? p.platform.text : p.platform) : '';
        const kpis = getProjectKpis(p, isEn);
        const tools = p.tools || p.tags || [];

        document.title = `${title} | Case Study — Đỗ Minh Trí`;
        const bcTitle = document.getElementById('cs-breadcrumb-title');
        if (bcTitle) bcTitle.textContent = title;

        heroBox.innerHTML = `
          <div class="cs-hero-card">
            <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center; margin-bottom:14px;">
              <span class="mockup-cat-pill" style="position:static;">${badge}</span>
              <span style="font-size:0.84rem; color:#93c5fd; font-weight:700;"><i class="fa-solid fa-crown"></i> ${role}</span>
              ${platformText ? `<span style="font-size:0.84rem; color:rgba(255,255,255,0.7);">• ${platformText}</span>` : ''}
              ${duration ? `<span style="font-size:0.84rem; color:rgba(255,255,255,0.7);">• <i class="fa-regular fa-clock"></i> ${duration}</span>` : ''}
            </div>
            <h1 style="font-size:clamp(1.6rem, 3.4vw, 2.5rem); font-weight:800; line-height:1.22; color:#fff; margin:0 0 14px;">${title}</h1>
            <p style="font-size:1rem; line-height:1.65; color:rgba(255,255,255,0.82); max-width:820px; margin:0;">${overview}</p>
            <div class="cs-kpi-grid">
              ${kpis.map(([num, lbl]) => `
                <div class="cs-kpi-box">
                  <strong>${num}</strong>
                  <span>${lbl}</span>
                </div>
              `).join('')}
            </div>
          </div>
        `;

        const mapList = (arr, iconCls) => (arr || []).map(it => {
          const txt = typeof it === 'object' ? (it[isEn ? 'en' : 'vi'] || it.vi || '') : it;
          return `<li class="modal-list-item"><i class="${iconCls}"></i> <span>${txt}</span></li>`;
        }).join('');

        const prevProj = validProjects[(idx - 1 + validProjects.length) % validProjects.length];
        const nextProj = validProjects[(idx + 1) % validProjects.length];
        const getProjUrl = (proj) => (proj.customPageUrl && proj.customPageUrl.trim()) ? proj.customPageUrl.trim() : ('case-study.html?id=' + proj.id);

        bodyBox.innerHTML = `
          ${p.bannerImage ? `
            <div style="margin-bottom:24px; border-radius:26px; overflow:hidden; border:1px solid var(--border-color); max-height:440px;">
              <img src="${p.bannerImage}" alt="${title}" style="width:100%; height:100%; object-fit:cover; display:block;">
            </div>
          ` : ''}

          ${typeof buildVideoEmbedHtml === 'function' && p.videoUrl ? `<div class="cs-section-card">${buildVideoEmbedHtml(p.videoUrl, isEn)}</div>` : ''}

          <div class="cs-detail-layout">
            <div>
              ${(p.objectives && p.objectives.length) ? `
                <div class="cs-section-card">
                  <h3 style="font-size:1.15rem; margin:0 0 14px;"><i class="fa-solid fa-bullseye text-orange-color"></i> ${isEn ? 'Campaign Objectives' : 'Mục Tiêu Chiến Dịch'}</h3>
                  <ul class="modal-list">${mapList(p.objectives, 'fa-solid fa-circle-check')}</ul>
                </div>
              ` : ''}

              ${(p.contributions && p.contributions.length) ? `
                <div class="cs-section-card">
                  <h3 style="font-size:1.15rem; margin:0 0 14px;"><i class="fa-solid fa-list-check text-primary-color"></i> ${isEn ? 'Execution & Key Contributions' : 'Triển Khai & Đóng Góp Cá Nhân'}</h3>
                  <ul class="modal-list">${mapList(p.contributions, 'fa-solid fa-check text-primary-color')}</ul>
                </div>
              ` : ''}

              ${(p.results && p.results.length) ? `
                <div class="cs-section-card">
                  <h3 style="font-size:1.15rem; margin:0 0 14px;"><i class="fa-solid fa-trophy text-orange-color"></i> ${isEn ? 'Measurable Results & Takeaways' : 'Kết Quả Đạt Được & Bài Học'}</h3>
                  <ul class="modal-list">${mapList(p.results, 'fa-solid fa-star text-orange-color')}</ul>
                </div>
              ` : ''}
            </div>

            <div>
              <div class="cs-section-card">
                <h4 style="margin:0 0 14px; font-size:1.02rem;">${isEn ? 'Project Toolkit & Actions' : 'Công Cụ & Liên Kết Dự Án'}</h4>
                <div class="skill-tools" style="margin-bottom:18px;">
                  ${tools.map(t => `<span class="tool-pill">${t}</span>`).join(' ')}
                </div>
                <div style="display:flex; flex-direction:column; gap:10px;">
                  <a href="contact.html" class="btn btn-primary btn-sm w-100" style="justify-content:center;">
                    <i class="fa-solid fa-paper-plane"></i> <span>${isEn ? 'Book Interview / Discuss Project' : 'Mời phỏng vấn / Trao đổi dự án'}</span>
                  </a>
                  ${(p.demoUrl || p.videoUrl) ? `
                    <a href="${p.demoUrl || p.videoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm w-100" style="justify-content:center;">
                      <i class="fa-solid fa-arrow-up-right-from-square"></i> <span>${isEn ? 'Open Live Artifact / Demo' : 'Xem Sản Phẩm / Demo Thực Tế'}</span>
                    </a>
                  ` : ''}
                  <button type="button" class="btn btn-outline btn-sm w-100" style="justify-content:center;" onclick="copyToClipboard(window.location.href, '${isEn ? 'Case study link copied!' : 'Đã sao chép link trang dự án!'}')">
                    <i class="fa-solid fa-link"></i> <span>${isEn ? 'Copy Case Study URL' : 'Sao chép Link Trang Dự Án'}</span>
                  </button>
                  <a href="projects.html" class="btn btn-ghost btn-sm w-100" style="justify-content:center;">
                    <i class="fa-solid fa-border-all"></i> <span>${isEn ? 'Back to All Projects' : 'Quay lại tất cả dự án'}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          ${validProjects.length > 1 ? `
            <div class="cs-nav-switcher">
              <a href="${getProjUrl(prevProj)}" class="next-chapter-card">
                <div>
                  <span class="next-chapter-eyebrow"><i class="fa-solid fa-arrow-left"></i> ${isEn ? 'Previous Case Study' : 'Dự án trước'}</span>
                  <h4 class="next-chapter-title" style="font-size:1rem;">${((prevProj.title && (prevProj.title[isEn ? 'en' : 'vi'] || prevProj.title.vi)) || '').replace(/^\d+\.\s*/, '')}</h4>
                </div>
              </a>
              <a href="${getProjUrl(nextProj)}" class="next-chapter-card">
                <div>
                  <span class="next-chapter-eyebrow">${isEn ? 'Next Case Study' : 'Dự án tiếp theo'} <i class="fa-solid fa-arrow-right"></i></span>
                  <h4 class="next-chapter-title" style="font-size:1rem;">${((nextProj.title && (nextProj.title[isEn ? 'en' : 'vi'] || nextProj.title.vi)) || '').replace(/^\d+\.\s*/, '')}</h4>
                </div>
              </a>
            </div>
          ` : ''}
        `;
      }

      // 14. Temporary HR 1-Page Executive Summary Button & Print-Ready Modal
      function syncHrSummaryVisibility() {
        const enabled = !(typeof portfolioData !== 'undefined' && portfolioData && portfolioData.hrSummaryConfig && portfolioData.hrSummaryConfig.enabled === false);
        document.querySelectorAll('.hr-summary-trigger-btn').forEach(btn => {
          btn.style.display = enabled ? '' : 'none';
        });
      }
      window.syncHrSummaryVisibility = syncHrSummaryVisibility;

      function buildHrSummaryHtml() {
        const d = (typeof portfolioData !== 'undefined' && portfolioData) ? portfolioData : (typeof DEFAULT_PORTFOLIO_DATA !== 'undefined' ? DEFAULT_PORTFOLIO_DATA : {});
        const isEn = (typeof currentLang !== 'undefined' && currentLang === 'en');
        const p = d.profile || {};
        const c = p.contact || {};
        const ab = d.about || {};
        const name = (p.name && (p.name[isEn ? 'en' : 'vi'] || p.name.vi)) || 'Đỗ Minh Trí';
        const headline = (p.headline && (p.headline[isEn ? 'en' : 'vi'] || p.headline.vi)) || 'Business & Digital Marketing | AI Agent Solutions';
        const bio = (p.bio && (p.bio[isEn ? 'en' : 'vi'] || p.bio.vi)) || '';
        const edus = ab.education || [];
        const exps = (d.experiences || []).slice(0, 3);
        const projs = (d.projects || []).filter(x => (x.title && (x.title.vi || '').length > 2)).slice(0, 3);
        const certs = (d.certificates || []).slice(0, 4);

        return `
          <div class="hr-exec-head">
            <div class="hr-exec-profile">
              <img src="${p.avatar || 'avatar.jpg'}" alt="${name}" class="hr-exec-avatar" onerror="this.src='CV.png'">
              <div>
                <h2 style="margin:0; font-size:1.45rem; font-weight:800;">${name} <span style="font-weight:600; color:var(--text-muted); font-size:1rem;">${p.alias || '(Eric Do)'}</span></h2>
                <p style="margin:4px 0 6px; font-weight:700; color:var(--accent-apple, #0071e3); font-size:0.92rem;">${headline}</p>
                <div style="font-size:0.8rem; color:var(--text-muted); display:flex; flex-wrap:wrap; gap:12px;">
                  <span><i class="fa-solid fa-envelope"></i> ${c.email || 'contact@dominhtri.id.vn'}</span>
                  <span><i class="fa-solid fa-phone"></i> ${c.phone || '0934 454 099'}</span>
                  <span><i class="fa-solid fa-location-dot"></i> ${(c.address && (c.address[isEn ? 'en' : 'vi'] || c.address.vi)) || 'Đà Nẵng'}</span>
                  <span><i class="fa-solid fa-globe"></i> dominhtri.id.vn</span>
                </div>
              </div>
            </div>
          </div>

          <p style="font-size:0.88rem; line-height:1.6; margin:0 0 18px; color:var(--text-main);">${bio}</p>

          <div class="hr-exec-grid">
            <div class="hr-exec-block">
              <h4><i class="fa-solid fa-graduation-cap"></i> ${isEn ? 'Education' : 'Học Vấn Trọng Tâm'}</h4>
              <ul class="hr-exec-list">
                ${edus.map(e => `<li><strong>${(e.school && (e.school[isEn ? 'en' : 'vi'] || e.school.vi)) || ''}</strong> (${(e.badge && (e.badge[isEn ? 'en' : 'vi'] || e.badge.vi)) || ''})<br><span style="color:var(--text-muted);">${(e.major && (e.major[isEn ? 'en' : 'vi'] || e.major.vi)) || ''}</span></li>`).join('')}
              </ul>
            </div>

            <div class="hr-exec-block">
              <h4><i class="fa-solid fa-trophy"></i> ${isEn ? 'Key Honors & Credentials' : 'Giải Thưởng & Chứng Chỉ'}</h4>
              <ul class="hr-exec-list">
                ${certs.map(cert => `<li><strong>${(cert.title && (cert.title[isEn ? 'en' : 'vi'] || cert.title.vi)) || ''}</strong> — <span style="color:var(--text-muted);">${(cert.organization && (cert.organization[isEn ? 'en' : 'vi'] || cert.organization.vi)) || ''}</span></li>`).join('')}
              </ul>
            </div>

            <div class="hr-exec-block">
              <h4><i class="fa-solid fa-briefcase"></i> ${isEn ? 'Leadership & Experience' : 'Kinh Nghiệm & Lãnh Đạo'}</h4>
              <ul class="hr-exec-list">
                ${exps.map(ex => `<li><strong>${(ex.role && (ex.role[isEn ? 'en' : 'vi'] || ex.role.vi)) || ''}</strong><br><span style="color:var(--text-muted);">${typeof ex.organization === 'object' ? (ex.organization[isEn ? 'en' : 'vi'] || ex.organization.vi) : (ex.organization || '')} (${(ex.period && (ex.period[isEn ? 'en' : 'vi'] || ex.period.vi)) || ''})</span></li>`).join('')}
              </ul>
            </div>

            <div class="hr-exec-block">
              <h4><i class="fa-solid fa-rocket"></i> ${isEn ? 'Featured Case Studies & KPIs' : 'Dự Án Thực Chiến & KPI'}</h4>
              <ul class="hr-exec-list">
                ${projs.map(pr => {
                  const kp = getProjectKpis(pr, isEn).map(k => k[0] + ' ' + k[1]).join(' • ');
                  return `<li><strong>${((pr.title && (pr.title[isEn ? 'en' : 'vi'] || pr.title.vi)) || '').replace(/^\d+\.\s*/, '')}</strong><br><span style="color:var(--accent-apple, #0071e3); font-weight:600; font-size:0.8rem;">${kp}</span></li>`;
                }).join('')}
              </ul>
            </div>
          </div>
        `;
      }

      window.openHrSummaryModal = function () {
        let modal = document.getElementById('hr-summary-modal');
        let backdrop = document.getElementById('hr-summary-backdrop');
        const isEn = (typeof currentLang !== 'undefined' && currentLang === 'en');
        if (!modal) {
          backdrop = document.createElement('div');
          backdrop.id = 'hr-summary-backdrop';
          backdrop.className = 'modal-backdrop';
          backdrop.style.zIndex = '2035';
          backdrop.onclick = window.closeHrSummaryModal;

          modal = document.createElement('div');
          modal.id = 'hr-summary-modal';
          modal.className = 'hr-summary-modal-box';
          modal.setAttribute('role', 'dialog');
          modal.setAttribute('aria-modal', 'true');
          modal.innerHTML = `
            <div class="hr-summary-topbar">
              <div style="display:flex; align-items:center; gap:10px;">
                <span class="live-status-dot"></span>
                <strong id="hr-sum-head-title" style="font-size:0.95rem;">Tóm Tắt Hồ Sơ 1 Trang (Executive Summary)</strong>
              </div>
              <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                <a href="contact.html" class="btn btn-primary btn-sm">
                  <i class="fa-solid fa-paper-plane"></i> <span id="hr-sum-hire-lbl">Mời phỏng vấn</span>
                </a>
                <button type="button" class="btn btn-outline btn-sm" onclick="printHrSummary()">
                  <i class="fa-solid fa-print"></i> <span id="hr-sum-print-lbl">In / Lưu PDF A4</span>
                </button>
                <a href="CV_DoMinhTri.pdf" target="_blank" class="btn btn-outline btn-sm cv-dynamic-link">
                  <i class="fa-solid fa-file-pdf"></i> <span id="hr-sum-cv-lbl">CV Gốc</span>
                </a>
                <button type="button" class="modal-close-btn" style="position:static;" onclick="closeHrSummaryModal()" aria-label="Đóng"><i class="fa-solid fa-xmark"></i></button>
              </div>
            </div>
            <div class="hr-summary-scroll" id="hr-summary-printable"></div>
          `;
          document.body.appendChild(backdrop);
          document.body.appendChild(modal);
        }

        const headTitle = document.getElementById('hr-sum-head-title');
        if (headTitle) headTitle.textContent = isEn ? '1-Page Executive Summary (HR View)' : 'Tóm Tắt Hồ Sơ 1 Trang (HR Quick View)';
        const hireLbl = document.getElementById('hr-sum-hire-lbl');
        if (hireLbl) hireLbl.textContent = isEn ? 'Invite to Interview' : 'Mời phỏng vấn';
        const printLbl = document.getElementById('hr-sum-print-lbl');
        if (printLbl) printLbl.textContent = isEn ? 'Print / Save A4 PDF' : 'In / Lưu PDF A4';
        const cvLbl = document.getElementById('hr-sum-cv-lbl');
        if (cvLbl) cvLbl.textContent = isEn ? 'Full CV' : 'CV Gốc';

        const body = document.getElementById('hr-summary-printable');
        if (body) body.innerHTML = buildHrSummaryHtml();

        backdrop.classList.add('active');
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      };

      window.closeHrSummaryModal = function () {
        const modal = document.getElementById('hr-summary-modal');
        const backdrop = document.getElementById('hr-summary-backdrop');
        if (modal) modal.classList.remove('active');
        if (backdrop) backdrop.classList.remove('active');
        document.body.style.overflow = '';
      };

      window.printHrSummary = function () {
        document.body.classList.add('printing-hr-summary');
        window.print();
        setTimeout(() => document.body.classList.remove('printing-hr-summary'), 600);
      };

      function initHrSummaryFeature() {
        const ctaGroup = document.querySelector('.hero-cta-group');
        if (ctaGroup && !document.getElementById('hero-hr-summary-btn')) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.id = 'hero-hr-summary-btn';
          btn.className = 'btn btn-outline btn-lg hr-summary-trigger-btn';
          btn.onclick = window.openHrSummaryModal;
          const isEn = (typeof currentLang !== 'undefined' && currentLang === 'en');
          btn.innerHTML = `<i class="fa-solid fa-bolt"></i> <span data-i18n="hr.btn_summary">${isEn ? '1-Page Summary' : 'Tóm tắt 1 trang'}</span>`;
          ctaGroup.appendChild(btn);
        }
        if (!window._hrSummaryEscBound) {
          window._hrSummaryEscBound = true;
          document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
              const modal = document.getElementById('hr-summary-modal');
              if (modal && modal.classList.contains('active')) {
                window.closeHrSummaryModal();
              }
            }
          });
        }
        syncHrSummaryVisibility();
      }

      window.onPortfolioLangChange = function () {
        renderStandaloneCaseStudyPage();
        syncHrSummaryVisibility();
      };

      window.addEventListener('load', () => {
        initSmartLinkPrefetch();
        initEricAiConcierge();
        initCommandPalette();
        initHrSummaryFeature();
        renderStandaloneCaseStudyPage();
        initProgressiveImages();
        refreshAllSwipeIndicators();
        if (portfolioData) {
          window.renderProjectsGrid();
          window.renderCertificatesGrid();
        }
        initHeroCarousel();
        initV2Reveal();
        initMobileDock();
        updateNavSlidingPill();
        window.addEventListener('resize', updateNavSlidingPill);

        // Update sliding pill on language toggle or nav click
        document.querySelectorAll('.lang-btn, .nav-link').forEach(btn => {
          btn.addEventListener('click', () => setTimeout(updateNavSlidingPill, 60));
        });
      });
    })();