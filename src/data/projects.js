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
      "BGT Fit é um app de treino para Personal Trainers e seus alunos, em Flutter com Supabase no backend. O personal monta os treinos, mantém uma biblioteca de exercícios (padrão e personalizados) e acompanha as avaliações físicas dos alunos. O aluno executa o treino, registra séries e cargas, e acompanha evolução, XP e conquistas. A assinatura PRO, via Mercado Pago, libera um boneco 3D interativo de anatomia muscular e um ranking de constância entre os alunos.",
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
      "Capillaris é um sistema de gestão para clínicas de tratamento capilar, com apps separados para profissionais (Flutter) e para pacientes e administração (portal em React), além de uma API em FastAPI multi-tenant com controle de permissões por papel. Fiz com um colega: cuidamos de prontuário, agenda, tratamentos, fotos e faturamento, com conformidade LGPD (consentimento, exportação e anonimização de dados). O site institucional tem uma experiência 3D controlada por scroll, feita do zero com three.js.",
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
      "O Aureon é um app educacional para preparação de vestibular, com uma trilha gamificada por matéria: um mapa de fases com questões de múltipla escolha e de preencher lacuna, XP e moedas. Foi desenvolvido em equipe, junto com a Unicive e a UEM, multi-tenant para atender as duas instituições. Entrei principalmente na parte de Flutter: construí a feature de preencher lacuna e depois trabalhei nos testes automatizados end-to-end.",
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
    accent: "#ff4d1c",
    description:
      "Fuzuê é um jogo de mímica para jogar com amigos e família em festas, só precisa de um celular passando de mão em mão. As equipes se revezam mimicando palavras enquanto o time tenta adivinhar antes do tempo acabar, com categorias, dificuldade automática e placar final. Tem um Modo Maluco, rodada curta e caótica onde o mímico pode trocar no meio da jogada. Funciona offline como PWA e também tem build para Android.",
    technologies: ["React", "TypeScript", "Vite", "Tailwind", "Zustand", "Capacitor", "PWA"],
    image: "/projects/fuzue-logo.svg",
    // TODO: inserir vídeo de demonstração do Fuzuê aqui
    video: "",
    github: "",
    githubPrivate: true, // repositório privado, ainda em desenvolvimento
    demo: "https://fuzue-sandy.vercel.app",
  },
  {
    id: "apinasa",
    name: "ApiNasa",
    featured: false,
    accent: "#c9564a",
    description:
      "Projeto que fiz com um colega pra praticar Python e FastAPI: o NASA Explorer, um painel que integra várias APIs públicas da NASA, como APOD, Asteroids NeoWs, DONKI, EONET, EPIC e Satellite Situation Center, entre outras.",
    collaborative: true,
    technologies: ["Python", "FastAPI", "REST API"],
    image: "/projects/apinasa-cover.png",
    // TODO: inserir vídeo de demonstração do ApiNasa aqui
    video: "",
    github: "https://github.com/JoaoGarciaBarros/ApiNasa",
    demo: "",
  },
];
