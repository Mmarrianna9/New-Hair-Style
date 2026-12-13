import {useEffect,useState} from "react";
import {useNavigate} from "react-router-dom";
import api from "../api";
import Account from "./Account";

export default function Register({demo=false}) {
  const navigate=useNavigate();
  const [error,setError]=useState("");
  const [success,setSuccess]=useState(false);
  useEffect(()=>{
    if(!success)return;
    const timer=setTimeout(()=>navigate("/login"),2000);
    return ()=>clearTimeout(timer);
  },[success,navigate]);
  async function register({nome,cognome,email,telefono,password}){
    setError("");
    try {
      await api.post("/auth/register",{nome:nome+" "+cognome,email:email||null,telefono:telefono||null,passwordHash:password});
      setSuccess(true);
    } catch {setError("Registrazione non riuscita. Riprova tra poco.");}
  }
  return <Account register demo={demo} error={error} success={success} onSubmit={register}/>;
}
