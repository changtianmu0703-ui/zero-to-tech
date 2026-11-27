import { initNav } from "./nav.js";
import { initScoreAnim } from "./score.js";

initNav();
initScoreAnim();

// 动态导入 cards.js：即使加载失败，也不会阻塞其他功能，且卡片有 CSS fallback 兜底可见
import("./cards.js")
  .then((mod) => {
    if (mod.initCardsAnim) {
      mod.initCardsAnim();
      document.documentElement.setAttribute("data-cards-animated", "");
    } else {
      console.warn("cards.js loaded but initCardsAnim is missing");
    }
  })
  .catch((err) => {
    console.warn("Failed to load cards.js animation module:", err);
  });