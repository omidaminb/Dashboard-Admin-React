import placeholder from "../assets/images/placeholder.png";

export const newCourse = {
  title: "",
  level: 1,
  description: "توضیحاتی وارد نشده است ...",
  duration: "تشکیل نشده",
  chaptersCount: 0,
  topicsCount: 0,
  reviewsCount: 0,
  averageRating: 0,
  popularity: 0,
  image: placeholder,
  category: "frontend",
};

export const CategoryTableColumns = [
  { label: "نام", className: "th-name" },
  { label: "سطح", className: "th-level" },
  {
    label: "امتیاز",
    className: "th-star",
  },
  { label: "دسته بندی", className: "th-category" },
  { label: "عملیات", className: "th-operation" },
];
