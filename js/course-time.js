// 用Object freeze把資料改成唯讀狀態
window.courseTime = Object.freeze({
  parseSlots(time) {
    const slots = [];

    // 用 String() 包起來，確保 null / undefined / 數字也不會讓 matchAll 報錯
    // 正則說明：
    //   ([1-5])  → 第 1 組：星期（1=週一 … 5=週五）
    //   ([a-k]+) → 第 2 組：一個以上連續的節次字母
    //   g：全域比對所有組合；i：字母不分大小寫
    // 解構中的 [, day, periodCodes] 第一個逗號是跳過「完整比對字串」
    for (const [, day, periodCodes] of String(time).matchAll(/([1-5])([a-k]+)/gi)) {
      const periods = [
        // new Set 去除重複節次（"1aa" 只會留下一個 a），再用 ... 展開回陣列
        ...new Set(
          // 先轉小寫，統一 a~k 的編碼範圍
          // 'a' 的 ASCII 是 97，減 97 後：a→0, b→1, … k→10
          [...periodCodes.toLowerCase()].map((code) => code.charCodeAt(0) - 97),
        ),
      ].sort((a, b) => a - b); // 數字由小到大排序（"1ba" → [0, 1]）
      // day 從字串轉成數字，與節次陣列組成一個時段物件
      slots.push({ day: Number(day), periods });
    }
    return slots;
  },
});