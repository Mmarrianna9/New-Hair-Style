import { useState, useRef, useEffect } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, ChevronDown, Calendar, Menu, X, User } from "lucide-react";

const mainLinks = [["Home", "/"], ["Listino", "/services"], ["Recensioni", "/reviews"]];
const contact = [["Chiama", "tel:+39422123456"], ["Indicazioni", "https://www.google.com/maps/search/?api=1&query=New+Hair+Style+Treviso"], ["Sito web", "/sitoweb/sito.html"]];
const account = [["Accedi", "/login"], ["Registrati", "/register"], ["Admin", "/admin"]];

function Logo() {
  return (
    <Link className="nh-brand" to="/" aria-label="New Hair Style, home">
      <svg viewBox="0 0 64 64" width="54" height="54" fill="currentColor" aria-hidden="true">
        <path d="M7 49h10v1H7zm4-34h1.7v34H11zM6 14h10l15 25V15h-5v-1h12v1h-5v36h-1L12 18l-2-3H6z"/>
        <path d="M47 14h12v1h-4v34h4v1H46v-1h4V15h-3z"/>
        <path d="M4 54C22 23 43 41 61 8 48 43 26 26 4 54Z"/>
        <path d="M6 57C24 34 44 43 58 20" fill="none" stroke="currentColor" strokeWidth=".8"/>
      </svg>
      <span>New Hair Style<small>Treviso</small></span>
    </Link>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState("");
  const nav = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const close = () => setOpen("");
  const toggle = id => setOpen(old => old === id ? "" : id);

  useEffect(() => {
    const outside = e => { if (!nav.current?.contains(e.target)) close(); };
    const screen = window.matchMedia("(max-width: 1000px)");
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    screen.addEventListener("change", close);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      screen.removeEventListener("change", close);
    };
  }, []);

  function links(items) {
    return items.map(([name, url]) => {
      if (url.startsWith("tel:")) return <a key={url} href={url}>{name}</a>;
      if (url.startsWith("https:") || url.endsWith(".html"))
        return <a key={url} href={url} target="_blank" rel="noopener noreferrer">{name} ↗</a>;
      return <NavLink key={url} to={url} end>{name}</NavLink>;
    });
  }

  function dropdown(id, label, items) {
    return <div className="nh-group">
      <button id={id} type="button" aria-expanded={open === id} onClick={() => toggle(id)}>
        {items === account && <User size={16}/>}{label}<ChevronDown size={14}/>
      </button>
      {open === id && <div className="nh-panel">{links(items)}</div>}
    </div>;
  }

  return <nav ref={nav} className="nh-bar" aria-label="Principale"
    onClick={e => { if (e.target.closest("a")) close(); }}
    onKeyDown={e => {
      if (e.key === "Escape" && open) {
        document.getElementById(open)?.focus();
        close();
      }
    }}>
    <style>{styles}</style>
    <div className="nh-row">
      {location.pathname !== "/" && <button className="nh-back" type="button" aria-label="Indietro"
        onClick={() => { close(); navigate(-1); }}><ArrowLeft size={18}/></button>}
      <Logo/>
      <div className="nh-desktop">
        {links(mainLinks)}
        {dropdown("nh-contact", "Contatti", contact)}
        {dropdown("nh-account", "Account", account)}
      </div>
      <NavLink className="nh-book" to="/booking"><Calendar size={16}/>Prenota</NavLink>
      <button id="nh-mobile" type="button" aria-label={open === "nh-mobile" ? "Chiudi menu" : "Apri menu"}
        aria-expanded={open === "nh-mobile"} onClick={() => toggle("nh-mobile")}>
        {open === "nh-mobile" ? <X/> : <Menu/>}
      </button>
      {open === "nh-mobile" && <div className="nh-panel nh-mobile-panel">
        {links(mainLinks)}<hr/>{links(contact)}<hr/>{links(account)}
      </div>}
    </div>
  </nav>;
}

const styles = `
.nh-bar{position:fixed;inset:0 0 auto;z-index:50;background:#1c1c1b;color:#faf3e6;border-bottom:1px solid #bc926959;font:500 14px/1.3 system-ui,sans-serif}
.nh-row,.nh-desktop,.nh-bar a,.nh-bar button{display:flex;align-items:center}
.nh-row{max-width:1480px;height:72px;margin:auto;padding:0 3vw;gap:18px}
.nh-bar a,.nh-bar button{gap:7px;min-height:44px;color:inherit;cursor:pointer;text-decoration:none;transition:color .2s,background .2s}
.nh-bar :is(a,button):focus-visible{outline:2px solid #efc399;outline-offset:3px}
.nh-bar :is(a,button):hover,.nh-bar [aria-current=page]:not(.nh-brand),.nh-bar [aria-expanded=true]{color:#e4b890}
.nh-bar .nh-brand{margin-right:auto;white-space:nowrap;gap:10px;font:normal 25px/1 Georgia,serif;letter-spacing:-.6px}
.nh-brand svg{color:#d9aa81}
.nh-brand small{display:flex;align-items:center;gap:9px;color:#dcaf86;font:500 9px/1 system-ui;letter-spacing:.42em;text-transform:uppercase;margin-top:7px}
.nh-brand small:before,.nh-brand small:after{content:"";height:1px;background:#ae815b;flex:1}
.nh-desktop{gap:clamp(18px,2.2vw,40px)}
.nh-desktop>a[aria-current]{box-shadow:inset 0 -1px #cf996c}
.nh-group{position:relative}
.nh-group:last-child{padding-left:22px;border-left:1px solid #ffffff24}
.nh-panel{position:absolute;right:0;top:calc(100% + 10px);min-width:184px;padding:8px;background:#252422;border:1px solid #bd93694a;border-radius:10px;box-shadow:0 15px 32px #0005}
.nh-panel a{padding:0 16px;border-radius:6px}
.nh-panel a:hover{background:#ffffff09}
.nh-bar .nh-row .nh-book{padding:0 21px;background:linear-gradient(115deg,#c99468,#e6bf99 58%,#d1a078);color:#201910;border-radius:6px;font-weight:650}
.nh-bar .nh-row .nh-book:hover{background:#f1cca7}
.nh-bar #nh-mobile,.nh-mobile-panel{display:none}
@media(max-width:1000px){
.nh-desktop{display:none}
.nh-bar #nh-mobile{display:flex;justify-content:center;width:44px}
.nh-row{gap:8px;padding:0 12px;height:64px}
.nh-mobile-panel{display:block;top:100%;right:8px;width:min(330px,95vw);max-height:calc(100dvh - 78px);overflow:auto}
.nh-panel hr{border:0;border-top:1px solid #ffffff22;margin:5px 12px}
.nh-bar .nh-brand{font-size:20px;gap:5px}
.nh-brand svg{width:39px}
.nh-brand small{font-size:8px}
.nh-bar .nh-row .nh-book{padding:0 13px;font-size:13px}
}
@media(max-width:440px){
.nh-book svg{display:none}
.nh-row{gap:4px;padding:0 6px}
.nh-bar .nh-brand{font-size:18px}
.nh-brand svg{width:32px}
.nh-bar .nh-row .nh-book{padding:0 10px}
.nh-back{justify-content:center;width:30px}
}
`;
