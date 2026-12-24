(() => {
  const footer = document.querySelector('.visits');
  const status = footer?.querySelector('.visit-status');

  // 本機預覽不送出統計。只有正式站的首頁顯示數字。
  if (location.hostname !== 's8370017.github.io' || !location.pathname.startsWith('/march/')) {
    return;
  }

  window.sc_project = 13379850;
  window.sc_security = "bc4e22bc";
  window.sc_invisible = footer ? 0 : 1;

  const script = document.createElement('script');
  script.src = 'https://statcounter.com/counter/counter.js';
  script.async = true;

  if (footer) {
    status.textContent = '讀取中…';
    const showUnavailable = () => {
      status.textContent = '暫時無法顯示';
    };
    const timer = setTimeout(showUnavailable, 10000);
    footer.addEventListener('load', event => {
      if (event.target.tagName === 'IMG') {
        clearTimeout(timer);
        status.hidden = true;
      }
    }, true);
    footer.addEventListener('error', event => {
      if (event.target === script || event.target.tagName === 'IMG') {
        clearTimeout(timer);
        showUnavailable();
      }
    }, true);
  }

  (footer || document.body).appendChild(script);
})();
