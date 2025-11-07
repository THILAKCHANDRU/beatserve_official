import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import Register from "./Register"; 

function App() {
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const func = async () => {
      try {
        const res = await axios.get("http://10.81.159.182:5000/");
        setMsg(res.data);
      } catch (err) {
        console.error("error : ", err);
        setMsg("Error connecting to backend");
      }
    };
    func();
  }, []);

  return (
    <Router>
      <div style={{ color: "white", padding: "20px" }}>
        
        <nav style={{ marginBottom: "20px" }}>
          <Link to="/" style={{ marginRight: "20px", color: "cyan" }}>Home</Link>
          <Link to="/register" style={{ color: "cyan" }}>Register</Link>
        </nav>

        <Routes>
          <Route
            path="/"
            element={
              <div>
                <h1>BeatServe</h1>
                <p>Message: {msg}</p>
                <p>Welcome to BeatServe!</p>
              </div>
            }
          />
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
