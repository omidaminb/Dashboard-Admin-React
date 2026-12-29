const getPagination = (number, max) => {
  if (max <= 1) return [];

  if (max <= 6) {
    return Array.from({ length: max }, (_, i) => i + 1);
  }

  let pages = [];
  pages.push(1);

  if (number <= 3) {
    for (let i = 2; i <= 5; i++) {
      pages.push(i);
    }
    pages.push("...");
    pages.push(max);
    return pages;
  }

  if (number >= max - 2) {
    pages.push("...");
    for (let i = max - 4; i <= max; i++) {
      if (i > 1) pages.push(i);
    }
    return pages;
  }

  // صفحات وسط
  if (number - 1 > 2) pages.push("...");
  for (let i = number - 1; i <= number + 1; i++) {
    pages.push(i);
  }
  if (number + 1 < max - 1) pages.push("...");
  pages.push(max);

  return pages;
};

export default getPagination;
