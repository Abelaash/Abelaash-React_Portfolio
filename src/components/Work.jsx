import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Eyebrow, Reveal } from "./Reveal";
import { work, workCategories, SUB_ORDER } from "../data/portfolio";

const ProjectCard = ({ p }) => {
  const inner = (
    <>
      <div className="proj-thumb">
        {p.img ? <img src={p.img} alt={p.t} /> : <span className="ph">{p.t[0]}</span>}
        <span className="proj-num">{p.n} — {p.sub || p.cat}</span>
      </div>
      <div className="proj-body">
        <div className="proj-top">
          <h3>{p.t}</h3>
          <span className="yr">{p.y}</span>
        </div>
        <p>{p.desc}</p>
        <div className="proj-tags">
          {p.tags.map((t) => <span key={t}>{t}</span>)}
        </div>
      </div>
      {(p.link || p.route) && <div className="proj-arrow">{p.route ? "→" : "↗"}</div>}
    </>
  );

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      {p.route ? (
        <Link to={p.route} className="proj proj-link">{inner}</Link>
      ) : p.link ? (
        <a href={p.link} target="_blank" rel="noreferrer" className="proj proj-link">{inner}</a>
      ) : (
        <div className="proj">{inner}</div>
      )}
    </motion.div>
  );
};

const Work = () => {
  const [filter, setFilter] = useState("All");
  const filtered = work.filter((w) => filter === "All" || w.cat === filter);
  // Group into subsections only when every card in view has a `sub`.
  const groups = filter !== "All" && filtered.length && filtered.every((w) => w.sub)
    ? SUB_ORDER.map((s) => ({ s, items: filtered.filter((w) => w.sub === s) })).filter((g) => g.items.length)
    : null;

  return (
    <section className="block" id="work">
      <div className="wrap">
        <Eyebrow num="(02)">Selected work</Eyebrow>
        <Reveal className="work-head">
          <h2>Things I've built</h2>
          <span className="count">— twenty+ projects</span>
        </Reveal>
        <Reveal className="filters" delay={0.05}>
          {workCategories.map((c) => (
            <button key={c} className={`filter ${c === filter ? "active" : ""}`} onClick={() => setFilter(c)}>{c}</button>
          ))}
        </Reveal>
        {groups ? (
          groups.map((g) => (
            <div key={g.s} className="work-sub">
              <h3 className="work-sub-head">{g.s}<span>{String(g.items.length).padStart(2, "0")}</span></h3>
              <motion.div layout className="work-grid">
                {g.items.map((p) => <ProjectCard key={p.n} p={p} />)}
              </motion.div>
            </div>
          ))
        ) : (
          <motion.div layout className="work-grid">
            {filtered.map((p) => <ProjectCard key={p.n} p={p} />)}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Work;