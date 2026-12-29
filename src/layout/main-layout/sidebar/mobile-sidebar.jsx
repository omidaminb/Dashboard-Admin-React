import {
  MdCastForEducation,
  MdOutlineLocalPostOffice,
  MdOutlinePlayLesson,
  MdPercent,
} from "react-icons/md";
import { useAppContext } from "../../../context/app/app-context";
import { useLastPages } from "../../../context/las-page-context/last-page-context";
import { NavLink } from "react-router";
import { BiCategory } from "react-icons/bi";
import { FaChalkboardTeacher, FaRegUser } from "react-icons/fa";
import { BsTags } from "react-icons/bs";
import { useEffect } from "react";

const MobileSidebar = () => {
  const { showSidebar, toggleSidebar } = useAppContext();
  const { lastPages } = useLastPages();
  const lastCategoryPage = lastPages?.["course-categories"] || 1;

  // وقتی ساید بار وا شد دیگه بادی اسکرول نخوره
  useEffect(() => {
    if (showSidebar) {
      document.body.classList.add("sidebar-open");
    } else {
      document.body.classList.remove("sidebar-open");
    }
  }, [showSidebar]);

  return (
    <div
      className={`modal-sidebar ${showSidebar ? "show" : ""}`}
      onClick={toggleSidebar}
    >
      <div
        className={`sidebar-container-mobile ${!showSidebar ? "sidebar-collapsed" : ""}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="d-flex justify-content-center">
          <MdCastForEducation
            className="sidebar-logo"
            style={{ fontSize: "80px", marginTop: "2rem" }}
          />
        </div>
        <div className="sidebar-inner">
          <a className="sidebar-brand">
            <p className="sidebar-brand-text">پلتفرم آموزش آنلاین</p>
          </a>

          <ul className="sidebar-menu">
            <li className="sidebar-category">مدیریت دوره ها</li>

            <li className="sidebar-menu-item">
              <NavLink
                to="/"
                className="sidebar-link d-flex gap-1"
                onClick={toggleSidebar}
              >
                <MdOutlinePlayLesson className="sidebar-link-icon" />
                <span>همه دوره ها</span>
              </NavLink>
            </li>

            <li className="sidebar-menu-item">
              <NavLink
                to={`course-categories?page=${lastCategoryPage}`}
                className="sidebar-link d-flex gap-1"
                onClick={toggleSidebar}
              >
                <BiCategory className="sidebar-link-icon" />
                <span>دسته بندی دوره ها</span>
              </NavLink>
            </li>

            <li className="sidebar-menu-item">
              <a className="sidebar-link d-flex gap-1">
                <MdPercent
                  className="sidebar-link-icon"
                  onClick={toggleSidebar}
                />
                <span>تخفیف دوره ها</span>
              </a>
            </li>

            <li className="sidebar-category">مدیریت کاربران</li>

            <li className="sidebar-menu-item">
              <a className="sidebar-link d-flex gap-1">
                <FaChalkboardTeacher className="sidebar-link-icon" />
                <span>مدیریت مدرس ها</span>
              </a>
            </li>

            <li className="sidebar-menu-item">
              <a className="sidebar-link d-flex gap-1">
                <FaRegUser className="sidebar-link-icon" />
                <span>مدیریت دانشجوها</span>
              </a>
            </li>

            <li className="sidebar-category">مدیریت بلاگ</li>

            <li className="sidebar-menu-item">
              <a className="sidebar-link d-flex gap-1">
                <BsTags className="sidebar-link-icon" />
                <span>مدیریت تگ ها</span>
              </a>
            </li>

            <li className="sidebar-menu-item">
              <a className="sidebar-link d-flex gap-1">
                <MdOutlineLocalPostOffice className="sidebar-link-icon" />
                <span>مدیریت پست ها</span>
              </a>
            </li>
          </ul>
        </div>
        <div style={{ height: "70px" }}></div>
      </div>
    </div>
  );
};

export default MobileSidebar;
