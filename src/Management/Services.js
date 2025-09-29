import React from "react";

const Services = () => {
  const handleClick = (msg) => alert(msg);

  return (
    <div>
      <h2>Services</h2>
      <ul>
        <li>Developer 1 <button onClick={() => handleClick("Developer 1")}>Serve</button></li>
        <li>Developer 2 <button onClick={() => handleClick("Developer 2")}>Serve</button></li>
        <li>Developer 3<button onClick={() => handleClick("Developer 3")}>Serve</button></li>
        <li>Developer 4<button onClick={() => handleClick("Developer 4")}>Serve</button></li>
      </ul>
      <button onClick={() => handleClick("Contact Us Clicked")}>Contact Us</button>
    </div>
  );
};

export default Services;
