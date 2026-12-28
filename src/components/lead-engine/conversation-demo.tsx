"use client";

import { useEffect, useRef, useState } from "react";
import { conversations, type Message } from "./content";

const STEP_MS = 1400;

function Bubble({ message, lang }: { message: Message; lang: string }) {
  return (
    <li className={`le-msg le-msg-${message.from}`}>
      <span className="le-sr">{message.from === "agent" ? "IA: " : "Cliente: "}</span>
      {message.audio && (
        <span className="le-audio">
          <svg viewBox="0 0 120 20" aria-hidden="true">
            <path d="M2 4v12l9-6z" />
            {[6, 12, 8, 16, 10, 14, 6, 11, 17, 9, 13, 7, 15, 10, 5, 12, 8].map((h, i) => (
              <rect key={i} x={20 + i * 6} y={10 - h / 2} width="2.4" height={h} rx="1.2" />
            ))}
          </svg>
          Áudio, {message.audio}
        </span>
      )}
      <span lang={lang}>{message.text}</span>
    </li>
  );
}

/** As três conversas são escritas à mão. Abre completa; o botão só repete a chegada das mensagens. */
export function ConversationDemo() {
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState<number | null>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const conversation = conversations[active];
  const total = conversation.messages.length;
  const count = shown ?? total;

  useEffect(() => {
    if (shown === null) return;
    const timer = setTimeout(() => setShown(shown >= total ? null : shown + 1), STEP_MS);
    return () => clearTimeout(timer);
  }, [shown, total]);

  function choose(index: number) {
    setActive(index);
    setShown(null);
  }

  function onKeyDown(event: React.KeyboardEvent) {
    const move = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!move) return;
    event.preventDefault();
    const next = (active + move + conversations.length) % conversations.length;
    choose(next);
    tabs.current[next]?.focus();
  }

  const done = count >= total;

  return (
    <div className="le-demo">
      <div className="le-tabs" role="tablist" aria-label="Idioma da conversa" onKeyDown={onKeyDown}>
        {conversations.map((item, index) => (
          <button
            key={item.id}
            ref={(node) => {
              tabs.current[index] = node;
            }}
            type="button"
            role="tab"
            id={`conversa-${item.id}`}
            aria-selected={index === active}
            aria-controls="conversa"
            tabIndex={index === active ? 0 : -1}
            onClick={() => choose(index)}
          >
            {item.tab}
          </button>
        ))}
      </div>

      <div className="le-demo-body" role="tabpanel" id="conversa" aria-labelledby={`conversa-${conversation.id}`}>
        <div className="le-chat">
          <div className="le-chat-head">
            <strong>{conversation.name}</strong>
            <span>{conversation.channel}</span>
          </div>
          <ol className="le-msgs" data-simulacao>
            {conversation.messages.slice(0, count).map((message) => (
              <Bubble key={message.text} message={message} lang={conversation.id === "pt" ? "pt-BR" : conversation.id} />
            ))}
          </ol>
        </div>

        <div className="le-side">
          <h3>{conversation.title}</h3>
          <p>{conversation.note}</p>
          <div className="le-card">
            <div className="le-card-title">O que aparece no seu painel</div>
            <dl>
              {conversation.fields.map((field) => (
                <div key={field.label}>
                  <dt>{field.label}</dt>
                  <dd>{count >= field.after ? field.value : "…"}</dd>
                </div>
              ))}
            </dl>
            <div className={`le-result${done ? "" : " le-result-wait"}${conversation.result.person ? " le-result-person" : ""}`}>
              {done ? conversation.result.text : "Conversando"}
            </div>
          </div>
          <button type="button" className="le-replay" onClick={() => setShown(1)} disabled={shown !== null}>
            {shown === null ? "Ver as mensagens chegando" : "Mensagens chegando"}
          </button>
        </div>
      </div>
      <p className="le-fine">Conversas ilustrativas, com nomes fictícios. Não são de clientes reais.</p>
    </div>
  );
}
