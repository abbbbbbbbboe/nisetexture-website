// ==========================================================
// PC表示 ⇄ スマホ表示の自動切り替え（全ページ共通）
// 画面幅が768pxの境目をまたいだら、ページを自動で読み込み直す。
// 表示中の作品・記事はURL（#以降）から復元される。
// ==========================================================
(() => {
  const mobileQuery = window.matchMedia("(max-width: 768px)");
  const loadedAsMobile = mobileQuery.matches; // 読み込み時の表示モード
  const LANG_KEY = "viewportSwitchLang";
  let timer = null;

  // --- 切り替え前に表示していた言語を引き継ぐ ---
  const savedLang = sessionStorage.getItem(LANG_KEY);
  sessionStorage.removeItem(LANG_KEY);

  if (savedLang === "en") {
    window.activeLanguage = "en"; // 作品・aboutの本文
    document.addEventListener("DOMContentLoaded", () => {
      document.getElementById("langToggle")?.click(); // トップの本文
    });
  }

  function currentLang() {
    const topText = document.querySelector(".top-text");
    if (topText) return topText.style.display === "none" ? "en" : "ja";
    return window.activeLanguage || "ja";
  }

  // --- 動画・音声の再生中、全画面表示中は切り替えない ---
  function isBusy() {
    const playing = typeof isMediaPlaying !== "undefined" && isMediaPlaying;
    const videoPlaying = [...document.querySelectorAll("video")].some(v => !v.paused && !v.ended);
    return playing || videoPlaying || !!document.fullscreenElement;
  }

  function checkViewport() {
    if (mobileQuery.matches === loadedAsMobile) return; // 境目をまたいでいない
    if (isBusy()) {
      timer = setTimeout(checkViewport, 1000); // 再生が終わるまで待つ
      return;
    }
    sessionStorage.setItem(LANG_KEY, currentLang());
    location.reload();
  }

  // ドラッグ中に何度も走らないよう、幅の変更が止まってから判定する
  window.addEventListener("resize", () => {
    clearTimeout(timer);
    timer = setTimeout(checkViewport, 200);
  });
})();
