import { useEffect, useRef } from "react";

/**
 * تشخیص میده آیا این "اولین" لودینگه یا لودینگ‌های بعدی (فیلتر/صفحه عوض شدن و ...)
 * برای نشون دادن لودر تمام‌صفحه فقط تو بار اول استفاده می‌شه
 */
const useFirstLoad = (isLoading) => {
  const isFirstLoad = useRef(true);

  useEffect(() => {
    if (!isLoading && isFirstLoad.current) {
      isFirstLoad.current = false;
    }
  }, [isLoading]);

  return isFirstLoad;
};

export default useFirstLoad;
