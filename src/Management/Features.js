import React from "react";

const Features = () => {
  return (
    <div>
      <h2>Features Page</h2>
      <ul>
        <li>Fast and Responsive</li>
        <li>Easy to Use</li>
        <li>Cross-Platform Support</li>
        <li>Secure and Reliable</li>
      </ul>
      <button onClick={() => alert("More features coming soon!")}>
        See More
      </button>
    </div>
  );
};

export default Features;
