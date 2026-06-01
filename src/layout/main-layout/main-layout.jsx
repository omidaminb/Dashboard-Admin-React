import { Outlet } from "react-router";
import Sidebar from "./sidebar";
import TopNav from "./top-nav";
import Footer from "./footer";
import { useAppContext } from "../../context/app/app-context";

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
        <main className="content">
          <div className="container-fluid p-0 card-parrent">
            <Outlet />
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default MainLayout;
