/**
 * 全域課程資料驗證工具模組
 * 使用 Object.freeze 凍結物件，防止外部程式意外修改、新增或刪除其屬性與方法
 */
window.courseData = Object.freeze({
  /**
   * 驗證傳入的選課清單格式是否正確
   *
   * @param {Array<Object>} courses - 待驗證的課程陣列
   * @returns {boolean} 若 courses 為陣列且所有課程物件皆包含字串型別的 id、name、time，則回傳 true；否則回傳 false
   */
  isValidCourseSelection(courses) {
    // 1. 確認 courses 必須是一個陣列
    return Array.isArray(courses) && courses.every((course) => (
      // 2. 確保陣列中的每個元素不為 null/undefined，且必填欄位皆為字串 (string)
      course &&
      typeof course.id === "string" &&
      typeof course.name === "string" &&
      typeof course.time === "string"
    ));
  },
});