import { LeafIcon } from "./icons";

function ValuesGroup() {
  return (
    <div className="values-group">
      <span>UM CORPO QUE TE DEIXE SEGURA</span><LeafIcon />
      <span>AJUSTAR OS PADRÕES</span><LeafIcon />
      <span>PRESENCIAL EM BELÉM · ONLINE</span><LeafIcon />
    </div>
  );
}

export function ValuesMarquee() {
  return (
    <div className="values-strip" aria-hidden="true" data-motion-zone>
      <div className="values-track" aria-hidden="true">
        <ValuesGroup />
        <ValuesGroup />
      </div>
    </div>
  );
}
