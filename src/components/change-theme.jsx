import React from "react";
import { AiFillSun } from "react-icons/ai";
import { AiFillMoon } from "react-icons/ai";
import { useAppContext } from "../context/app/app-context";

const ChangeTheme = () => {
  const { theme, changeTheme } = useAppContext();

  const changeThemeHandler = () => {
    changeTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <button className="theme-toggle" onClick={changeThemeHandler}>
      <div className={theme === "light" ? "theme-icon-hidden" : ""}>
        <AiFillSun className="sun-icon" />
      </div>
      <div className={theme === "dark" ? "theme-icon-hidden" : ""}>
        <AiFillMoon className="moon-icon" />
      </div>
    </button>
  );
};

export default ChangeTheme;
