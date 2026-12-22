import Image from "next/image";
import { ArrowUpRight } from "./icons";
import { site, bookingLink } from "@/lib/site";
import styles from "./hero.module.css";

// One original, unretouched photograph across every viewport.
const heroPortrait = {
  src: "/images/ana-hero.jpg",
  alt: "Retrato de Ana Beatriz Torres sorrindo, de roupa vinho de um ombro só, em frente a parede escura e porta de madeira",
};

export function Hero() {
  return (
    <section className={styles.hero} id="inicio" tabIndex={-1} aria-labelledby="hero-heading">
      <div className={styles.photograph}>
        <Image {...heroPortrait} fill sizes="(max-width: 700px) 100vw, 78vw" loading="eager" fetchPriority="high" />
      </div>
      <div className={styles.overlay} aria-hidden="true" />
      <svg className={styles.orbit} viewBox="0 0 600 900" fill="none" aria-hidden="true">
        <path d="M26 895V290C26 130 137 24 295 24s279 106 279 266v605" stroke="currentColor" strokeWidth=".7" pathLength="1" data-draw data-delay="600" />
      </svg>
      <div className={styles.copy}>
        <p className={styles.eyebrow} data-reveal="up" data-delay="80"><span /> ANA BEATRIZ TORRES · NUTRICIONISTA EM BELÉM</p>
        <h1 className={styles.heading} id="hero-heading">
          <span data-reveal="line" data-delay="160">Um corpo</span>{" "}
          <span data-reveal="line" data-delay="280">que te deixe</span>{" "}
          <em data-reveal="line" data-delay="400">segura.</em>
        </h1>
        <p className={styles.description} data-reveal="up" data-delay="520">Acompanhamento nutricional para ajustar os padrões que sabotam a sua alimentação e construir, passo a passo, uma relação mais segura com o seu corpo.</p>
        <a className={styles.cta} href={bookingLink()} target="_blank" rel="noopener noreferrer" data-reveal="up" data-delay="620">
          <span>Agendar consulta</span><span className={styles.ctaIcon}><ArrowUpRight /></span>
        </a>
        <p className={styles.availability} data-reveal="up" data-delay="700"><span /> Presencial em Belém · Online</p>
      </div>
      <div className={styles.bottom}>
        <a className={styles.discover} href="#filosofia"><span className={styles.scrollLine} /><span>CONHEÇA OS FOCOS DO ATENDIMENTO</span></a>
        <p>{site.name} <span>{site.profession}</span></p>
        <span className={styles.edition}>MÉTODO FLOW · BELÉM · ONLINE</span>
      </div>
    </section>
  );
}
