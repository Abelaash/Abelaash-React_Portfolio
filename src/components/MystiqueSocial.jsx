import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import drinks1 from "../assets/mystique-social/drinks-1.jpg";
import drinks2 from "../assets/mystique-social/drinks-2.jpg";
import drinks3 from "../assets/mystique-social/drinks-3.jpg";
import drinks4 from "../assets/mystique-social/drinks-4.jpg";
import drinks5 from "../assets/mystique-social/drinks-5.jpg";
import drinks6 from "../assets/mystique-social/drinks-6.jpg";
import valentinesPoster from "../assets/mystique-social/valentines-poster.jpg";
import valentinesVideo from "../assets/mystique-social/valentines.mp4";
import bestsellers from "../assets/mystique-social/bestsellers.jpg";
import eid from "../assets/mystique-social/eid.jpg";

// Same order as /pdf/MystiqueSocial.pdf
const stories = [
  { img: drinks1, label: "Classic Mojito" },
  { img: drinks2, label: "Piña Colada" },
  { img: drinks3, label: "Raspberry Mojito" },
  { img: drinks4, label: "Mystique Blue Rose" },
  { img: drinks5, label: "Blue Curaçao" },
  { img: drinks6, label: "Lychee Peach Bliss" },
  { video: valentinesVideo, img: valentinesPoster, label: "Valentine's Party · animated" },
  { img: bestsellers, label: "Our Best Seller" },
  { img: eid, label: "Eid Mubarak" },
];

const MystiqueSocial = () => {
  // Respect "reduce motion": show the poster with controls instead of autoplaying.
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setReduceMotion(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false);
  }, []);

  return (
    <div className="detail case">
      <Link to="/" className="back">← Back to portfolio</Link>
      <p className="case-kicker">Canva · Instagram Stories · 2024</p>
      <h1>Mystique Resto — Instagram Content<span className="accent">.</span></h1>
      <p className="lead">
        Instagram stories for Mystique Resto &amp; Lounge in Milton, ON: a six-part
        cocktail feature series, an animated Valentine's Party promotion for 50% off
        mocktails, a best-seller spotlight and a seasonal Eid greeting.
      </p>

      <div className="story-grid">
        {stories.map((s) => (
          <figure className="story" key={s.label}>
            {s.video ? (
              <video
                src={s.video}
                poster={s.img}
                muted
                loop
                playsInline
                autoPlay={!reduceMotion}
                controls={reduceMotion}
                preload="metadata"
                aria-label={s.label}
              />
            ) : (
              <img src={s.img} alt={`${s.label} — Mystique Instagram story`} loading="lazy" />
            )}
            <figcaption>{s.label}</figcaption>
          </figure>
        ))}
      </div>

      <div className="case-stack" style={{ marginTop: 32 }}>
        {["Canva", "Instagram Stories", "Promo", "Motion"].map((s) => <span key={s}>{s}</span>)}
      </div>

      <a href="/pdf/MystiqueSocial.pdf" target="_blank" rel="noreferrer" className="ghost-btn">
        Download all as PDF ↗
      </a>{" "}
      <a href="/#work" className="ghost-btn">See all work →</a>
    </div>
  );
};

export default MystiqueSocial;
