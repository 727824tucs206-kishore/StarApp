import React, { useState } from "react";

const Feedback = () => {
  const [text, setText] = useState("");

  const handleSubmit = () => {
    alert("Feedback: " + text);
    setText("");
  };

  return (
    <div>
      <h2>Feedback</h2>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type feedback..."
      />
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
};

export default Feedback;
