import { RouterProvider } from "react-router";
import router from "./router";
// import TestMSWComponent from "./test";
import "./core/i18n";
//Toast
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";

function App() {
  // ** برای زمانی که دوتا استایل شیت برای تم دارک و لایت داریم
  //   const {theme} = useAppContext();

  // useEffect(() => {
  //     const head = document.head;
  //     const link = document.createElement('link');

  //     link.rel = 'stylesheet';
  //     link.href = `/css/${theme}.css`;

  //     head.appendChild(link);

  //     return () => {head.removeChild(link)}
  // }, [theme]);

  return (
    <>
      <RouterProvider router={router} />
      <ToastContainer rtl />
      {/* <TestMSWComponent /> */}
    </>
  );
}

export default App;
