import { createContext, useContext, useState } from "react";

const ActiveItemContext = createContext();

const ActiveItemProvider = ({ children }) => {
  const [selectedItem, setSelectedItem] = useState({
    type: null,
    action: null,
    data: null,
  });

  const selectItem = (type, action, data = null) => {
    setSelectedItem({ type, action, data });
  };

  const clearItem = () => {
    setSelectedItem({ type: null, action: null, data: null });
  };

  return (
    <ActiveItemContext.Provider value={{ selectedItem, selectItem, clearItem }}>
      {children}
    </ActiveItemContext.Provider>
  );
};

const useActiveItem = () => {
  const context = useContext(ActiveItemContext);
  if (!context) {
    throw new Error("useActiveItem must be used within ActiveItemProvider");
  }
  return context;
};

export { useActiveItem, ActiveItemProvider };
