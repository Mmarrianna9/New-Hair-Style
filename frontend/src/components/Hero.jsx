import { useState } from "react";
import { Link } from "react-router-dom";
import first from "../assets/images/sfondo.jpg";
import second from "../assets/images/sfondo2.jpg";

export default function Hero({ onOpenSidebar }) {
  const [slide, setSlide] = useState(0);
  return (
    <section className="nh-hero">
      <style>{css}</style>
      <img src={slide ? second : first} alt="" />
      <div className="nh-copy">
        <div className="nh-kicker">Treviso &nbsp; / &nbsp; Dal 2010</div>
        <h1>New Hair <em>Style</em></h1>
        <p>Taglio, colore e cura dei capelli e barba.<br/>Il tuo salone in via Roma, a Treviso.</p>
        <div className="nh-actions">
          <button type="button" onClick={onOpenSidebar}>Prenota in chat &nbsp; ↗</button>
          <Link to="/services">Scopri il listino</Link>
        </div>
      </div>
      <button className="nh-switch" type="button" aria-label="Cambia fotografia" onClick={() => setSlide(1-slide)}>0{slide+1}　/　02　→</button>
    </section>
  );
}

const css = `
.nh-hero{position:relative;isolation:isolate;width:100%;margin-top:72px;display:grid;align-items:center;min-height:clamp(470px,69svh,770px);background:#201d19;color:#fff9ed;font-family:system-ui,sans-serif;text-align:left}
.nh-hero img,.nh-hero:after{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2}
.nh-hero:after{content:"";z-index:-1;background:linear-gradient(90deg,#181511f5,#201a15bd 36%,transparent 84%),linear-gradient(0deg,#18151166,transparent 35%)}
.nh-copy{padding:78px 7vw 100px}
.nh-kicker{display:flex;align-items:center;gap:15px;letter-spacing:.25em;text-transform:uppercase;font-size:11px;color:#edc29e}
.nh-kicker:before{content:"";width:48px;height:1px;background:currentColor}
.nh-copy h1{font:400 clamp(56px,7.8vw,130px)/1.06 Georgia,serif;letter-spacing:-.055em;margin:22px 0}
.nh-copy em{color:#edbf99}
.nh-copy p{font:400 clamp(16px,1.3vw,20px)/1.65 system-ui;color:#faf3e6;margin:0}
.nh-actions{display:flex;align-items:center;flex-wrap:wrap;gap:24px;margin-top:34px}
.nh-actions button,.nh-actions a,.nh-switch{font:550 14px system-ui;color:inherit;cursor:pointer}
.nh-actions button{background:linear-gradient(115deg,#cc9d76,#edc9a7);border-radius:6px;color:#211912;padding:16px 24px;border:0}
.nh-actions a{padding:10px 0;border-bottom:1px solid #dcb590;text-decoration:none}
.nh-switch{position:absolute;bottom:20px;right:5%;background:#18151199;border:1px solid #ffffff50;border-radius:30px;padding:13px 20px;font-size:12px}
.nh-hero button:hover{filter:brightness(1.13)}
@media(max-width:1000px){.nh-hero{margin-top:64px}}
@media(max-width:640px){.nh-hero{align-items:end;min-height:660px}.nh-hero:after{background:linear-gradient(0deg,#15120ff5 10%,#181511bc 51%,transparent 95%)}.nh-copy h1{font-size:15vw}.nh-actions{gap:16px}.nh-actions button{padding:15px}.nh-actions a{font-size:13px}}
`;
