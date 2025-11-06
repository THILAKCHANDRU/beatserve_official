import axios from "axios";
import { useEffect, useState } from "react";

function App(){
  const [msg,setMsg]=useState("");
  useEffect(()=>{
    const func = async () =>{
    try{
    const res = await axios.get("http://10.81.159.182:5000/")
    setMsg(res.data)
    }catch(err){
      console.error("error : ",err)
    setMsg("Error connecting to backend")
    }
  }
  func();
  },[])


return (
  <div>
    <h1>
      Beatserve
    </h1>
    <p style={{color: "white"}}>message : {msg}</p>
  </div>
)
}

export default App;
