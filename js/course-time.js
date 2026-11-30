window.courseTime = Object.freeze({
  parseSlots(time) {
    const slots = [];
    for (const [, day, periodCodes] of String(time).matchAll(/([1-5])([a-k]+)/gi)) {
      const periods = [...new Set(
        [...periodCodes.toLowerCase()].map((code) => code.charCodeAt(0) - 97),
      )].sort((a, b) => a - b);
      slots.push({ day: Number(day), periods });
    }
    return slots;
  },
});
