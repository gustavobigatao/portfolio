import { useLayoutEffect, useRef, useState } from "react";
import { technologies } from "../data/technologies";
import Reveal from "./Reveal";
import { LOCAL_ICONS } from "./TechIcons";
import "./TechCarousel.css";

function TechIcon({ tech }) {
  const Local = LOCAL_ICONS[tech.icon];
  if (Local) return <Local />;
  return <img src={`https://cdn.simpleicons.org/${tech.icon}`} alt="" width={20} height={20} />;
}

export default function TechCarousel() {
  const wrapperRef = useRef(null);
  const trackRef = useRef(null);
  // Nenhuma duplicação fixa no array de dados: medimos a largura real de um
  // conjunto de ícones e calculamos em tempo real quantas cópias cabem na
  // tela, só o suficiente pra não sobrar buraco em monitores largos.
  const [copies, setCopies] = useState(2);

  useLayoutEffect(() => {
    function recalc() {
      const wrapper = wrapperRef.current;
      const track = trackRef.current;
      if (!wrapper || !track) return;
      const singleSetWidth = track.scrollWidth / copies;
      if (!singleSetWidth) return;
      const needed = Math.max(2, Math.ceil((wrapper.clientWidth * 2) / singleSetWidth));
      setCopies((current) => (current === needed ? current : needed));
    }
    recalc();
    window.addEventListener("resize", recalc);
    return () => window.removeEventListener("resize", recalc);
  }, [copies]);

  const track = Array.from({ length: copies }, () => technologies).flat();

  return (
    <section id="tecnologias" className="section section--tight tech">
      <div className="container">
        <Reveal>
          <h2 className="section-title section-title--sm">Tecnologias que uso</h2>
        </Reveal>
      </div>

      <p className="sr-only">
        {technologies
          .map((t) => (t.status === "learning" ? `${t.name} (estudando)` : t.name))
          .join(", ")}
      </p>

      <div className="tech-carousel" ref={wrapperRef}>
        <ul
          className="tech-carousel__track"
          aria-hidden="true"
          ref={trackRef}
          style={{ "--tech-copies": copies }}
        >
          {track.map((tech, i) => (
            <li key={`${tech.name}-${i}`} className="tech-carousel__item">
              <TechIcon tech={tech} />
              <span>
                {tech.name}
                {tech.status === "learning" && <em> · estudando</em>}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
