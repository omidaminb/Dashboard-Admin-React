// courseFilters.js
export const courseFilters = {
  sort: {
    name: "sort",
    label: "مرتب سازی",
    type: "radio",
    options: [
      { value: "default", label: "پیش فرض" },
      { value: "averageRating", label: "محبوب‌ترین" },
      { value: "newest", label: "جدیدترین" },
    ],
  },

  levels: {
    name: "levels",
    label: "سطح دوره",
    type: "checkbox",
    options: [
      { value: 1, label: "مقدماتی" },
      { value: 2, label: "متوسط" },
      { value: 3, label: "پیشرفته" },
      { value: 4, label: "حرفه ای" },
    ],
  },

  category: {
    name: "category",
    label: "دسته‌بندی",
    type: "checkbox",
    options: [
      { value: "frontend", label: "فرانت‌اند" },
      { value: "backend", label: "بک‌اند" },
      { value: "language", label: "زبان برنامه‌نویسی" },
      { value: "devops", label: "زیرساخت و دواپس" },
      { value: "mobile", label: "موبایل" },
    ],
  },
};
