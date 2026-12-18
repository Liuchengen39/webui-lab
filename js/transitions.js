// ☰ 選單按鈕和側邊欄
const menuButton = document.querySelector(".menu-toggle");
const sidebar = document.querySelector(".sidebar");

if (menuButton && sidebar) {
  // 用螢幕尺寸判斷目前是桌機還是手機
  const desktopLayout = window.matchMedia("(min-width: 600px)");
  const sidebarStorageKey = "sidebar-collapsed";
  // 記住「上一次」是不是桌機，之後 resize 時用來判斷有沒有跨越斷點
  let wasDesktop = desktopLayout.matches;
  // 桌機版從 sessionStorage 還原收合狀態
  if (wasDesktop) {
    const isCollapsed = sessionStorage.getItem(sidebarStorageKey) === "true";
    if (isCollapsed) document.body.classList.add("sidebar-collapsed");
    menuButton.setAttribute("aria-expanded", String(!isCollapsed));
  }

  // 關閉選單
  const closeMenu = () => {
    if (desktopLayout.matches) {
      if (document.body.classList.contains("sidebar-collapsed")) return; // 本來就收合
      document.body.classList.add("sidebar-collapsed");
      sessionStorage.setItem(sidebarStorageKey, "true");
    } else {
      if (!document.body.classList.contains("sidebar-open")) return; // 本來就關著
      document.body.classList.remove("sidebar-open");
    }
    menuButton.setAttribute("aria-expanded", "false");
  };

  menuButton.addEventListener("click", () => {
    // 桌機版：切換「收合」狀態（sidebar-collapsed）
    if (desktopLayout.matches) {
      if (document.body.classList.contains("sidebar-collapsed")) {
        document.body.classList.remove("sidebar-collapsed");
        sessionStorage.removeItem(sidebarStorageKey);
        menuButton.setAttribute("aria-expanded", "true");
      } else {
        closeMenu();
      }
      return;
    }

    // 手機版：開著就關，關著就開
    if (document.body.classList.contains("sidebar-open")) {
      closeMenu();
      return;
    }
    document.body.classList.add("sidebar-open");
    menuButton.setAttribute("aria-expanded", "true");
  });

  // 點擊帶有 data-close-menu 的元素（例如遮罩）時關閉選單
  // ?. 是可選串接：找不到元素時不會報錯
  document.querySelector("[data-close-menu]")?.addEventListener("click", closeMenu);

  // 按 Esc 關閉選單；但如果有 <dialog> 正開著，Esc 要留給對話框處理
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !document.querySelector("dialog[open]")) closeMenu();
  });

  // 手機版點選單裡的連結後，自動收起選單
  document.querySelectorAll(".side-nav a").forEach((link) => {
    link.addEventListener("click", () => {
      if (!desktopLayout.matches) closeMenu();
    });
  });

  // 視窗縮放：只有「跨越 600px 斷點」時才重置狀態
  window.addEventListener("resize", () => {
    const isDesktop = desktopLayout.matches;
    if (isDesktop === wasDesktop) return; // 沒跨越斷點就忽略，避免每次縮放都重置
    wasDesktop = isDesktop;
    // 清掉兩種狀態 class，回到該版面的預設狀態
    document.body.classList.remove("sidebar-open", "sidebar-collapsed");
    sessionStorage.removeItem(sidebarStorageKey);
    // 桌機預設展開（true），手機預設收起（false）
    menuButton.setAttribute("aria-expanded", String(isDesktop));
  });
}

/* ========== 二、提示訊息條（Toast） ========== */
const appToast = document.querySelector("#appToast"); // 頁面上放提示文字的元素
let toastTimer; // 儲存計時器 ID，用來在新訊息出現時取消舊的倒數

// 掛在 window 上，讓其他 JS 檔案也能呼叫 showAppToast("文字")
window.showAppToast = (message) => {
  if (!appToast) return; // 頁面沒有 toast 元素就不處理
  // 刷新倒數：先取消上一次的計時，避免舊計時器提早把新訊息關掉
  window.clearTimeout(toastTimer);
  appToast.textContent = message;
  appToast.classList.add("is-open"); // 加 class 觸發顯示（由 CSS 控制動畫）
  // 3.2 秒後移除 class，自動隱藏
  toastTimer = window.setTimeout(() => appToast.classList.remove("is-open"), 3200);
};

