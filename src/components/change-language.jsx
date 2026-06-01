import React, { useEffect, useRef, useState } from "react";
import usFlag from "@assets/images/us.png";
import faFlag from "@assets/images/fa.png";
import { useAppContext } from "../context/app/app-context";
import useMediaQuery from "../hooks/media-query";

const ChangeLanguage = () => {
  const [show, setShow] = useState(false);
  const ref = useRef();
  const { language, changeLanguage } = useAppContext();

  const handleShowDropdown = () => {
    setShow((prev) => !prev);
  };
  const checkLanguageFaHndler = () => {
    changeLanguage("fa");
    setShow(false);
  };
  const checkLanguageEnHndler = () => {
    changeLanguage("en");
    setShow(false);
  };
  // یا
  // useEffect(() => {
  //   setShow(false);
  // }, [language]);

  useEffect(() => {
    const checkIfClickOutside = (e) => {
      if (show && ref.current && !ref.current.contains(e.target)) {
        setShow(false);
      }
    };

    document.addEventListener("mousedown", checkIfClickOutside);

    return () => {
      document.removeEventListener("mousedown", checkIfClickOutside);
    };
  }, [show]);

  return (
    <div ref={ref} className="dropdown">
      <a className="nav-flag dropdown-toggle" onClick={handleShowDropdown}>
        <img src={language === "fa" ? faFlag : usFlag} alt="English" />
      </a>
      <div
        className={`dropdown-menu dashboard-dropdown-menu  dropdown-menu-end ${show ? "show" : ""}`}
      >
        <a
          className="dropdown-item fw-bolder d-flex align-items-center gap-2"
          style={{ textAlign: language === "fa" ? "right" : "left" }}
          onClick={checkLanguageFaHndler}
        >
          <img src={faFlag} alt="Farsi" width="20" className="ms-2" />
          <span className="align-middle">فارسی</span>
        </a>
        <a
          className="dropdown-item fw-bolder d-flex align-items-center gap-2"
          style={{ textAlign: language === "fa" ? "right" : "left" }}
          onClick={checkLanguageEnHndler}
        >
          <img src={usFlag} alt="Farsi" width="20" className="ms-2" />
          <span className="align-middle">English</span>
        </a>
      </div>
    </div>
  );
};

export default ChangeLanguage;
