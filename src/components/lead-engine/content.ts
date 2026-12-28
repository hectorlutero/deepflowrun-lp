/** Textos da página do Lead Engine. Oferta e limites: lead-engine/contexto.md. Não prometer venda nem retorno. */

/** `null` esconde o botão ou o vídeo: a página nunca mostra um link que não funciona. */
export const links = {
  /** Agenda própria do Lead Engine, com horários de Orlando. A de `contact.ts` é a da demo do BI Agent. */
  booking: "https://calendar.app.google/7Q61dQ2i2ooe4ktH7" as string | null,
  instagram: "https://ig.me/m/deepflowrun",
  /** Só ligar com o número +1 real e a demonstração aberta ao público. */
  whatsappDemo: null as string | null,
  /** Vídeo de 60 a 90 segundos, com o aviso de simulação. Ex.: "/video/demo.mp4". */
  video: null as string | null,
};

export type Message = { from: "contact" | "agent"; text: string; audio?: string };
export type Field = { label: string; value: string; after: number };
export type Conversation = {
  id: "en" | "pt" | "es";
  tab: string;
  title: string;
  note: string;
  channel: string;
  name: string;
  messages: Message[];
  /** `after`: depois de quantas mensagens o painel preenche o campo. */
  fields: Field[];
  result: { text: string; person: boolean };
};

export const conversations: Conversation[] = [
  {
    id: "en",
    tab: "Inglês",
    title: "Do pedido à visita marcada",
    note: "Confere se você atende a região e oferece só horários livres da sua agenda.",
    channel: "Chat do site",
    name: "Emma R.",
    messages: [
      { from: "contact", text: "Hi! I need new flooring in my living room. About 600 sq ft." },
      { from: "agent", text: "Happy to help! What’s your ZIP code, so I can check that we serve your area?" },
      { from: "contact", text: "34741. Hoping to get it done next month." },
      { from: "agent", text: "We do serve Kissimmee. I can book an estimate visit for Tuesday at 10 AM or Wednesday at 2 PM. Which works best?" },
      { from: "contact", text: "Tuesday works." },
      { from: "agent", text: "You’re booked for Tuesday at 10 AM. See you then!" },
    ],
    fields: [
      { label: "Serviço", value: "Piso", after: 1 },
      { label: "Tamanho", value: "600 sq ft", after: 1 },
      { label: "Região", value: "Kissimmee, 34741", after: 3 },
      { label: "Prazo", value: "Mês que vem", after: 3 },
    ],
    result: { text: "Visita na terça, às 10h", person: false },
  },
  {
    id: "pt",
    tab: "Português",
    title: "Entende áudio e não chuta preço",
    note: "Quando perguntam o valor, ela oferece a visita. Quem dá o preço é você.",
    channel: "WhatsApp",
    name: "João P.",
    messages: [
      { from: "contact", audio: "0:09", text: "Oi, queria pintar a casa por dentro, uns 1.200 square feet. Não tenho pressa." },
      { from: "agent", text: "Oi! Fazemos pintura interna, sim. Qual é o ZIP code da casa, para eu conferir se atendemos a sua região?" },
      { from: "contact", text: "32835. Quanto fica, mais ou menos?" },
      { from: "agent", text: "O valor depende de ver o espaço, então a equipe passa na visita. Consigo quinta às 9h ou sexta às 13h. Qual fica melhor?" },
      { from: "contact", text: "Quinta de manhã." },
      { from: "agent", text: "Marcado: quinta-feira, às 9h. Até lá!" },
    ],
    fields: [
      { label: "Serviço", value: "Pintura interna", after: 1 },
      { label: "Tamanho", value: "1.200 sq ft", after: 1 },
      { label: "Prazo", value: "Sem pressa", after: 1 },
      { label: "Região", value: "Orlando, 32835", after: 3 },
    ],
    result: { text: "Visita na quinta, às 9h", person: false },
  },
  {
    id: "es",
    tab: "Espanhol",
    title: "Pediu uma pessoa, ela para",
    note: "A conversa passa para você com o que já foi dito. Ninguém repete a história.",
    channel: "Instagram",
    name: "Lucía M.",
    messages: [
      { from: "contact", text: "Hola, quiero cambiar los gabinetes de la cocina. Son unos 12." },
      { from: "agent", text: "¡Hola! Con gusto. ¿Cuál es tu código postal, para confirmar que atendemos tu zona?" },
      { from: "contact", text: "32822, y es para este mes. ¿Puedo hablar con una persona?" },
      { from: "agent", text: "Claro. Ya avisé al equipo, y una persona te responde por aquí." },
    ],
    fields: [
      { label: "Serviço", value: "Armários", after: 1 },
      { label: "Tamanho", value: "12 armários", after: 1 },
      { label: "Região", value: "Orlando, 32822", after: 3 },
      { label: "Prazo", value: "Este mês", after: 3 },
    ],
    result: { text: "Esperando você responder", person: true },
  },
];

