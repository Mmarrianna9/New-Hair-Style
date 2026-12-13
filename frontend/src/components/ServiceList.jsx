import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import catalog from "../catalog.json";

const groups = ["Tutti", "Taglio e styling", "Barba", "Colore", "Trattamenti"];
const euro = new Intl.NumberFormat("it-IT", {style:"currency", currency:"EUR",minimumFractionDigits:0});
function group(title) {
  if (/barba/i.test(title)) return groups[2];
  if (/post-color|trattamento|maschera|depilazione|permanente/i.test(title)) return groups[4];
  if (/color/i.test(title)) return groups[3];
  return groups[1];
}

export default function ServiceList() {
  const [items,setItems] = useState(catalog.services);
  const [filter,setFilter] = useState(groups[0]);
  const [offline,setOffline] = useState(false);
  useEffect(() => {
    const c = new AbortController();
    api.get("/services",{signal:c.signal,timeout:12000}).then(({data})=>{
      if (Array.isArray(data) && data.length) setItems(data);
      else setOffline(true);
    }).catch(()=>{ if (!c.signal.aborted) setOffline(true); });
    return () => c.abort();
  },[]);
  return <section className="nh-price">
    <header><small>New Hair Style　 /　 Treviso</small>
      <h1>Listino <em>trattamenti</em></h1>
      <div className="nh-filters">{groups.map(g=><button type="button" key={g} aria-pressed={g===filter} onClick={()=>setFilter(g)}>{g}</button>)}</div>
    </header>
    {offline && <p role="status">Listino dimostrativo. Aggiornamento online non disponibile.</p>}
    <ul>{items.filter(s=>filter===groups[0] || group(s.titolo)===filter).map(s=>
      <li key={s.id}><div><h2>{s.titolo}</h2><p>{s.descrizione}</p></div>
        <div><strong>{euro.format(s.prezzo)}</strong><p>{s.durataMinuti ?? s.durata_minuti} min</p></div>
      </li>)}</ul>
    <Link to="/booking">Prenota un appuntamento　↗</Link>
  </section>;
}
