import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './App.css';

function Login() {

  const [name, setName] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {
    navigate('/home');
  };

  return (
    <div className="App">

      <h1>Login Page</h1>

      <input
        type="text"
        placeholder="Enter Name"
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <button onClick={handleLogin}>
        Login
      </button>

    </div>
  );
}

export default Login;