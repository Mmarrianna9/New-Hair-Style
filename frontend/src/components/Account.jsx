import {useState} from "react";
import {Link} from "react-router-dom";
import {Eye,EyeOff} from "lucide-react";
import salon from "../assets/images/sfondo.jpg";
import "./Account.css";

export default function Account({register=false,demo=false,onSubmit,success,error}) {
  const [visible,toggle]=useState(false);
  const [notice,setNotice]=useState("");
  const [busy,setBusy]=useState(false);
  async function send(e){
    e.preventDefault();
    if(busy)return;
    const values=Object.fromEntries(new FormData(e.currentTarget));
    for(const key of Object.keys(values)) if(key!=="password") values[key]=values[key].trim();
    if(register && (!values.nome || !values.cognome))return setNotice("Inserisci nome e cognome.");
    if(register && !values.email && !values.telefono)return setNotice("Indica almeno un indirizzo email o un numero di telefono.");
    if(!register && !values.identifier)return setNotice("Inserisci il tuo identificativo.");
    if(demo)return setNotice("Simulazione completata. Nessun dato inviato.");
    setNotice("");
    setBusy(true);
    try {await onSubmit(values);} finally {setBusy(false);}
  }
  return <section className="nh-account">
    <div className="nh-access">
      <div className="nh-photo"><img src={salon} alt=""/><div>New Hair <em>Style</em><small>Treviso　 /　 Dal 2010</small></div></div>
      <div className="nh-fields">
        <small>Area clienti</small>
        <h1>{register?<>Crea il tuo <em>account</em></>:<>Accedi</>}</h1>
        {success?<p role="status">Registrazione completata. Tra poco potrai accedere.</p>:
        <form onSubmit={send} onChange={()=>setNotice("")} autoComplete={demo?"off":"on"}>
          {demo&&<p>Anteprima · Usa solo dati di esempio.</p>}
          {register?<><div className="nh-pair">
            <label>Nome<input name="nome" required autoComplete="given-name"/></label>
            <label>Cognome<input name="cognome" required autoComplete="family-name"/></label>
          </div>
          <fieldset><legend>Inserisci almeno uno dei due recapiti</legend>
            <label>Email<input name="email" type="email" autoComplete="email"/></label>
            <label>Telefono<input name="telefono" type="tel" autoComplete="tel"/></label>
          </fieldset></>:<label>Email, telefono o nome<input name="identifier" required autoComplete="username"/></label>}
          <div className="nh-secret">
            <label htmlFor="nh-pass">Password</label>
            <input id="nh-pass" name="password" type={visible?"text":"password"} required autoComplete={register?"new-password":"current-password"}/>
            <button type="button" aria-label={visible?"Nascondi password":"Mostra password"} onClick={()=>toggle(!visible)}>{visible?<EyeOff size={19}/>:<Eye size={19}/>}</button>
          </div>
          {(notice||error)&&<p role="status">{notice||error}</p>}
          <button type="submit" disabled={busy}>{busy?"Attendi…":register?"Crea account →":"Accedi →"}</button>
        </form>}
        <p>{register?"Hai già un account? ":"Prima volta qui? "}<Link to={register?"/login":"/register"}>{register?"Accedi":"Registrati"}</Link></p>
      </div>
    </div>
  </section>;
}
