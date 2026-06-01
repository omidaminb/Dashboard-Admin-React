import { createContext, useContext, useEffect, useState } from "react";

const lastPagesContext = createContext();

const LastPageProvider = ({ children }) => {
  const [lastPages, setLastPages] = useState({});
  // خوندن مقادیر اولیه صفحات از استوریج
  useEffect(() => {
    const savedLastPages = sessionStorage.getItem("lastPages");
    if (savedLastPages) {
      setLastPages(JSON.parse(savedLastPages));
    }
  }, []);
  // آپدیت صفحات
  const updateLastPages = (key, pageNumber) => {
    setLastPages({ ...lastPages, [key]: pageNumber });
    sessionStorage.setItem("lastPages", JSON.stringify(lastPages));
  };

  return (
    <lastPagesContext.Provider value={{ lastPages, updateLastPages }}>
      {children}
    </lastPagesContext.Provider>
  );
};

const useLastPages = () => {
  const context = useContext(lastPagesContext);
  if (!context) {
    throw new Error("useLastPage must be used within LastPageProvider");
  }
  return context;
};

export { useLastPages, LastPageProvider };
