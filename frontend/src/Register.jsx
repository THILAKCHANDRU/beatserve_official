import axios from "axios";
import { useState } from "react";

function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const register = async () => {
    try {
      const res = await axios.post(
        "http://10.81.159.182:5000/userauth/register",
        { username, password }
      );
      setMsg(res.data.message);
      console.log("registration response", res.data);
    } catch (err) {
      if(err.response){
      setMsg(err.response.data.message);
      console.log("error in registering user", err);
    }else{
      setMsg("Error connecting to server");
    }
    }
  };

  return (
    <div>
      <h1>RegisterUser</h1>
      <div>
        <label>Username</label>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => {
            setUsername(e.target.value);
          }}
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
          }}
        />
        {msg && <p>{msg}</p>}
        <button
          onClick={register}
        >
          Submit
        </button>
      </div>
    </div>
  );
}

export default Register;