export const partners = [
  { name: "Hector Siman", photo: "hector" },
  { name: "Rafael Figueiredo", photo: "rafael" },
] as const;

export const trades = [
  { name: "Piso", photo: "piso", alt: "Mãos assentam um piso de madeira escura." },
  { name: "Pintura", photo: "pintura", alt: "Pessoa cola fita azul na parede antes da pintura." },
  { name: "Armários", photo: "armarios", alt: "Armários de cozinha brancos, já instalados." },
  { name: "Revestimento", photo: "revestimento", alt: "Mão com luva ajusta niveladores entre placas de revestimento." },
] as const;

export const gains = [
  { title: "Você não para a obra para responder", text: "A IA cuida da primeira conversa. Você assume quando quiser." },
  {
    title: "O idioma não trava o pedido",
    text: "O cliente escreve em inglês, português ou espanhol. No painel, serviço, tamanho e prazo aparecem em português.",
  },
  {
    title: "A visita já começa adiantada",
    text: "O que o cliente contou está no pedido: serviço, tamanho, prazo e endereço.",
  },
];

export const steps = [
  { title: "Anúncio", text: "Campanha no Instagram e no Facebook, na sua região." },
  { title: "Página", text: "Suas obras e um botão para pedir orçamento." },
  { title: "Conversa", text: "A IA responde e pergunta serviço, tamanho, prazo e ZIP." },
  { title: "Visita", text: "Oferece um horário livre e coloca no seu Google Agenda." },
  { title: "Painel", text: "Cada pedido vira um cartão, do primeiro contato à obra." },
];

export const scope = [
  {
    title: "O que entregamos",
    items: [
      "Página com as suas obras",
      "Atendimento com IA em três idiomas",
      "Anúncios no Instagram e no Facebook",
      "Painel de pedidos e agenda de visitas",
      "Relatório toda segunda-feira",
    ],
  },
  {
    title: "O que fica com você",
    items: [
      "Fazer a visita, dar o preço e fechar a obra",
      "Enviar fotos das suas obras",
      "Mostrar a licença, quando o serviço exige",
      "Contar toda semana como foram os orçamentos",
    ],
  },
  {
    title: "O que não fazemos",
    items: [
      "Garantir número de vendas",
      "Mexer no seu WhatsApp pessoal",
      "Mandar mensagem para contatos antigos",
      "Fotografar ou filmar no local",
    ],
  },
];

export const pilot = [
  { when: "Dia 5", text: "Primeiros canais atendendo." },
  { when: "Dia 14", text: "Implantação completa." },
  { when: "60 dias", text: "Piloto, contado da campanha ligada. Avaliamos juntos os pedidos e as visitas." },
];

export const faq = [
  {
    q: "Quanto custa?",
    a: "São três partes: implantação, mensalidade e anúncios, que você paga direto à Meta. O SMS tem taxas próprias, pagas por você direto ao serviço de envio. Você recebe todos os valores por escrito antes do contrato.",
  },
  {
    q: "Preciso trocar meu número ou meu WhatsApp?",
    a: "Não mexemos no seu WhatsApp pessoal. O atendimento usa um número da sua empresa, e ele continua seu se o contrato acabar.",
  },
  {
    q: "E se a IA não souber responder?",
    a: "Ela passa a conversa para você ou para alguém da sua equipe, com tudo o que o cliente já disse. Você também pode assumir qualquer conversa quando quiser.",
  },
  {
    q: "Por onde meu cliente fala?",
    a: "Pelo WhatsApp, pelo Instagram e pelo chat da sua página. O SMS entra depois que as operadoras aprovam o registro da sua empresa.",
  },
  {
    q: "Para quais serviços funciona?",
    a: "Começamos com piso, pintura, armários e revestimento, em Orlando e região. Outros serviços, principalmente os que exigem licença, avaliamos na conversa.",
  },
  {
    q: "Vocês garantem resultado?",
    a: "Não prometemos venda. Fechar a obra depende da sua visita e do seu preço. Mostramos toda semana quantos pedidos chegaram e quantos viraram visita. Se a conta não fechar para a sua empresa, falamos isso antes de vender.",
  },
];
