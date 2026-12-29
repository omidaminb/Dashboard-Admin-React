import { Outlet } from "react-router";
import TopNav from "./top-nav";
import Footer from "./footer";
import useMediaQuery from "../../hooks/use-media-query";
import Sidebar from "./sidebar/sidebar";

const MainLayout = () => {
  //** */ روش ساده عدم دسترسی به اپلیکیشن در صورت لاگین نبودن
  // const navigate = useNavigate();

  // useEffect(() => {
  //   const token = localStorage.getItem("token");
  //   if (!token) {
  //     navigate("/login");
  //   }
  // }, [navigate]);
  //  تا زمانی که redirect انجام نشده، چیزی رندر نکن
  // const token = localStorage.getItem("token");
  // if (!token) {
  //   return null;
  // }
  const isMobile = useMediaQuery("(max-width: 768px)");

  return (
    <div
      className="wrapper d-flex"
      style={{
        minHeight: "100vh",
        margin: "0 auto",
      }}
    >
      <Sidebar />
      <div className="main">
        <TopNav />

        <main className="content d-flex flex-column ">
          <div className="container-fluid p-0 card-parrent d-flex flex-column flex-grow-1">
            <Outlet />
          </div>
        </main>
        <Footer />
        {isMobile && <div style={{ height: "64.8px" }}></div>}
      </div>
    </div>
  );
};

export default MainLayout;
