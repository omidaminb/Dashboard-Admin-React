import React from "react";
import { useAppContext } from "../../context/app/app-context";
import ChangeLanguage from "../../components/change-language";
import ChangeTheme from "../../components/change-theme";
import { Link, useNavigate } from "react-router";
import useMediaQuery from "../../hooks/use-media-query";
import { GiHamburgerMenu } from "react-icons/gi";
import { RiCloseLargeFill } from "react-icons/ri";
import { IoIosLogOut } from "react-icons/io";
import { IoHomeOutline } from "react-icons/io5";

const TopNav = () => {
  const { language, toggleSidebar, showSidebar } = useAppContext();
  const navigate = useNavigate();
  const isMobile = useMediaQuery("(max-width: 768px)");

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };
  return (
    <nav className="navbar dashboard-navbar">
      <div className="container-fluid">
        {isMobile ? (
          showSidebar ? (
            <RiCloseLargeFill
              onClick={toggleSidebar}
              style={{
                cursor: "pointer",
                fontSize: "26px",
                transition: "all 0.4s ease",
              }}
            />
          ) : (
            <GiHamburgerMenu
              onClick={toggleSidebar}
              style={{
                cursor: "pointer",
                fontSize: "26px",
                transition: "all 0.4s ease",
              }}
            />
          )
        ) : (
          <a className="sidebar-toggle" onClick={toggleSidebar}>
            <i className="hamburger align-self-center"></i>
          </a>
        )}

        <div className="d-flex align-items-center gap-3 me-3 ms-3">
          <ChangeLanguage />
          <ChangeTheme />
        </div>
        <div
          className={`btn-nav-container d-flex align-items-center justify-content-center gap-3 ${language === "en" ? "ms-auto" : "me-auto"}`}
        >
          <Link
            to="/"
            className="btn btn-btn-outline-danger fw-bold logout-parrent border-1 home-btn"
            style={{ border: "solid 1px green" }}
          >
            <IoHomeOutline style={{ color: "green", fontSize: "24px" }} />
          </Link>
          <button
            className="btn fw-bold logout-parrent border-1 border-danger"
            onClick={logout}
          >
            <IoIosLogOut className="logout" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default TopNav;
