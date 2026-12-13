import {useState} from "react";
import {useNavigate} from "react-router-dom";
import api from "../api";
import Account from "./Account";

export default function Login({demo=false}) {
  const navigate=useNavigate();
  const [error,setError]=useState("");
  async function login({identifier,password}){
    setError("");
    try {
      const res=await api.post("/auth/login",{email:identifier,passwordHash:password});
      localStorage.setItem("user",JSON.stringify(res.data));
      navigate("/");
    } catch {setError("Accesso non riuscito. Controlla i dati e riprova.");}
  }
  return <Account demo={demo} error={error} onSubmit={login}/>;
}