/* ========== 三、衝堂確認對話框 ========== */
// 用 <dialog> 當作衝堂確認視窗（整個 DOM 用 JS 動態建立，HTML 不用事先寫）
const conflictDialog = document.createElement("dialog");
conflictDialog.className = "course-dialog conflict-confirm-dialog";
// 無障礙：讓螢幕閱讀器知道標題與描述分別是哪個元素
conflictDialog.setAttribute("aria-labelledby", "conflictConfirmTitle");
conflictDialog.setAttribute("aria-describedby", "conflictConfirmMessage");

// 用 form 包起來，讓「仍要加入」按鈕可以透過 submit 事件處理
const conflictForm = document.createElement("form");
conflictForm.className = "conflict-confirm-form";

// 標題區
const conflictHeading = document.createElement("div");
conflictHeading.className = "dialog-heading";
const conflictTitle = document.createElement("h2");
conflictTitle.id = "conflictConfirmTitle"; // 對應上面的 aria-labelledby
conflictTitle.textContent = "課程時間衝堂";
conflictHeading.append(conflictTitle);

// 訊息區（內容會在每次呼叫時動態填入）
const conflictMessage = document.createElement("p");
conflictMessage.id = "conflictConfirmMessage"; // 對應上面的 aria-describedby

// 按鈕區：取消（type=button，不會觸發 submit）、仍要加入（type=submit）
const conflictActions = document.createElement("div");
conflictActions.className = "dialog-actions";
const cancelConflictAdd = document.createElement("button");
cancelConflictAdd.className = "dialog-cancel";
cancelConflictAdd.type = "button"; // 重要：button 預設是 submit，這裡要明確設成 button
cancelConflictAdd.textContent = "取消";
const confirmConflictAdd = document.createElement("button");
confirmConflictAdd.className = "add-course";
confirmConflictAdd.type = "submit";
confirmConflictAdd.textContent = "仍要加入";
conflictActions.append(cancelConflictAdd, confirmConflictAdd);

// 組裝並掛到頁面上：標題 + 訊息 + 按鈕 → form → dialog → body
conflictForm.append(conflictHeading, conflictMessage, conflictActions);
conflictDialog.append(conflictForm);
document.body.append(conflictDialog);

// 暫存目前這次 Promise 的 resolve 函式
// （confirmCourseConflict 建立 Promise 時存進來，使用者操作後再由 closeConflictDialog 呼叫）
let conflictDialogResolve;

// 統一的關閉函式：confirmed 為 true 代表使用者確認加入，false 代表取消
const closeConflictDialog = (confirmed) => {
  if (!conflictDialog.open) return;          // 已經關了就不重複處理
  conflictDialog.close();                    // 關閉對話框
  const resolve = conflictDialogResolve;     // 先取出 resolve
  conflictDialogResolve = undefined;         // 再清空，避免之後重複呼叫
  resolve?.(confirmed);                      // 讓等待中的 await 拿到 true / false
};

// 按「仍要加入」：阻止表單預設送出行為（否則會重新整理頁面），改回傳 true
conflictForm.addEventListener("submit", (event) => {
  event.preventDefault();
  closeConflictDialog(true);
});

// 按「取消」：回傳 false
cancelConflictAdd.addEventListener("click", () => closeConflictDialog(false));

// 按 Esc：瀏覽器會觸發 cancel 事件；阻止預設關閉，改走自己的流程（回傳 false）
// 這樣 Promise 才一定會被 resolve，不會卡住
conflictDialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeConflictDialog(false);
});

// 點對話框外視為取消
// 原理：modal 的遮罩（::backdrop）算在 dialog 本身上，
// 所以 event.target 是 dialog 本身代表點到外面；點內容則 target 是內部子元素
conflictDialog.addEventListener("click", (event) => {
  if (event.target === conflictDialog) closeConflictDialog(false);
});

// 用法：if (await window.confirmCourseConflict(課程名稱, [衝堂課程名稱...])) { ... }
window.confirmCourseConflict = (courseName, conflictingCourseNames) => {
  // 已經有對話框開著就直接回傳 false，防止重複彈出
  if (conflictDialog.open) return Promise.resolve(false);
  // 填入訊息：課程名稱 + 衝堂的課程（以「、」連接）
  // 用 textContent 而不是 innerHTML，課程名稱含特殊字元也不會被當成 HTML
  conflictMessage.textContent = `「${courseName}」與已選課程「${conflictingCourseNames.join("、")}」有衝堂，確定仍要加入嗎？`;
  conflictDialog.showModal(); // 以 modal 方式顯示（有遮罩、鎖定背景操作）
  // 回傳 Promise，等使用者操作後由 closeConflictDialog 來 resolve
  return new Promise((resolve) => {
    conflictDialogResolve = resolve;
  });
};