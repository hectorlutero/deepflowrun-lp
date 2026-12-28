import { Photo } from "./photo";

/** Miniaturas desenhadas de cada etapa. São exemplo, não captura de tela: o aviso fica visível no bloco. */
export function StepScene({ step }: { step: number }) {
  return (
    <div className={`le-scene le-scene-${step}`} aria-hidden="true">
      {step === 0 && (
        <div className="le-mini">
          <span className="le-mini-top">Patrocinado</span>
          <Photo name="pronto" alt="" sizes="220px" />
          <span className="le-mini-cta">Orçamento</span>
        </div>
      )}
      {step === 1 && (
        <div className="le-mini">
          <span className="le-mini-bar" />
          <Photo name="armarios" alt="" sizes="220px" />
          <span className="le-mini-line" />
          <span className="le-mini-cta">Orçamento</span>
        </div>
      )}
      {step === 2 && (
        <div className="le-mini-chat">
          <span>600 sq ft, living room</span>
          <span>What’s your ZIP code?</span>
          <span>34741</span>
        </div>
      )}
      {step === 3 && (
        <div className="le-mini-day">
          <strong>Terça</strong>
          <span>7h Obra</span>
          <span className="le-mini-new">10h Visita</span>
          <span>13h Obra</span>
        </div>
      )}
      {step === 4 && (
        <div className="le-mini-board">
          <span>Novo</span>
          <span>Visita</span>
          <span>Obra</span>
          <i>Lucía</i>
          <i className="le-mini-new">Emma</i>
          <i>João</i>
        </div>
      )}
    </div>
  );
}
