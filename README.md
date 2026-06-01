# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

---

فولدربندی:
component : کامپوننت های عمومی
core : هندل کردنس رویس های صالی پروژه - https سرویس - مالتی لنگوییج و ..
feature; فیچر فولدرهای عمومی - هر کدوم شامل چند تا کلمپوننت وس رویس و کانتکس و کاستوم هوک داشته باشه
Form: توی خود ریکت با استفاده از state و ref میشه فرم هارو هندل کرد ولی سخت
custom validate in react form :
validateL(value)=>{ تابع} هذ نوع ویلیدت منوآل و میشه اینجا نوشت
entries :
// console.log("all entries", Object.fromEntries(searchParams.entries()));
// console.log("all entries", [...searchParams.entries()]);
تریک آپدیت کردن لیست اگر از ریکت کئر استفاده نکنیم :
گرفتن URL:
const url = new URL(window.location.href)
const navigate = useNavigate()
navigate(url.pathname + url.search)
\*\* during pending deletMutaion if delete last page course set page to page-1 :
useEffect(() => {
if (deletePnding && categoriesData?.courses.length <= 1) {
setSearchParams({ page: categoriesData.totalPages - 1 });
}
}, [deletePnding, categoriesData, setSearchParams]);
OR
useEffect(() => {/ // وقتی داده‌ها لود شدن و تعداد صفحات مشخصه
if (
!isFetching &&
categoriesData?.totalPages &&
categoriesData?.totalPages > 0
) {
if (page > categoriesData.totalPages) { // اگه صفحه فعلی از تعداد کل صفحات بیشتره
// برو به آخرین صفحه معتبر
setSearchParams({ page: categoriesData.totalPages });
}
}
}, [categoriesData?.totalPages, page, isFetching, setSearchParams]);
