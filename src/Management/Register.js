import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
   const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Registered successfully:\nName: ${username}\nEmail: ${email}`);
  };

  const handleNavigate =()=>{
    navigate("/Login");
  }

  return (
    <div><center>
     <h2>Register Page</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Username: </label>
          <input type="text" value={username} 
          onChange={(e) => setUsername(e.target.value)}/>
        </div>
        <div>
          <label>Email: </label>
          <input type="email" value={email}
          onChange={(e) => setEmail(e.target.value)}/>
        </div>
        <div>
          <label>Password: </label>
          <input type="password" value={pass}
          onChange={(e) => setPass(e.target.value)}/>
        </div>
        <button type="submit">Register</button>
      </form></center><br></br><br></br>
      <button onClick={handleNavigate}>Click</button>
    </div>
  );
};

export default Register;
