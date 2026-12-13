import {useEffect,useState} from "react";
import api from "../api";
import catalog from "../catalog.json";
import "./BookingForm.css";

const clock = n => String(Math.floor(n/60)).padStart(2,"0")+":"+String(n%60).padStart(2,"0");
const now = () => new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Rome",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}).format(new Date()).replace(" ","T");
const euros = new Intl.NumberFormat("it-IT",{style:"currency",currency:"EUR"});
export default function BookingForm({demo=false}) {
  const [data,setData] = useState(demo ? catalog : null);
  const [master,setMaster] = useState("");
  const [service,setService] = useState("");
  const [day,setDay] = useState("");
  const [time,setTime] = useState("");
  const [busy,setBusy] = useState(false);
  const [message,setMessage] = useState("");
  const [done,setDone] = useState(false);
  useEffect(()=>{
    if(demo) return;
    const c=new AbortController();
    const opts={signal:c.signal,timeout:60000};
    Promise.all([api.get("/admin/barbers",opts),api.get("/admin/services",opts)])
      .then(([a,b])=>{
        if(!Array.isArray(a.data)||!a.data.length||!Array.isArray(b.data)||!b.data.length) throw Error();
        setData({masters:a.data,services:b.data});
      }).catch(()=>{if(!c.signal.aborted)setMessage("Prenotazioni online non disponibili. Riprova tra poco.");});
    return ()=>c.abort();
  },[demo]);

  const person=data?.masters.find(m=>String(m.id)===master);
  const item=data?.services.find(s=>String(s.id)===service);
  const duration=Number(item?.durataMinuti ?? item?.durata_minuti ?? 0);
  const closed=day && new Date(day+"T12:00").getDay()<2;
  const slots=Array.from({length:36},(_,i)=>540+i*15).filter(t=>t+duration<=1080).map(clock).filter(t=>day+"T"+t>now());
  async function submit(e){
    e.preventDefault();
    if(busy||done)return;
    const contact=String(new FormData(e.currentTarget).get("contact")||"").trim();
    if(!person||!item||!day||closed||!slots.includes(time)||day+"T"+time<=now())return setMessage("Scegli una data e un orario validi.");
    if(demo){setDone(true);return;}
    if(!contact)return setMessage("Inserisci un recapito.");
    setBusy(true);
    try{
      await api.post("/appointments",{master:{id:person.id},service:{id:item.id},dataOraAppuntamento:day+"T"+time,recapitoContatto:contact,stato:"CONFERMATO"});
      setDone(true);
    }catch{setMessage("Invio non riuscito. Contatta il salone per verificare la prenotazione.");}
    finally{setBusy(false);}
  }
  return <section className="nh-res">
    <header><small>New Hair Style　 /　 Treviso</small><h1>Il tuo <em>appuntamento</em></h1></header>
    {!data?<p role="status">{message||"Caricamento dei servizi…"}</p>:
    <form onSubmit={submit} onChange={()=>setMessage("")}>
      <fieldset disabled={busy||done}>
        <legend>01　Scegli il professionista</legend>
        <div className="nh-people">{data.masters.map(m=><label key={m.id}>
          <input required type="radio" name="person" value={m.id} checked={master===String(m.id)} onChange={e=>{setMaster(e.target.value);setTime("");}}/>
          <img alt="" src={m.foto_url||"/images/barbers/"+m.nome.toLowerCase()+".jpg"}/>{m.nome}
        </label>)}</div>
        <label>02　Trattamento
          <select required value={service} onChange={e=>{setService(e.target.value);setTime("");}}>
            <option value="">Scegli dal listino</option>
            {data.services.map(s=><option key={s.id} value={s.id}>{s.titolo} · {euros.format(s.prezzo)}</option>)}
          </select>
        </label>
        <label>03　Data e orario
          <input required type="date" min={now().slice(0,10)} value={day} onChange={e=>{setDay(e.target.value);setTime("");}}/>
        </label>
        <p>Da martedì a sabato, 09:00 – 18:00 · Ora di Treviso</p>
        {day && (closed?<p>Il salone è chiuso. Scegli un altro giorno.</p>:!item?<p>Seleziona un trattamento per vedere gli orari.</p>:!slots.length?<p>Nessun orario per questa data.</p>:<>
          <p>Orari indicativi. La disponibilità va verificata con il salone.</p>
          <div className="nh-times">{slots.map(t=><button type="button" aria-pressed={time===t} key={t} onClick={()=>{setTime(t);setMessage("");}}>{t}</button>)}</div>
        </>)}
        {!demo && <label>04　Telefono o email<input name="contact" required type="text" placeholder="Il tuo recapito"/></label>}
      </fieldset>
      <aside><small>Riepilogo</small><h2>{person?.nome||"Il tuo salone"}</h2>
        <p>{item?.titolo||"Trattamento da scegliere"}</p>
        <p>{day?day.split("-").reverse().join("/"):"Data da scegliere"} {time && " · "+time}</p>
        <div>{duration?duration+" min":"Durata"}<strong>{item?euros.format(item.prezzo):"—"}</strong></div>
        {demo&&<p>Anteprima dimostrativa. Nessun dato verrà inviato.</p>}
        {message&&<p role="alert">{message}</p>}
        {done?<p role="status">{demo?"Simulazione completata. Nessun appuntamento registrato.":"Prenotazione registrata."}</p>:
        <button disabled={busy||!time||!person||!item}>{busy?"Invio…":demo?"Simula prenotazione":"Conferma prenotazione"}</button>}
        {done&&<button type="button" onClick={()=>{setDone(false);setTime("");}}>Nuova scelta</button>}
      </aside>
    </form>}
  </section>;
}
