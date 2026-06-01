import { createContext, useContext, useState } from "react";

const selectedItemContext = createContext();

const SelectedItemProvider = ({ children }) => {
  const [selectedItem, setSelectedItem] = useState({
    course: null,
    user: null,
  });

  return (
    <selectedItemContext.Provider value={{ selectedItem, setSelectedItem }}>
      {children}
    </selectedItemContext.Provider>
  );
};

const useSelectedItem = () => {
  const context = useContext(selectedItemContext);
  if (!context) {
    throw new Error("useLastPage must be used within LastPageProvider");
  }
  return context;
};

export { useSelectedItem, SelectedItemProvider };
