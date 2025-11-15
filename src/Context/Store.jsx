import { createContext, useState } from "react";
import App from "../App";

export const context = createContext();

const Store = () => {
  const [store, setStore] = useState({
    loading: false,
    username: "",
    email: "",
    user: {}
  });
const handelRegister = async()=>{
  try {
    
  } catch (error) {
    
  }
}
  return (
    <context.Provider value={{ ...store, 
      handelRegister

     }}>
      <App />
    </context.Provider>
  );
};

export default Store;
