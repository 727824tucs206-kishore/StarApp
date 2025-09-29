import React from "react";
import Home from "./Home";
import Login from "./Login";
import Register from "./Register";
import About from "./About";
import Services from "./Services";
import Features from "./Features";
import Feedback from "./Feedback";

const App = () => {
  return (
    <div>
      <h1>Application view</h1>
      <Home /><hr />
      <Login /><hr />
      <Register /><hr />
      <About /><hr />
      <Services /><hr />
      <Features /><hr />
      <Feedback />
    </div>
  );
};

export default App;
