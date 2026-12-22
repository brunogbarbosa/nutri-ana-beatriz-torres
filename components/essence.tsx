import { ArrowUpRight, LeafIcon, MotionIcon } from "./icons";
import styles from "./essence.module.css";

const focuses = [
  { title: "Padrões que sabotam", detail: "Identificar e ajustar os padrões que sabotam a sua alimentação — a proposta que ela apresenta no perfil, sem promessa milagrosa.", Icon: LeafIcon },
  { title: "Método Flow", detail: "O acompanhamento nutricional dela, pensado como uma jornada: direcionamento para a sua rotina, sem dieta radical e sem viver no 8 ou 80.", Icon: MotionIcon },
  { title: "Presencial em Belém e online", detail: "Atendimento presencial em Belém (PA) e também online, para acompanhar você de onde estiver.", Icon: LeafIcon },
];

export function Essence() {
  return (
    <section className={styles.section} id="filosofia" tabIndex={-1} aria-labelledby="essence-heading">
      <div className="section-kicker" data-reveal><span>01 / A ESSÊNCIA</span></div>
      <div className={styles.content}>
        <div className={styles.intro}>
          <span className={styles.symbol} data-reveal><LeafIcon /></span>
          <h2 id="essence-heading" data-reveal="up">Construir,<br />sem <em>sabotagem.</em></h2>
          <p className={styles.note} data-reveal>Nada de promessa milagrosa: a ideia é construir hábitos que caibam na sua vida e que você consiga sustentar.</p>
        </div>
        <div className={styles.details}>
          <p className={styles.lead} data-reveal>Focos do atendimento</p>
          {focuses.map(({ title, detail, Icon }) => (
            <div className={styles.focus} data-reveal key={title}>
              <span className={styles.icon}><Icon /></span>
              <div><h3>{title}</h3><p>{detail}</p></div>
            </div>
          ))}
          <a className="text-link" href="#como-funciona" data-reveal>Veja como funciona <ArrowUpRight /></a>
        </div>
      </div>
    </section>
  );
}
