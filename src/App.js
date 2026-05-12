import './App.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function App() {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {

    if (name === "") {
      setMessage("Please Enter Name");
    }

    else if (password === "") {
      setMessage("Please Enter Password");
    }

    else if (password.length < 6) {
      setMessage("Password must be 6 characters");
    }

    else {
      navigate("/home");
    }
  };

  return (
    <div className="App">

      <h1>Login Form</h1>

      <h2>{message}</h2>

      <input
        type="text"
        placeholder="Enter Name"
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        type="email"
        placeholder="Enter Email"
      />

      <br /><br />

      <input
        type={showPassword ? "text" : "password"}
        placeholder="Enter Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <br />

      <button
        className="small-btn"
        onClick={() => setShowPassword(!showPassword)}
      >
        {showPassword ? "Hide Password" : "Show Password"}
      </button>

      <br /><br />

      <button onClick={handleLogin}>
        Login
      </button>

    </div>
  );
}

export default App;