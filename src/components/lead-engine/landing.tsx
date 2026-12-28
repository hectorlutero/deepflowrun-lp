import { LogoMark, Wordmark } from "@/components/lp/logo-mark";
import { faq, gains, links, partners, pilot, scope, steps, trades } from "./content";
import { ConversationDemo } from "./conversation-demo";
import { Photo } from "./photo";
import { StepScene } from "./step-scene";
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

/** A cena da página: as mãos na obra e, em primeiro plano, o pedido andando sozinho. */
function HeroScene() {
  return (
    <figure className="le-hero-scene">
      <Photo
        name="abertura"
        alt="Mãos marcam o corte de uma régua de piso, com o martelo em primeiro plano e parte do chão sem piso."
        sizes="(min-width: 900px) 58vw, 100vw"
        first
      />
      <figcaption className="le-phone" data-simulacao>
        <span className="le-phone-head">
          <strong>Emma R.</strong>
          <span>Exemplo</span>
        </span>
        <span className="le-phone-in" lang="en">
          I need new flooring. About 600 sq ft.
        </span>
        <span className="le-phone-done">
          <strong>Visita marcada</strong>
          Terça, 10h, Kissimmee
        </span>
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
          <div className="le-hero-copy">
            <h1>Enquanto você está na obra, seu cliente é atendido.</h1>
            <p>
              Para brasileiros com empresa de Home Services em Orlando. O Lead Engine responde na hora, em inglês,
              português ou espanhol, e marca a visita.
            </p>
            <div className="le-actions">
              <ContactButton />
              <SecondButton />
            </div>
          </div>
          <HeroScene />
        </section>

        <section className="le-trades" aria-labelledby="ramos">
          <div className="le-wrap">
            <h2 id="ramos">Para quem trabalha com</h2>
            <ul>
              {trades.map((trade) => (
                <li key={trade.name}>
                  <Photo name={trade.photo} alt={trade.alt} sizes="(min-width: 720px) 280px, 46vw" />
                  <span>{trade.name}</span>
                </li>
              ))}
            </ul>
            <p className="le-fine">Fotos ilustrativas desta página, de banco de imagens. Não são obras de clientes.</p>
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
            <div className="le-actions">
              <ContactButton />
            </div>
          </div>
        </section>

        <section className="le-day">
          <Photo
            name="dia"
            alt="Pessoa com as duas mãos no acabamento de um armário de cozinha."
            sizes="(min-width: 900px) 55vw, 100vw"
          />
          <div className="le-day-copy">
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

        <section className="le-section" id="como-funciona">
          <div className="le-wrap">
            <h2>Um caminho só, do anúncio à visita</h2>
            <ol className="le-steps">
              {steps.map((step, index) => (
                <li key={step.title}>
                  <StepScene step={index} />
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="le-fine">Telas desenhadas como exemplo.</p>
          </div>
        </section>

        <section className="le-section le-white">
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
              <h2>
                <span className="le-big">60 dias</span> de piloto, sem multa
              </h2>
              <p className="le-lead">
                Somos uma operação nova nos Estados Unidos. Por isso abrimos só 3 vagas de fundador, com a implantação
                acompanhada de perto pelos dois sócios.
              </p>
              <ul className="le-partners">
                {partners.map((partner) => (
                  <li key={partner.name}>
                    <Photo name={partner.photo} alt={`Retrato de ${partner.name}.`} sizes="128px" />
                    <strong>{partner.name}</strong>
                  </li>
                ))}
              </ul>
              <div className="le-actions">
                <ContactButton />
              </div>
            </div>
            <div>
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

        <section className="le-close">
          <Photo name="pronto" alt="Cômodo vazio com o piso de madeira pronto e a luz da janela no chão." sizes="100vw" />
          <div className="le-wrap">
            <div className="le-close-copy">
              <h2>Traga os seus números. Mostramos a IA funcionando.</h2>
              <p>
                Em uma conversa curta, vemos quantos pedidos ficam sem resposta hoje e se a conta fecha para a sua empresa.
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
