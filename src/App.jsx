import React from "react";
import Header from "./coponents/Header";
import { Outlet } from "react-router-dom";
import Footer from "./coponents/Footer";

const App = () => {
  return (
    <div>
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
};

export default App;
