import { LogoMark, Wordmark } from "@/components/lp/logo-mark";
import { conversations, faq, gains, links, pilot, scope, steps } from "./content";
import { ConversationDemo } from "./conversation-demo";
import "./lead-engine.css";

const contactUrl = links.booking ?? links.instagram;
/** O mesmo texto em todos os botões de contato. */
const contactLabel = links.booking ? "Agendar uma conversa" : "Chamar no Instagram";

function ContactButton() {
  return (
    <a className="le-btn" href={contactUrl} target="_blank" rel="noopener noreferrer">
      {contactLabel}
    </a>
  );
}

function SecondButton() {
  return links.whatsappDemo ? (
    <a className="le-btn le-btn-line" href={links.whatsappDemo} target="_blank" rel="noopener noreferrer">
      Testar a IA no WhatsApp
    </a>
  ) : (
    <a className="le-btn le-btn-line" href="#demonstracao">
      Ver a IA atendendo
    </a>
  );
}

/** O motivo da marca, na vertical: pedidos soltos passam pelos dois traços e viram uma visita na agenda. */
function Flow() {
  const greetings = {
    en: "I need new flooring",
    pt: "Queria pintar a casa",
    es: "Quiero cambiar los gabinetes",
  };
  return (
    <figure className="le-flow">
      <div className="le-flow-in">
        {conversations.map((item) => (
          <div key={item.id} className="le-flow-msg">
            <span>{item.channel}</span>
            <p lang={item.id === "pt" ? "pt-BR" : item.id}>{greetings[item.id]}</p>
          </div>
        ))}
      </div>
      <svg className="le-flow-lines" viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M50 0C50 62 150 40 150 100" />
        <path d="M150 0V100" />
        <path d="M250 0C250 62 150 40 150 100" />
      </svg>
      <div className="le-flow-gate">Responde, entende e marca</div>
      <div className="le-flow-out" aria-hidden="true" />
      <div className="le-agenda">
        <div className="le-agenda-day">Sua terça-feira</div>
        <div className="le-slot">
          <time>7h</time>
          <span>Obra em Winter Park</span>
        </div>
        <div className="le-slot le-slot-new">
          <time>10h</time>
          <span>
            <strong>Visita: Emma R.</strong>
            Piso, 600 sq ft, Kissimmee
          </span>
        </div>
        <div className="le-slot">
          <time>13h</time>
          <span>Obra em Winter Park</span>
        </div>
      </div>
      <figcaption className="le-sr">
        Exemplo fictício: pedidos em inglês, português e espanhol chegam por canais diferentes, e um deles vira uma
        visita na agenda.
      </figcaption>
    </figure>
  );
}

export function LeadEngineLanding() {
  return (
    <div className="le" id="top">
      <header className="le-nav">
        <div className="le-wrap">
          <a className="le-brand" href="#top" aria-label="DeepFlowRun, início">
            <LogoMark size={32} alt="" />
            <Wordmark />
          </a>
          <nav aria-label="Seções">
            <a href="#demonstracao">Demonstração</a>
            <a href="#como-funciona">Como funciona</a>
            <a href="#perguntas">Perguntas</a>
          </nav>
          <a className="le-nav-cta" href={contactUrl} target="_blank" rel="noopener noreferrer">
            {contactLabel}
          </a>
        </div>
      </header>

      <main>
        <section className="le-hero">
          <div className="le-wrap">
            <div className="le-hero-copy">
              <h1>Seu cliente é respondido na hora, com você na obra.</h1>
              <p>
                O Lead Engine conversa em inglês, português ou espanhol, pergunta o que falta e marca a visita na sua
                agenda.
              </p>
              <div className="le-actions">
                <ContactButton />
                <SecondButton />
              </div>
              <p className="le-hero-for">
                Para brasileiros com empresa de piso, pintura, armários ou revestimento em Orlando e região.
              </p>
            </div>
            <Flow />
          </div>
        </section>

        <section className="le-section" id="demonstracao">
          <div className="le-wrap">
            <h2>Veja a IA atendendo</h2>
            <p className="le-lead">Três pedidos, três idiomas. Escolha uma conversa.</p>
            {links.video && (
              <video className="le-video" src={links.video} controls playsInline preload="metadata">
                Seu navegador não abre este vídeo.
              </video>
            )}
            <ConversationDemo />
          </div>
        </section>

        <section className="le-section le-after">
          <div className="le-wrap">
            <h2>O que muda no seu dia</h2>
            <ul className="le-gains">
              {gains.map((gain) => (
                <li key={gain.title}>
                  <h3>{gain.title}</h3>
                  <p>{gain.text}</p>
                </li>
              ))}
            </ul>
            <div className="le-actions">
              <ContactButton />
            </div>
          </div>
        </section>

        <section className="le-section le-muted" id="como-funciona">
          <div className="le-wrap">
            <h2>Um caminho só, do anúncio à visita</h2>
            <ol className="le-steps">
              {steps.map((step) => (
                <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="le-section">
          <div className="le-wrap">
            <h2>O que entra e o que não entra</h2>
            <div className="le-scope">
              {scope.map((group) => (
                <div key={group.title}>
                  <h3>{group.title}</h3>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="le-section le-dark">
          <div className="le-wrap le-pilot">
            <div>
              <h2>Piloto de 60 dias, sem multa</h2>
              <p className="le-lead">
                Somos uma operação nova nos Estados Unidos. Por isso abrimos só 3 vagas de fundador, com a implantação
                acompanhada de perto pelos sócios, Hector Siman e Rafael Figueiredo.
              </p>
            </div>
            <ol className="le-timeline">
              {pilot.map((mark) => (
                <li key={mark.when}>
                  <strong>{mark.when}</strong>
                  <span>{mark.text}</span>
                </li>
              ))}
            </ol>
            <p className="le-fine">
              Os dias 5 e 14 contam do recebimento dos seus acessos. O SMS depende da aprovação das operadoras.
            </p>
            <div className="le-actions">
              <ContactButton />
            </div>
          </div>
        </section>

        <section className="le-section" id="perguntas">
          <div className="le-wrap le-faq">
            <h2>Dúvidas comuns</h2>
            <div>
              {faq.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="le-section le-dark le-close">
          <div className="le-wrap">
            <h2>Traga os seus números. Mostramos a IA funcionando.</h2>
            <p className="le-lead">
              Em 25 minutos, vemos quantos pedidos ficam sem resposta hoje e se a conta fecha para a sua empresa.
            </p>
            <div className="le-actions">
              <ContactButton />
              {links.booking && (
                <a className="le-btn le-btn-line" href={links.instagram} target="_blank" rel="noopener noreferrer">
                  Chamar no Instagram
                </a>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="le-footer">
        <div className="le-wrap">
          <a className="le-brand" href="#top" aria-label="DeepFlowRun, início">
            <LogoMark size={28} alt="" />
            <Wordmark size={16} />
          </a>
          <ul>
            <li>
              <a href="mailto:contato@deepflowrun.com">contato@deepflowrun.com</a>
            </li>
            <li>
              <a href="https://www.instagram.com/deepflowrun" target="_blank" rel="noopener noreferrer">
                @deepflowrun
              </a>
            </li>
          </ul>
          <p>© 2026 DeepFlowRun</p>
        </div>
      </footer>
    </div>
  );
}
