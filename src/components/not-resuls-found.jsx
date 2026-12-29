import React from "react";
import { LuCopy } from "react-icons/lu";

const NotResulsFound = ({
  text = "لطفا فیلترها را تغییر دهید یا عبارت جستجو را اصلاح کنید",
  title = "دوره‌ای مطابق با فیلتر انتخابی یافت نشد",
}) => {
  return (
    <div className="not-result-found-wrapper d-flex flex-column justify-content-center align-items-center gap-2 mt-3 border-1 border-dark">
      <LuCopy fontSize={30} />
      <p className="font-weight-bold not-result-found-title mb-0">{title}</p>
      <p className="not-result-found-text mb-0">{text}</p>
    </div>
  );
};

export default NotResulsFound;
