import {Link} from "react-router-dom";
import {MessageCircle} from "lucide-react";

export default function Footer({onOpenSidebar}){
  return <footer className="nh-end">
    <div>
      <div><Link to="/" className="nh-sign">New Hair <em>Style</em></Link><p>Via Roma 10, 31100 Treviso</p>
        <a href="tel:+39422123456">+39 422 123456</a> · <a href="https://www.google.com/maps/search/?api=1&query=New+Hair+Style+Via+Roma+Treviso" target="_blank" rel="noopener noreferrer">Mappa ↗</a></div>
      <nav aria-label="Salone"><h2>Il salone</h2><Link to="/services">Listino</Link><Link to="/reviews">Recensioni</Link><Link to="/booking">Prenota</Link></nav>
      <div><h2>Orari</h2><p>Martedì – sabato · 09:00 – 18:00</p><p>Domenica e lunedì chiuso</p>
        <button onClick={onOpenSidebar}><MessageCircle size={17}/> Apri la chat</button></div>
    </div>
    <small>© {new Date().getFullYear()} New Hair Style · Treviso</small>
  </footer>;
}
