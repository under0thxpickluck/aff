// Shared header / footer injection

const NAV_HTML = `
<header class="site-header">
  <div class="container">
    <div class="header-inner">
      <nav class="nav-links">
        <a href="index.html">ホーム</a>
        <a href="about.html">AFFについて</a>
        <a href="activities.html">活動内容</a>
        <a href="news.html">お知らせ</a>
        <a href="contact.html">お問い合わせ</a>
        <a href="join.html" class="nav-cta">参加する</a>
      </nav>

      <button class="hamburger" aria-label="メニュー">
        <span></span><span></span><span></span>
      </button>
    </div>
  </div>

  <nav class="mobile-nav">
    <a href="index.html">ホーム</a>
    <a href="about.html">AFFについて</a>
    <a href="activities.html">活動内容</a>
    <a href="news.html">お知らせ</a>
    <a href="join.html">参加する</a>
    <a href="contact.html">お問い合わせ</a>
  </nav>
</header>
`;

const FOOTER_HTML = `
<footer class="site-footer">
  <div class="container">
    <div class="footer-top">
      <div class="footer-brand">
        <img src="img/rogo_white.png" alt="AFF logo" style="height:72px;width:auto;object-fit:contain;">
        <p>食品ロス削減・環境保全・地域連携をテーマに活動する学生団体です。小さな行動を積み重ね、持続可能なキャンパスライフを目指します。</p>
        <div class="footer-sns">
          <a href="https://www.instagram.com/aff.by.26?igsh=MWh2eHpsa2dqemI4cg%3D%3D&utm_source=qr" title="Instagram" target="_blank" rel="noopener">📷</a>
          <a href="https://x.com/aff2026from?s=21" title="X (Twitter)" target="_blank" rel="noopener">🐦</a>
          <a href="https://www.tiktok.com/@aff4842?_r=1&_t=ZS-96Hz5iywCNW" title="TikTok" target="_blank" rel="noopener">🎵</a>
          <a href="https://www.youtube.com/@AFF%E5%AE%9F%E8%A1%8C%E5%A7%94%E5%93%A1%E4%BC%9A" title="YouTube" target="_blank" rel="noopener">▶️</a>
          <a href="mailto:aff2026from@gmail.com" title="Email">✉️</a>
        </div>
      </div>

      <div class="footer-col">
        <h4>Menu</h4>
        <ul>
          <li><a href="index.html">ホーム</a></li>
          <li><a href="about.html">AFFについて</a></li>
          <li><a href="activities.html">活動内容</a></li>
          <li><a href="news.html">お知らせ</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>Join</h4>
        <ul>
          <li><a href="join.html">メンバー募集</a></li>
          <li><a href="join.html#partner">協力団体募集</a></li>
          <li><a href="join.html#support">協賛・支援</a></li>
          <li><a href="contact.html">お問い合わせ</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>Info</h4>
        <ul>
          <li><a href="about.html#plan">年間活動計画</a></li>
          <li><a href="about.html#policy">個人情報保護</a></li>
          <li><a href="about.html#rules">団体規約</a></li>
        </ul>
      </div>
    </div>

    <div class="footer-bottom">
      <span>© 2026 AFF Student Organization. All rights reserved.</span>
      <div style="display:flex;gap:16px;">
        <a href="about.html#policy">プライバシーポリシー</a>
        <a href="contact.html">お問い合わせ</a>
      </div>
    </div>
  </div>
</footer>
`;

// Inject nav and footer
document.addEventListener('DOMContentLoaded', () => {
  const navPlaceholder    = document.getElementById('nav-placeholder');
  const footerPlaceholder = document.getElementById('footer-placeholder');
  if (navPlaceholder)    navPlaceholder.outerHTML    = NAV_HTML;
  if (footerPlaceholder) footerPlaceholder.outerHTML = FOOTER_HTML;
});
