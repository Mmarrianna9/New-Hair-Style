export default function Team({ masters, onOpenSidebar }) {
  return (
    <section className="nh-team" aria-labelledby="team-title">
      <style>{css}</style>
      <header><span>Il salone</span><h2 id="team-title">Le mani dietro <em>lo stile</em></h2></header>
      <div className="nh-portraits">
        {masters.map((person) => (
          <article key={person.id}>
            <figure><img loading="lazy" src={person.foto_url || ("/images/barbers/" + person.nome.toLowerCase() + ".jpg")} alt={person.nome}/></figure>
            <h3>{person.nome}</h3>
            <p>{person.biografia}</p>
            <button type="button" onClick={onOpenSidebar}>Prenota in chat <span aria-hidden="true">↗</span></button>
          </article>
        ))}
      </div>
      {!masters.length && <p role="status">Al momento i profili non sono disponibili.</p>}
    </section>
  );
}

const css = `
.nh-team{width:100%;background:#f8f4ec;color:#292522;text-align:left;padding:clamp(50px,6vw,104px) 6vw;font-family:system-ui,sans-serif}
.nh-team header,.nh-portraits{max-width:1450px;margin:auto}
.nh-team header span{display:flex;align-items:center;gap:14px;color:#865331;font:600 11px system-ui;letter-spacing:.24em;text-transform:uppercase}
.nh-team header span:before{content:"";height:1px;width:46px;background:#ae805b}
.nh-team h2{font:400 clamp(38px,4.6vw,74px)/1.08 Georgia,serif;letter-spacing:-.045em;margin:16px 0 42px}
.nh-team em{color:#94603b}
.nh-portraits{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:36px clamp(16px,1.8vw,32px)}
.nh-team article{display:flex;flex-direction:column}
.nh-team figure{aspect-ratio:4/5;margin:0;overflow:hidden;background:#e6d9cd;border-radius:4px}
.nh-team img{width:100%;height:100%;object-fit:cover;object-position:center 30%;transition:transform .55s}
@media(hover:hover) and (prefers-reduced-motion:no-preference){.nh-team article:hover img{transform:scale(1.04)}}
.nh-team h3{margin:19px 0 9px;font:400 clamp(28px,2.4vw,40px)/1.1 Georgia,serif;letter-spacing:-.03em}
.nh-team p{font:400 15px/1.58 system-ui;color:#5a5048;margin:0 0 22px}
.nh-team button{margin-top:auto;display:flex;justify-content:space-between;align-items:center;background:transparent;color:#784522;border:0;border-top:1px solid #cfbca9;padding:12px 0;font:600 14px system-ui;cursor:pointer}
.nh-team button span{font-size:20px}
.nh-team button:hover{color:#25190e;border-color:currentColor}
@media(max-width:1050px){.nh-portraits{grid-template-columns:repeat(3,1fr)}}
@media(max-width:740px){.nh-portraits{grid-template-columns:repeat(2,1fr)}}
@media(max-width:510px){.nh-portraits{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:12px}.nh-team article{flex:0 0 83%;scroll-snap-align:start}.nh-team h2{margin-bottom:26px}}
`;
