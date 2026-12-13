import { Link } from "react-router-dom";
import salon from "../assets/images/sfondo2.jpg";
import "./Recensioni.css";

const reviews = [
  ["Marco B.", "Professionalità e competenza straordinarie. Frequento il salone da anni e non deludono mai. Taglio perfetto e curato nei minimi dettagli."],
  ["Luca R.", "Ambiente accogliente e pulito. Oltre vent'anni di esperienza si vedono tutti nella precisione del servizio e nella consulenza d'immagine."],
  ["Andrea P.", "Servizio impeccabile per la barba e capelli. Staff gentile e sempre aggiornato sulle ultime tendenze. Consigliatissimo a Treviso!"]
];

export default function Recensioni() {
  return (
    <section id="recensioni" className="nh-reviews" aria-labelledby="reviews-title">
      <header>
        <small>New Hair Style　 /　 Treviso</small>
        <h1 id="reviews-title">Le parole <em>dei clienti</em></h1>
      </header>
      <div className="nh-quotes">
        {reviews.map(([name, text]) => (
          <figure key={name}>
            <div className="nh-rating">
              <span aria-hidden="true">“</span>
              <span role="img" aria-label="5 stelle su 5">★★★★★</span>
            </div>
            <blockquote>{text}</blockquote>
            <figcaption>{name}</figcaption>
          </figure>
        ))}
      </div>
      <div className="nh-visit">
        <img src={salon} alt="" />
        <h2>Ti aspettiamo <em>in salone</em></h2>
        <Link to="/booking">Prenota un appuntamento <span aria-hidden="true">↗</span></Link>
      </div>
    </section>
  );
}
