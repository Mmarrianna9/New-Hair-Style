import {useEffect,useRef,useState} from "react";
import {Link} from "react-router-dom";
import {X,Send,CalendarDays} from "lucide-react";
import chatApi from "../chatApi";
import "./ChatFooter.css";

export default function BookingSidebar({isOpen,onClose,demo=false}) {
  const panel=useRef(null), log=useRef(null);
  const [history,update]=useState(["Ciao! Vuoi conoscere i turni di un professionista? Scrivi il suo nome oppure scegli una data."]);
  const [pending,wait]=useState(false);
  const [picker,show]=useState(false);
  useEffect(()=>{
    if(!isOpen)return;
    const dialog=panel.current;
    dialog.showModal();
    const before=document.body.style.overflow;
    document.body.style.overflow="hidden";
    return ()=>{ dialog.close(); document.body.style.overflow=before; };
  },[isOpen]);
  useEffect(()=>{log.current.scrollTop=log.current.scrollHeight;},[history,pending,isOpen,picker]);
  async function send(e){
    e.preventDefault();
    const form=e.currentTarget;
    const value=form.elements.text.value.trim();
    if(!value||pending)return;
    const message=picker?value.replace("T"," "):value;
    form.reset();
    update(old=>[...old,message]);
    wait(true);
    try{
      const data=demo?{reply:"Esempio di turno del salone · Martedì – sabato, 09:00 – 18:00. Per scegliere un trattamento apri Prenota.",show_picker:false}:
        (await chatApi.post("/chat",{message,username:localStorage.getItem("username")||null},{timeout:90000})).data;
      update(old=>[...old,String(data.reply||"Riprova tra poco.").replaceAll("**","").replace(/(\d{1,2}:\d{2}):(?=\s)/g,"$1")]);
      show(Boolean(data.show_picker));
    }catch{update(old=>[...old,"Non riesco a collegarmi al salone. Riprova tra poco."]);show(false);}
    finally{wait(false);}
  }
  return <dialog ref={panel} className="nh-chat" aria-labelledby="nh-title" onCancel={onClose} onClick={e=>{if(e.target===panel.current)onClose();}}>
    <div className="nh-window">
      <header><div><small>New Hair Style</small><h2 id="nh-title">Assistente del salone</h2></div>
        <button aria-label="Chiudi chat" onClick={onClose}><X size={21}/></button></header>
      <div role="log" aria-label="Conversazione" ref={log} className="nh-log">
        {history.map((line,i)=><p key={i} className={i%2?"nh-me":""}>{line}</p>)}
        {pending&&<p role="status">Attendo la risposta del salone…</p>}
      </div>
      <div className="nh-controls">
        <p>{demo?"Anteprima · Risposte simulate":"I turni sono indicativi. Completa la prenotazione nel modulo."}</p>
        <div><button disabled={pending} onClick={()=>show(!picker)}><CalendarDays size={16}/> {picker?"Scrivi un messaggio":"Scegli data e ora"}</button>
        <Link to="/booking" onClick={onClose}>Prenota ↗</Link></div>
        <form onSubmit={send}>
          <input key={String(picker)} required name="text" type={picker?"datetime-local":"text"} aria-label={picker?"Data e ora":"Messaggio"} placeholder="Scrivi un messaggio…" disabled={pending}/>
          <button type="submit" disabled={pending} aria-label="Invia"><Send size={19}/></button>
        </form>
      </div>
    </div>
  </dialog>;
}
