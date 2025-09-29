// Consumer.js
import React, { useContext } from "react";
import AuthContext from "./Context";

const Navbar = () => {
  const { user, login, logout } = useContext(AuthContext);

  return (
    <div>
      {user.isLoggedIn ? (<button onClick={logout}>Logout</button>) : (
        <button onClick={login}>Login</button>
      )}
    </div>
  );
};

const Dashboard = () => {
  const { user } = useContext(AuthContext);

  return (
    <div>
      {user.isLoggedIn ? (
        <h2>Welcome, {user.name}</h2>
      ) : (
        <h2>Please log in</h2>
      )}
    </div>
  );
};

const Consumer = () => {
  return (
    <>
      <Navbar />
      <Dashboard />
    </>
  );
};

export default Consumer;
