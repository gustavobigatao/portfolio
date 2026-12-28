// Edite este arquivo para atualizar os projetos exibidos no portfólio.
// image/video: caminhos para mídia (ex: "/projects/bgtfit-cover.jpg"). Deixe "" enquanto não tiver.
// github/demo: links externos. Deixe "" enquanto não tiver.

export const projects = [
  {
    id: "bgt-fit",
    name: "BGT Fit",
    featured: true,
    accent: "#b3211c",
    description:
      "Aplicativo de treino para personal trainers e seus alunos, desenvolvido em Flutter com Supabase no backend. O personal monta treinos, mantém uma biblioteca de exercícios padrão e personalizados, e acompanha as avaliações físicas de cada aluno. O aluno executa o treino, registra séries e cargas, e acompanha evolução, XP e conquistas. A assinatura PRO, integrada ao Mercado Pago, libera um boneco 3D interativo de anatomia muscular e um ranking de constância entre os alunos.",
    technologies: ["Flutter", "Dart", "Supabase", "PostgreSQL", "3D", "Mercado Pago", "Git"],
    image: "/projects/bgt-fit-logo.png",
    // TODO: trocar pelo vídeo de demonstração quando quiser voltar a mostrá-lo (ex: "/projects/bgt-fit-demo.mp4")
    video: "",
    github: "",
    githubPrivate: true, // repositório privado, ainda em fase de testes
    demo: "https://propaganda.bgtfit.com.br",
  },
  {
    id: "capillaris",
    name: "Capillaris",
    featured: false,
    accent: "#775a19",
    description:
      "Sistema de gestão para clínicas de tratamento capilar, com aplicativos separados para profissionais (Flutter) e para pacientes e administração (portal em React), além de uma API em FastAPI multi-tenant com controle de permissões por papel. Desenvolvido em dupla, cobrindo prontuário, agenda, tratamentos, fotos e faturamento, com conformidade à LGPD (consentimento, exportação e anonimização de dados). O site institucional tem uma experiência 3D controlada por scroll, construída do zero com three.js.",
    collaborative: true,
    technologies: ["FastAPI", "Flutter", "React", "PostgreSQL", "Three.js", "JWT", "Git"],
    image: "/projects/capillaris-logo.svg",
    // TODO: inserir vídeo de demonstração do Capillaris aqui
    video: "",
    github: "",
    githubPrivate: true, // repositório privado (projeto em equipe)
    demo: "",
  },
  {
    id: "aureon",
    name: "Aureon",
    featured: false,
    accent: "#6ba384",
    description:
      "Aplicativo educacional para preparação de vestibular, com trilha gamificada por matéria: um mapa de fases com questões de múltipla escolha e de preenchimento de lacunas, XP e moedas. Desenvolvido em equipe, em parceria com a Unicive e a UEM, com arquitetura multi-tenant para atender as duas instituições. Atuei principalmente na parte de Flutter, implementando a funcionalidade de preenchimento de lacunas e os testes automatizados end-to-end.",
    collaborative: true,
    technologies: ["Flutter", "Dart", "Supabase", "Provider", "Git"],
    image: "/projects/aureon-logo.png",
    // TODO: inserir vídeo de demonstração do Aureon aqui
    video: "",
    github: "",
    githubPrivate: true, // repositório privado (projeto institucional com a Unicive/UEM)
    demo: "",
  },
  {
    id: "fuzue",
    name: "Fuzuê",
    featured: false,
    accent: "#cc6a2e",
    description:
      "Jogo de mímica para grupos, pensado para festas e encontros com amigos e família, jogado a partir de um único celular passando de mão em mão. As equipes se revezam mimicando palavras enquanto o time tenta adivinhar antes do tempo acabar, com categorias, dificuldade automática e placar final. Inclui o Modo Maluco, uma variação de rodada curta em que o mímico pode ser trocado no meio da jogada. Funciona offline como PWA e também tem build para Android.",
    technologies: ["React", "TypeScript", "Vite", "Tailwind", "Zustand", "Capacitor", "PWA"],
    image: "/projects/fuzue-logo.svg",
    // TODO: inserir vídeo de demonstração do Fuzuê aqui
    video: "",
    github: "",
    githubPrivate: true, // repositório privado, ainda em desenvolvimento
    demo: "https://fuzuebr.vercel.app",
  },
  {
    id: "fuzue-business",
    name: "Fuzuê Business",
    featured: false,
    accent: "#b23a2e",
    description:
      "Spin-off do Fuzuê voltado ao público corporativo, com conteúdo e interface em inglês para mercado internacional. Mantém a mesma base técnica do jogo original, mas com cartas e categorias adaptadas ao ambiente de trabalho (jargão, cargos, filmes e séries de negócios) e os mesmos três modos de jogo. Publicado como PWA, com build para Android.",
    technologies: ["React", "TypeScript", "Vite", "Tailwind", "Zustand", "Capacitor", "PWA"],
    image: "/projects/fuzue-business-logo.svg",
    video: "",
    github: "",
    githubPrivate: true, // repositório privado
    demo: "https://fuzue-business.vercel.app",
  },
  {
    id: "apinasa",
    name: "ApiNasa",
    featured: false,
    accent: "#c9564a",
    description:
      "NASA Explorer, um painel que integra diversas APIs públicas da NASA, como APOD, Asteroids NeoWs, DONKI, EONET, EPIC e Satellite Situation Center, entre outras. Desenvolvido em dupla como projeto de prática em Python e FastAPI.",
    collaborative: true,
    technologies: ["Python", "FastAPI", "REST API"],
    image: "/projects/apinasa-cover.png",
    // TODO: inserir vídeo de demonstração do ApiNasa aqui
    video: "",
    github: "https://github.com/JoaoGarciaBarros/ApiNasa",
    demo: "",
  },
];
