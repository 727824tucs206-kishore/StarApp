import React, { useState } from "react";
import axios from "axios";

const Post = () => {
  const [update, setUpdate] = useState([]);     

  const handleclick = () => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((result) => {
        console.log(result.data);
        setUpdate([...result.data]);  
 })
      .catch((err) => {
        console.log(err);
      });
  };

  const Remove = (value) => {
    setUpdate(update.filter((item) => item.id !== value));
  };

  const handleUpdate = (id, newName) => {
    axios
      .put(`https://jsonplaceholder.typicode.com/users/${id}`, {
        name: newName,
        email: `${newName}@gmail.com`
      })
      .then((result) => {
        setUpdate(
          update.map((item) =>
            item.id === id ? { ...item, name: newName, email: `${newName}@gmail.com` } : item
          )
        );
      })
      .catch((error) => {
        console.log(error.message);
      });
  };


  const handleInputChange = (id, value) => {
    setUpdate(update.map((item) => (item.id === id ? { ...item, name: value } : item)));
  };

  return (
    <>
      <div>
        <button onClick={handleclick}>GET</button>
      </div>
      <div>
        <ol>
          {update.map((value) => (
            <li key={value.id}>
              <input
                type="text"
                value={value.name}
                onChange={(e) => handleInputChange(value.id, e.target.value)}
              />
              {value.email}{" "}
              <button onClick={() => handleUpdate(value.id, value.name)}>Update</button>
              <button onClick={() => Remove(value.id)}>Remove</button>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
};

export default Post;
