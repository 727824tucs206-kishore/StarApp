import React, { useState } from 'react';

const Files = () => {
  const [store, setStore] = useState("");
  const [update, setUpdate] = useState([]);

  const handlesubmit = (e) => {
    e.preventDefault();
    if (store !== "") {
      setUpdate([...update, store]);
      setStore(""); 
    }
  };

  return (
    <div>
      <form onSubmit={handlesubmit}>
        <input
          type="text"
          value={store}
          onChange={(e) => setStore(e.target.value)}
          placeholder="Enter the name"
        />
        <button type="submit">Click</button>
      </form>
      <ol>
        {update.map((value, index) => (
          <li key={index}>{value}</li>
        ))}
      </ol>
    </div>
  );
};

export default Files;
