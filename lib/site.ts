/*
  Conteúdo do site Humaniq · Jornal v2.
  Os textos foram copiados literalmente das referências aprovadas em
  docs/redesign-jornal-v2/. Os componentes só leem deste arquivo.
*/

export const site = {
  nome: "Humaniq",
  nomeCompleto: "Humaniq Consultoria de RH",
  local: "Manaus, Amazonas",
  dominio: "humaniq.net.br",
  url: "https://humaniq.net.br",
  faixa: [
    "Consultoria de RH",
    "Gestão de pessoas · Desenvolvimento humano · Segurança jurídica",
    "Há mais de 18 anos",
  ],
  ano: 2026,
} as const;

export const contato = {
  emailProposta: "marcela.viana@humaniq.net.br",
  emailAtendimento: "atendimento@humaniq.net.br",
  emailRecrutamento: "recrutamento@humaniq.net.br",
  whatsapp: "92 98472-7761",
  whatsappUrl: "https://wa.me/5592984727761",
  telefone: "92 98606-5621",
  telefoneUrl: "tel:+5592986065621",
  vagasUrl: "https://ats.abler.com.br/jobs/humaniq",
  instagramUrl: "https://www.instagram.com/humaniqq/",
  instagram: "@humaniqq",
  endereco: [
    "Rua Rio Içá, 191, Sala 304",
    "Nossa Senhora das Graças, Manaus/AM",
    "CEP 69053-100",
  ],
} as const;

/*
  Navegação em páginas (estrutura inspirada na DD&L Associados): cada assunto
  tem a sua página, e a home só resume e aponta para elas.
*/
export type ItemNav = {
  label: string;
  href: string;
  filhos?: { label: string; href: string }[];
};

export const nav: ItemNav[] = [
  { label: "Início", href: "/" },
  {
    label: "Sobre nós",
    href: "/sobre",
    filhos: [
      { label: "Quem somos", href: "/sobre#quem-somos" },
      { label: "Missão, visão e valores", href: "/sobre#missao" },
      { label: "Por que a Humaniq", href: "/sobre#diferenciais" },
      { label: "Na imprensa", href: "/sobre#imprensa" },
    ],
  },
  {
    label: "Equipe",
    href: "/equipe",
    filhos: [
      { label: "Liderança", href: "/equipe#lideranca" },
      { label: "Expediente", href: "/equipe#expediente" },
    ],
  },
  { label: "Frentes de atuação", href: "/frentes" },
  { label: "Fotos", href: "/fotos" },
  { label: "Carreiras", href: "/#carreiras" },
  { label: "Contato", href: "/contato" },
];

/** Faixa de foto no topo de cada página interna. */
export const banners = {
  sobre: { src: "/quem-somos-escritorio.jpg", posicao: "center 40%" },
  equipe: { src: "/foto-cuidar.jpg", posicao: "center 35%" },
  frentes: { src: "/hero-bg.jpg", posicao: "center 30%" },
  contato: { src: "/hero-marcela.jpg", posicao: "center 30%" },
  fotos: { src: "/midia/m09.jpg", posicao: "center" },
} as const;

export const frentesIntro =
  "São nove frentes que cobrem toda a jornada do colaborador, da contratação ao cuidado com a saúde mental. Abaixo, um resumo de cada uma; o detalhe completo fica na página da frente.";

export const hero = {
  rotulo: "Manchete",
  titulo: "Expertise com mais de 18 anos em gestão de pessoas",
  texto:
    "É uma consultoria completa em gestão de pessoas, que oferece soluções estratégicas e personalizadas para empresas de todos os portes e segmentos, conectando desenvolvimento humano, eficiência organizacional e segurança jurídica.",
  cta: "Solicite uma proposta",
  foto: {
    src: "/hero-marcela.jpg",
    alt: "Marcela Viana ao lado do logo da Humaniq",
    legenda: "Marcela Viana, CEO e psicóloga, no estúdio da Humaniq em Manaus.",
  },
  numeros: [
    { valor: "18+", rotulo: "anos em gestão de pessoas" },
    { valor: "9", rotulo: "áreas de atuação" },
  ],
} as const;

export const quemSomos = {
  rotulo: "Seção 1",
  abertura:
    "A Humaniq Consultoria de RH é uma consultoria especializada em soluções integradas de gestão de pessoas, desenvolvimento humano e organizacional, oferecendo suporte estratégico às empresas em todas as etapas da jornada de seus colaboradores.",
  paragrafos: [
    "Nosso portfólio contempla recrutamento e seleção, avaliações comportamentais e psicológicas, fornecimento de mão de obra temporária, terceirização de profissionais, treinamentos corporativos, desenvolvimento de lideranças, consultoria estratégica de RH, implantação de políticas internas, fortalecimento da cultura organizacional, mentorias, saúde mental, felicidade corporativa, qualidade de vida no trabalho e gestão dos riscos psicossociais em conformidade com a NR-1.",
    "Atendemos empresas de diferentes portes e segmentos, desenvolvendo soluções personalizadas de acordo com suas necessidades, com foco em excelência, agilidade, segurança jurídica, eficiência operacional e resultados sustentáveis.",
    "Unimos conhecimento técnico, experiência em gestão, ferramentas de avaliação e metodologias humanizadas para conectar talentos a oportunidades, desenvolver pessoas, fortalecer organizações e potencializar resultados.",
  ],
  citacao:
    "Mais do que uma consultoria de RH, somos parceiros estratégicos na transformação de pessoas e negócios.",
  foto: {
    src: "/quem-somos-escritorio.jpg",
    alt: "Equipe da Humaniq no escritório",
    legenda: "O time no escritório da Rua Rio Içá, em Nossa Senhora das Graças.",
  },
} as const;

export const missao =
  "Conectar propósito, performance e bem-estar nas organizações, promovendo o desenvolvimento humano como diferencial competitivo.";

export const visao =
  "Ser referência em consultoria organizacional, com atendimento personalizado e soluções que gerem resultados mensuráveis, valorizando o potencial humano como base de todo crescimento.";

export const valores = [
  "Humanização",
  "Flexibilidade",
  "Resultados",
  "Excelência",
  "Ética",
] as const;

export const mvv = {
  rotulo: "Seção 2",
  foto: {
    src: "/foto-cuidar.jpg",
    alt: "A CEO da Humaniq em evento de RH no Novotel",
    legenda: "Participação da CEO da Humaniq em eventos do setor.",
  },
} as const;

export const diferenciaisIntro =
  "Unimos experiência, inovação, conhecimento técnico e atendimento de excelência para transformar a gestão de pessoas em um diferencial competitivo para o seu negócio.";

export const diferenciais = [
  {
    titulo: "Soluções completas e integradas",
    texto:
      "Atuação estratégica e operacional em Recursos Humanos, oferecendo soluções personalizadas para empresas de todos os portes e segmentos.",
  },
  {
    titulo: "Atendimento próximo e diferenciado",
    texto:
      "Acompanhamos cada etapa dos serviços, mantendo nossos clientes continuamente informados, com transparência, agilidade e comunicação ativa.",
  },
  {
    titulo: "Metodologias próprias e exclusivas",
    texto:
      "Desenvolvemos métodos e ferramentas de nossa própria autoria, fundamentados em conhecimento técnico, científico e experiência prática de mercado.",
  },
  {
    titulo: "Experiência e expertise multidisciplinar",
    texto:
      "Unimos competências em Psicologia, Recursos Humanos, Administração, gestão empresarial e desenvolvimento de negócios.",
  },
  {
    titulo: "Segurança jurídica e conformidade",
    texto:
      "Atuamos com responsabilidade, ética e alinhamento à legislação trabalhista, às normas regulamentadoras e às boas práticas de gestão.",
  },
  {
    titulo: "Personalização e compromisso com resultados",
    texto:
      "Cada cliente é único. Desenvolvemos soluções alinhadas à sua cultura, necessidades e objetivos, com foco na qualidade e nos resultados sustentáveis.",
  },
] as const;

export type Frente = {
  n: string;
  slug: string;
  nome: string;
  intro: string;
  blocos: { titulo: string; itens: string[] }[];
  metodologia: string;
  diferencial: string;
  fecho: string;
};

export const frentes: Frente[] = [
  {
    n: "01",
    slug: "nr-1-riscos-psicossociais",
    nome: "Implantação da NR-1 e Gestão de Riscos Psicossociais",
    intro: "Oferecemos suporte técnico e estratégico às empresas na adequação à NR-1, com foco na identificação, avaliação, prevenção e gerenciamento dos fatores de riscos psicossociais relacionados ao trabalho.",
    blocos: [
      {
        titulo: "Nossas soluções",
        itens: [
          "Diagnóstico organizacional e levantamento dos riscos psicossociais",
          "Identificação, avaliação e mapeamento dos fatores de risco por setor",
          "Pesquisa de clima organizacional e escuta qualificada",
          "Identificação de fatores como sobrecarga, estresse ocupacional, assédio e conflitos",
          "Elaboração de relatórios técnicos e matrizes de riscos psicossociais",
          "Elaboração e acompanhamento do Plano de Ação conforme a NR-1",
          "Desenvolvimento e implantação de medidas preventivas e corretivas",
          "Treinamentos e sensibilização de líderes e colaboradores",
          "Construção de indicadores de acompanhamento e monitoramento",
          "Suporte à integração dos riscos psicossociais ao PGR (Programa de Gerenciamento de Riscos)",
          "Assessoria técnica e estratégica ao RH e à gestão empresarial",
        ],
      },
    ],
    metodologia: "Utilização de instrumentos de avaliação psicossocial, como o COPSOQ (Copenhagen Psychosocial Questionnaire), entrevistas, observações e análise das condições de trabalho, seguindo as diretrizes e os materiais técnicos do Ministério do Trabalho e Emprego (MTE).",
    diferencial: "Atuamos além do diagnóstico, oferecendo suporte na implantação, execução e monitoramento do Plano de Ação, contribuindo para a conformidade legal, a prevenção do adoecimento ocupacional e a construção de ambientes de trabalho mais saudáveis e sustentáveis.",
    fecho: "",
  },
  {
    n: "02",
    slug: "recrutamento-e-selecao",
    nome: "Recrutamento e Seleção",
    intro: "",
    blocos: [
      {
        titulo: "Nossa metodologia de Recrutamento e Seleção",
        itens: [
          "Alinhamento estratégico da vaga e definição do perfil profissional",
          "Divulgação direcionada e atração de talentos",
          "Triagem e análise criteriosa de currículos",
          "Entrevistas estruturadas por competências",
          "Avaliações comportamentais (DISC e Big Five)",
          "Avaliações psicológicas, quando necessárias, realizadas por psicóloga habilitada",
          "Elaboração de pareceres técnicos",
          "Apresentação dos candidatos mais aderentes ao perfil",
          "Follow-up diário sobre o andamento dos processos seletivos",
          "Equipe especializada e dedicada exclusivamente ao atendimento e à condução dos processos seletivos",
          "Acompanhamento pós-contratação durante o período de experiência",
          "Garantia de reposição de até 60 dias após a contratação, conforme condições contratuais",
        ],
      },
    ],
    metodologia: "",
    diferencial: "Atendimento personalizado, comunicação contínua, agilidade e assertividade na seleção de talentos, garantindo transparência e segurança em todas as etapas do processo.",
    fecho: "",
  },
  {
    n: "03",
    slug: "mao-de-obra-terceirizada",
    nome: "Mão de Obra Terceirizada",
    intro: "A Humaniq oferece soluções personalizadas em terceirização de mão de obra, disponibilizando profissionais qualificados para qualquer cargo, nível hierárquico ou segmento empresarial, com atuação em destaque nos serviços de limpeza, conservação e facilities, além de funções operacionais, administrativas, técnicas, especializadas e de gestão.",
    blocos: [
      {
        titulo: "Áreas de atuação",
        itens: [
          "Limpeza, higienização e conservação de ambientes",
          "Auxiliares de serviços gerais",
          "Limpeza corporativa, comercial e industrial",
          "Serviços de copa e apoio operacional",
          "Jardinagem e manutenção predial",
          "Recepção e atendimento",
          "Portaria e controle de acesso",
          "Serviços administrativos",
          "Logística e produção",
          "Profissionais técnicos e especializados",
          "Liderança, supervisão e gestão",
          "Demais cargos conforme a necessidade do cliente",
        ],
      },
      {
        titulo: "Nossos serviços contemplam",
        itens: [
          "Recrutamento e seleção de profissionais qualificados",
          "Contratação e gestão dos colaboradores terceirizados",
          "Administração da folha de pagamento, benefícios e encargos trabalhistas",
          "Gestão de férias, afastamentos e substituições",
          "Treinamento e acompanhamento dos profissionais",
          "Gestão administrativa e operacional dos contratos",
          "Cumprimento das obrigações trabalhistas e previdenciárias",
          "Suporte especializado em gestão de pessoas",
        ],
      },
      {
        titulo: "Benefícios para sua empresa",
        itens: [
          "Redução de custos operacionais e administrativos",
          "Segurança jurídica e conformidade legal",
          "Continuidade dos serviços",
          "Flexibilidade e agilidade operacional",
          "Mitigação de riscos trabalhistas",
          "Qualidade e padronização dos serviços",
          "Maior foco nas atividades estratégicas do negócio",
        ],
      },
    ],
    metodologia: "",
    diferencial: "",
    fecho: "Da limpeza e conservação à gestão de profissionais especializados, a Humaniq oferece soluções completas em terceirização de mão de obra, independentemente do cargo, do segmento ou da quantidade de profissionais, com qualidade, eficiência e segurança jurídica.",
  },
  {
    n: "04",
    slug: "mao-de-obra-temporaria",
    nome: "Mão de Obra Temporária",
    intro: "Profissionais temporários para picos de demanda, projetos e coberturas, com a mesma seleção criteriosa da Humaniq e em conformidade com a lei.",
    blocos: [
      {
        titulo: "O que inclui",
        itens: [
          "Atendimento a demandas sazonais e picos de produção",
          "Cobertura de férias, licenças e afastamentos",
          "Recrutamento ágil de profissionais qualificados",
          "Gestão de documentação e do contrato temporário",
          "Conformidade com a legislação de trabalho temporário",
          "Acompanhamento durante todo o período de alocação",
        ],
      },
    ],
    metodologia: "",
    diferencial: "",
    fecho: "",
  },
  {
    n: "05",
    slug: "desenvolvimento-de-pessoas-e-liderancas",
    nome: "Desenvolvimento de Pessoas e Lideranças",
    intro: "Desenvolvemos soluções personalizadas para potencializar competências, fortalecer lideranças e promover equipes de alta performance, alinhadas à cultura e aos objetivos estratégicos de cada organização.",
    blocos: [
      {
        titulo: "Soluções",
        itens: [
          "Treinamentos corporativos personalizados",
          "Formação e desenvolvimento de líderes e gestores",
          "Comunicação assertiva, feedback e gestão de conflitos",
          "Inteligência emocional aplicada ao ambiente de trabalho",
          "Liderança humanizada, consciente e estratégica",
          "Gestão do tempo, produtividade e prioridades",
          "Saúde emocional, bem-estar e felicidade corporativa",
          "Mentoria individual e em grupo",
          "Autoconhecimento e desenvolvimento de competências (DISC e Pontos Fortes)",
          "Fortalecimento da cultura organizacional e do engajamento",
          "Liderança e responsabilidade legal",
          "Team Building: integração, conexão e fortalecimento de equipes",
        ],
      },
    ],
    metodologia: "Treinamentos personalizados, dinâmicas vivenciais, estudos de caso, ferramentas comportamentais e experiências imersivas. Atendemos empresas de todos os portes, desde treinamentos para pequenos grupos, a partir de três participantes, até grandes eventos corporativos, workshops e experiências de Team Building, com temáticas e metodologias desenvolvidas de acordo com as necessidades de cada organização.",
    diferencial: "",
    fecho: "Desenvolvemos pessoas, fortalecemos lideranças, conectamos equipes e potencializamos resultados.",
  },
  {
    n: "06",
    slug: "consultoria-de-rh-e-processos",
    nome: "Consultoria de RH e Processos Administrativos",
    intro: "Oferecemos soluções estratégicas e personalizadas para estruturar, organizar e otimizar a gestão de Recursos Humanos e os processos administrativos, promovendo eficiência operacional e melhores resultados organizacionais.",
    blocos: [
      {
        titulo: "Soluções",
        itens: [
          "Estruturação, implantação e reestruturação do setor de RH",
          "Diagnóstico organizacional e identificação de oportunidades de melhoria",
          "Mapeamento, padronização e otimização de processos internos",
          "Elaboração e implantação de políticas, normas e procedimentos internos",
          "Estruturação de cargos, funções e responsabilidades",
          "Implantação e fortalecimento da cultura organizacional",
          "Desenvolvimento de indicadores de RH e gestão administrativa",
          "Implantação de processos de avaliação de desempenho e feedback",
          "Orientação na gestão de benefícios corporativos",
          "Orientação em Facilities e manutenção predial",
          "Organização de fluxos internos e rotinas administrativas",
          "Apoio estratégico à gestão de pessoas e à tomada de decisão",
        ],
      },
    ],
    metodologia: "Diagnóstico, planejamento, implantação e acompanhamento de soluções personalizadas, respeitando a realidade, a estrutura e os objetivos de cada negócio.",
    diferencial: "",
    fecho: "Transformamos processos em eficiência, gestão de pessoas em estratégia e organização em resultados sustentáveis.",
  },
  {
    n: "07",
    slug: "mediacao-de-conflitos-e-clima",
    nome: "Mediação de Conflitos e Clima Organizacional",
    intro: "Promovemos relações de trabalho mais saudáveis, fortalecendo a comunicação, a confiança e a colaboração, contribuindo para um ambiente organizacional harmonioso, produtivo e psicologicamente seguro.",
    blocos: [
      {
        titulo: "Soluções",
        itens: [
          "Mediação de conflitos interpessoais e organizacionais",
          "Escuta qualificada e acolhimento organizacional",
          "Pesquisa e diagnóstico de clima organizacional",
          "Elaboração de planos de ação para melhoria do clima",
          "Estratégias de prevenção e resolução de conflitos",
          "Fortalecimento das relações interpessoais e da comunicação interna",
          "Orientação às lideranças na gestão de situações sensíveis",
          "Apoio e acompanhamento na condução de conversas difíceis, feedbacks e alinhamentos comportamentais",
          "Condução de entrevistas de desligamento, análise dos motivos de saída e identificação de oportunidades de melhoria",
          "Apoio às lideranças na condução de desligamentos humanizados",
          "Promoção do respeito, da diversidade e da segurança psicológica",
          "Estratégias de prevenção ao assédio moral e ao bullying no trabalho",
          "Ações de engajamento e fortalecimento do sentimento de pertencimento",
          "Acompanhamento das intervenções e dos resultados organizacionais",
        ],
      },
    ],
    metodologia: "Escuta ativa, diagnóstico organizacional, entrevistas estruturadas, ferramentas de avaliação e intervenções personalizadas, pautadas na ética, na imparcialidade e na confidencialidade.",
    diferencial: "",
    fecho: "Transformamos desafios nas relações de trabalho em oportunidades de desenvolvimento, fortalecendo pessoas, equipes e organizações.",
  },
  {
    n: "08",
    slug: "palestras-e-workshops",
    nome: "Palestras, Workshops e Ações In Company",
    intro: "Desenvolvemos experiências de aprendizagem personalizadas, promovendo conscientização, desenvolvimento humano e transformação organizacional.",
    blocos: [
      {
        titulo: "Principais temáticas",
        itens: [
          "Cultura organizacional e liderança: o papel de todos na prevenção ao assédio",
          "Prevenção ao assédio moral, sexual e bullying no ambiente de trabalho",
          "Saúde mental, bem-estar e qualidade de vida",
          "Autocuidado para quem cuida de pessoas",
          "Burnout: prevenção, conscientização e estratégias de enfrentamento",
          "Felicidade corporativa e engajamento",
          "Inteligência emocional e relações interpessoais",
          "Comunicação assertiva e convivência no trabalho",
          "Segurança psicológica no ambiente organizacional",
          "Liderança e responsabilidade legal",
          "Protagonismo e liderança feminina",
          "Temáticas personalizadas conforme as necessidades da empresa",
        ],
      },
    ],
    metodologia: "Palestras interativas, workshops e dinâmicas vivenciais, adaptados ao perfil do público e à realidade de cada organização, com foco em mostrar o que fazer, como fazer e como aplicar o aprendizado na prática.",
    diferencial: "",
    fecho: "Transformamos conhecimento em ação, conscientização em mudança e aprendizado em resultados.",
  },
  {
    n: "09",
    slug: "apoio-psicologico",
    nome: "Apoio Psicológico ao Colaborador",
    intro: "Atendimento psicológico individual, pontual e personalizado, conforme a necessidade da empresa.",
    blocos: [
      {
        titulo: "Para quais situações",
        itens: [
          "Sofrimento psíquico relacionado ou não ao trabalho",
          "Crises emocionais pontuais",
          "Ansiedade, estresse e esgotamento emocional",
          "Dificuldades de adaptação, relacionamento ou desempenho",
          "Psicólogas habilitadas, presencial ou online",
          "Relatórios institucionais sem quebra de sigilo",
        ],
      },
    ],
    metodologia: "Atendimento pontual e focado, complementar a planos de saúde e terapias contínuas.",
    diferencial: "",
    fecho: "",
  },
];

/** Resumo curto da frente para a lista: o primeiro texto corrido que ela tiver. */
export function resumoFrente(f: Frente) {
  return f.intro || f.diferencial || f.fecho || f.metodologia;
}

export const lideranca = [
  {
    nome: "Marcela Viana",
    cargo: "CEO · Psicóloga",
    bio: "Psicóloga com mais de 18 anos em desenvolvimento humano. Especialista em Psicologia Positiva, Cultura Organizacional e Employee Experience, Chief Happiness Officer, coautora de 5 livros e host do podcast “Trilha de Sucesso”.",
    foto: "/marcela.jpg",
    fotoPosicao: "center",
  },
  {
    nome: "Suziany Melo Duarte",
    cargo: "Sócia",
    bio: "Administradora, com MBA em Controladoria, Gestão de Negócios e Finanças Corporativas. Atualmente, acadêmica de Psicologia. Possui 15 anos de experiência em gestão empresarial e gestão de pessoas, com atuação estratégica no desenvolvimento de negócios, liderança e gestão de equipes.",
    foto: "/suziany.jpg",
    fotoPosicao: "top",
  },
] as const;

export const imprensa = [
  {
    src: "/midia/m03.jpg",
    alt: "Marcela Viana no programa Panorama",
    legenda: "Entrevista no programa Panorama.",
  },
  {
    src: "/midia/m01.jpg",
    alt: "Humaniq em estúdio de rádio",
    legenda: "Participação na rádio Rios FM.",
  },
  {
    src: "/midia/m06.jpg",
    alt: "Marcela Viana em estúdio de TV",
    legenda: "Bate-papo em estúdio de TV.",
  },
  {
    src: "/midia/m08.jpg",
    alt: "Capa da revista Painel Magnífico",
    legenda: "Capa da revista Painel Magnífico.",
  },
] as const;

export const expedienteIntro = "As pessoas que atendem a sua empresa todos os dias.";

export const equipe = [
  {
    nome: "Eduardo Melo",
    cargo: "Sócio Fundador",
    foto: "/equipe/eduardo.jpg",
  },
  {
    nome: "Fábio Duarte",
    cargo: "Gerente ADM/FIN",
    foto: "/equipe/fabio.jpg",
  },
  {
    nome: "Caroline",
    cargo: "Recrutadora",
    foto: "/equipe/caroline.jpg",
  },
  {
    nome: "Gilson",
    cargo: "Analista de Departamento Pessoal",
    foto: "/equipe/gilson.jpg",
  },
  {
    nome: "Lethícia",
    cargo: "Auxiliar de RH",
    foto: "/equipe/lethicia.jpg",
  },
  {
    nome: "João Victor",
    cargo: "Trainee",
    foto: "/equipe/joaovictor.jpg",
  },
  {
    nome: "Vittoria",
    cargo: "Marketing",
    foto: "/equipe/vittoria.jpg",
  },
  {
    nome: "Maria Luiza",
    cargo: "Estagiária de RH",
    foto: "/equipe/maria-luiza.jpg",
  },
  {
    nome: "Alinne",
    cargo: "Estagiária de RH",
    foto: "/equipe/alinne.jpg",
  },
  {
    nome: "Élida",
    cargo: "Estagiária de Psicologia",
    foto: "/equipe/elida.jpg",
  },
] as const;

export const carreiras = {
  rotulo: "Classificados · Oportunidades profissionais",
  titulo: "Sua próxima oportunidade começa aqui!",
  paragrafos: [
    "Conectamos talentos a grandes oportunidades. A Humaniq realiza processos seletivos para empresas de diferentes portes e segmentos, oferecendo oportunidades em diversos níveis e áreas de atuação.",
    "Cadastre seu currículo em nosso banco de talentos e tenha a oportunidade de participar dos nossos processos seletivos. Queremos conhecer você e fazer parte da sua trajetória profissional!",
  ],
  ctaCurriculo: "Cadastrar meu currículo",
  ctaVagas: "Confira nossas vagas",
} as const;

export const clientesRotulo = "Quem já trabalha com a gente";

/** proporcao: largura/altura do logo recortado (iguala o peso visual no mural). */
export const clientes: { nome: string; slug: string; proporcao: number }[] = [
  {
    nome: "Orient",
    slug: "orient",
    proporcao: 1.915,
  },
  {
    nome: "Microservice",
    slug: "microservice",
    proporcao: 3.371,
  },
  {
    nome: "Sakura",
    slug: "sakura",
    proporcao: 7.118,
  },
  {
    nome: "Lorrene Barroco",
    slug: "lorrene-barroco",
    proporcao: 1.665,
  },
  {
    nome: "Priorize",
    slug: "priorize",
    proporcao: 3.784,
  },
  {
    nome: "Cliente", // TODO: confirmar nome com a Humaniq
    slug: "cliente-b",
    proporcao: 1.007,
  },
  {
    nome: "Enlite Health Solutions",
    slug: "enlite",
    proporcao: 3.506,
  },
  {
    nome: "Atala & Denys",
    slug: "atala-denys",
    proporcao: 3.673,
  },
  {
    nome: "Kamby Sorvetes",
    slug: "kamby",
    proporcao: 1.077,
  },
  {
    nome: "Axcell",
    slug: "axcell",
    proporcao: 3.115,
  },
  {
    nome: "Point Store",
    slug: "point-store",
    proporcao: 1.653,
  },
  {
    nome: "A2M Distribuidora",
    slug: "a2m",
    proporcao: 2.956,
  },
  {
    nome: "Melo Crédito & Assessoria",
    slug: "melo",
    proporcao: 1.095,
  },
  {
    nome: "LocExpress",
    slug: "locexpress",
    proporcao: 1.426,
  },
  {
    nome: "Saldão Veículos",
    slug: "saldao-veiculos",
    proporcao: 3.118,
  },
  {
    nome: "Ponto da Camisa",
    slug: "ponto-da-camisa",
    proporcao: 2.781,
  },
  {
    nome: "Cellva Ingredients",
    slug: "cellva",
    proporcao: 3.183,
  },
  {
    nome: "Grupo Engex",
    slug: "engex",
    proporcao: 2.887,
  },
  {
    nome: "Instituto Cynthia Cardoso",
    slug: "cynthia-cardoso",
    proporcao: 0.796,
  },
  {
    nome: "KNN Idiomas",
    slug: "knn",
    proporcao: 1.92,
  },
  {
    nome: "DD&L Consultores",
    slug: "ddl-consultores",
    proporcao: 2.391,
  },
  {
    nome: "DD&L Advogados",
    slug: "ddl-advogados",
    proporcao: 2.424,
  },
  {
    nome: "Nobalde",
    slug: "nobalde",
    proporcao: 1.327,
  },
  {
    nome: "Escola do Mecânico",
    slug: "escola-do-mecanico",
    proporcao: 4.055,
  },
  {
    nome: "Trips & Tur",
    slug: "trips-tur",
    proporcao: 1.294,
  },
  {
    nome: "Bolos do Cerrado",
    slug: "bolos-do-cerrado",
    proporcao: 1.97,
  },
];

export const fotos = [
  {
    src: "/hero-marcela.jpg",
    alt: "Marcela Viana no estúdio da Humaniq",
    largura: 1280,
    altura: 852,
  },
  {
    src: "/quem-somos-escritorio.jpg",
    alt: "O time no escritório",
    largura: 1280,
    altura: 960,
  },
  {
    src: "/midia/m03.jpg",
    alt: "Entrevista no programa Panorama",
    largura: 900,
    altura: 1200,
  },
  {
    src: "/midia/m10.jpg",
    alt: "Entrevista na JP News",
    largura: 900,
    altura: 1200,
  },
  {
    src: "/midia/m08.jpg",
    alt: "Capa da revista Painel Magnífico",
    largura: 900,
    altura: 1200,
  },
  {
    src: "/foto-cuidar.jpg",
    alt: "Evento com a equipe",
    largura: 1500,
    altura: 999,
  },
  {
    src: "/midia/m16.jpg",
    alt: "Participação na Band News",
    largura: 540,
    altura: 1200,
  },
  {
    src: "/midia/m12.jpg",
    alt: "Podcast sobre saúde e bem-estar",
    largura: 900,
    altura: 1200,
  },
  {
    src: "/midia/m04.jpg",
    alt: "Matéria na revista +Dinheiro",
    largura: 655,
    altura: 1200,
  },
  {
    src: "/midia/m13.jpg",
    alt: "Estúdio de rádio",
    largura: 900,
    altura: 1200,
  },
  {
    src: "/midia/m09.jpg",
    alt: "Entrevista de televisão",
    largura: 1200,
    altura: 900,
  },
  {
    src: "/midia/m05.jpg",
    alt: "Premiação",
    largura: 900,
    altura: 1200,
  },
  {
    src: "/midia/m15.jpg",
    alt: "Palestra",
    largura: 900,
    altura: 1200,
  },
  {
    src: "/hero-bg.jpg",
    alt: "Workshop com colaboradores",
    largura: 1400,
    altura: 2100,
  },
  {
    src: "/midia/m02.jpg",
    alt: "Marcela Viana em evento",
    largura: 675,
    altura: 1200,
  },
  {
    src: "/midia/m17.jpg",
    alt: "Palestra sobre gestão de pessoas",
    largura: 960,
    altura: 1200,
  },
  {
    src: "/midia/m06.jpg",
    alt: "Estúdio de TV",
    largura: 900,
    altura: 1200,
  },
  {
    src: "/midia/m11.jpg",
    alt: "Evento",
    largura: 675,
    altura: 1200,
  },
  {
    src: "/midia/m14.jpg",
    alt: "Entrevista",
    largura: 900,
    altura: 1200,
  },
  {
    src: "/midia/m07.jpg",
    alt: "Evento corporativo",
    largura: 900,
    altura: 1200,
  },
  {
    src: "/midia/m01.jpg",
    alt: "Rádio Rios FM",
    largura: 900,
    altura: 1200,
  },
] as const;

/*
  Páginas legais. RASCUNHO: os textos abaixo precisam ser revisados e
  aprovados pela Humaniq (de preferência com apoio jurídico) antes de valer.
  Não há CNPJ nem encarregado definidos neste briefing; ficaram marcados.
*/

export type SecaoLegal = { titulo: string; paragrafos: string[] };

export const avisoRascunho = "Rascunho: texto a ser revisado e aprovado pela Humaniq";

export const legalAtualizacao = "Última atualização: dezembro de 2026.";

export const termos: SecaoLegal[] = [
  {
    titulo: "1. Aceitação",
    paragrafos: [
      "Estes Termos de Uso regem o acesso e a navegação no site humaniq.net.br, mantido pela Humaniq Consultoria de RH. Ao usar o site, você declara que leu e concorda com estas condições. Se não concordar, não utilize o site.",
    ],
  },
  {
    titulo: "2. Sobre o site",
    paragrafos: [
      "O site tem caráter institucional e informativo. Ele apresenta a Humaniq, suas frentes de atuação, sua equipe e seus canais de contato.",
      "As informações publicadas não constituem proposta comercial. Qualquer prestação de serviço depende de proposta e contrato próprios, firmados diretamente com a Humaniq.",
    ],
  },
  {
    titulo: "3. Uso permitido",
    paragrafos: [
      "Você se compromete a usar o site de forma lícita, sem prejudicar seu funcionamento, sem tentar acessar áreas ou sistemas não destinados ao público e sem utilizar o conteúdo para fins ilícitos ou que violem direitos de terceiros.",
    ],
  },
  {
    titulo: "4. Propriedade intelectual",
    paragrafos: [
      "Textos, fotografias, marca, logotipo e demais elementos do site pertencem à Humaniq ou são usados com autorização. É proibido reproduzir, copiar ou distribuir esse conteúdo, total ou parcialmente, sem autorização prévia e por escrito.",
      "Os logotipos de clientes exibidos no site pertencem às respectivas empresas e aparecem apenas para identificar relações de trabalho.",
    ],
  },
  {
    titulo: "5. Links e serviços de terceiros",
    paragrafos: [
      "O site contém links para serviços de terceiros, como a plataforma de vagas Abler, o WhatsApp e o Instagram. Esses serviços têm termos e políticas próprios, e a Humaniq não se responsabiliza pelo conteúdo ou pelas práticas deles.",
    ],
  },
  {
    titulo: "6. Contatos e envio de currículo",
    paragrafos: [
      "Ao entrar em contato por e-mail ou WhatsApp, ou ao enviar seu currículo, você fornece dados pessoais que serão tratados conforme a nossa Política de Privacidade.",
    ],
  },
  {
    titulo: "7. Responsabilidade",
    paragrafos: [
      "A Humaniq se esforça para manter as informações do site corretas e atualizadas, mas não garante que o site esteja livre de erros ou interrupções. O uso das informações publicadas é de responsabilidade de quem as utiliza.",
    ],
  },
  {
    titulo: "8. Alterações",
    paragrafos: [
      "Estes Termos podem ser atualizados a qualquer momento. A versão vigente é sempre a publicada nesta página, com a data da última atualização.",
    ],
  },
  {
    titulo: "9. Legislação aplicável",
    paragrafos: [
      "Estes Termos são regidos pelas leis da República Federativa do Brasil. Fica eleito o foro da comarca de Manaus, Amazonas, para resolver eventuais questões relacionadas a eles.",
    ],
  },
  {
    titulo: "10. Contato",
    paragrafos: [
      "Dúvidas sobre estes Termos podem ser enviadas para atendimento@humaniq.net.br ou para o endereço Rua Rio Içá, 191, Sala 304, Nossa Senhora das Graças, Manaus/AM, CEP 69053-100.",
    ],
  },
];

export const privacidade: SecaoLegal[] = [
  {
    titulo: "1. Quem somos",
    paragrafos: [
      "A Humaniq Consultoria de RH, com endereço na Rua Rio Içá, 191, Sala 304, Nossa Senhora das Graças, Manaus/AM, CEP 69053-100, é a controladora dos dados pessoais tratados a partir deste site, nos termos da Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018, LGPD).",
      "Esta Política explica quais dados coletamos, por que coletamos, com quem compartilhamos e como você pode exercer os seus direitos.",
    ],
  },
  {
    titulo: "2. Quais dados tratamos",
    paragrafos: [
      "O site não tem formulários e não pede cadastro. Recebemos dados pessoais quando você decide entrar em contato conosco: pelos e-mails marcela.viana@humaniq.net.br (propostas), atendimento@humaniq.net.br (atendimento) e recrutamento@humaniq.net.br (currículos), ou pelo WhatsApp 92 98472-7761 e pelo telefone 92 98606-5621.",
      "Nesses contatos, tratamos os dados que você nos enviar, como nome, e-mail, telefone, empresa, cargo e o conteúdo da mensagem. No caso de currículos, tratamos também as informações profissionais e de formação que constarem do documento.",
      "As candidaturas feitas na plataforma Abler são coletadas por essa plataforma, conforme a política de privacidade dela, e chegam à Humaniq para a condução dos processos seletivos.",
      "O provedor de hospedagem do site pode registrar dados técnicos de acesso, como endereço IP, data e hora, para fins de segurança e cumprimento da legislação. O site não utiliza cookies de publicidade nem ferramentas de rastreamento de terceiros.",
    ],
  },
  {
    titulo: "3. Para que usamos os dados",
    paragrafos: [
      "Responder aos seus contatos e preparar propostas comerciais, com base na execução de procedimentos preliminares a contrato e no nosso legítimo interesse (art. 7º, V e IX, da LGPD).",
      "Conduzir processos seletivos e manter o banco de talentos, com base no seu consentimento e em procedimentos preliminares a contrato de trabalho (art. 7º, I e V, da LGPD).",
      "Cumprir obrigações legais e regulatórias e exercer direitos em processos judiciais, administrativos ou arbitrais (art. 7º, II e VI, da LGPD).",
    ],
  },
  {
    titulo: "4. Com quem compartilhamos",
    paragrafos: [
      "Nos processos seletivos, informações do seu currículo podem ser compartilhadas com a empresa contratante da vaga para a qual você se candidatou.",
      "Também podemos compartilhar dados com prestadores de serviço que nos apoiam, como provedores de e-mail e de hospedagem, sempre limitados ao necessário, e com autoridades públicas, quando houver obrigação legal ou ordem judicial.",
      "Não vendemos dados pessoais.",
    ],
  },
  {
    titulo: "5. Transferência internacional",
    paragrafos: [
      "Alguns prestadores de serviço, como os de hospedagem e de e-mail, podem armazenar dados em servidores fora do Brasil. Nesses casos, a transferência observa as hipóteses previstas no art. 33 da LGPD.",
    ],
  },
  {
    titulo: "6. Por quanto tempo guardamos",
    paragrafos: [
      "Guardamos os dados pelo tempo necessário para cumprir as finalidades descritas nesta Política, ou pelo prazo exigido em lei. Currículos permanecem no banco de talentos enquanto forem úteis para processos seletivos ou até que você peça a exclusão.",
    ],
  },
  {
    titulo: "7. Seus direitos",
    paragrafos: [
      "Nos termos do art. 18 da LGPD, você pode pedir, a qualquer momento: confirmação de que tratamos seus dados; acesso aos dados; correção de dados incompletos, inexatos ou desatualizados; anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade com a lei; portabilidade; informação sobre com quem compartilhamos; eliminação dos dados tratados com base no consentimento; e revogação do consentimento.",
      "Para exercer esses direitos, escreva para atendimento@humaniq.net.br. Você também pode apresentar reclamação à Autoridade Nacional de Proteção de Dados (ANPD).",
    ],
  },
  {
    titulo: "8. Segurança",
    paragrafos: [
      "Adotamos medidas técnicas e administrativas razoáveis para proteger os dados pessoais contra acessos não autorizados, perda, alteração ou divulgação indevida.",
    ],
  },
  {
    titulo: "9. Encarregado pelo tratamento de dados",
    paragrafos: [
      "Encarregado (DPO): [a definir pela Humaniq]. Enquanto não houver indicação, as solicitações podem ser enviadas para atendimento@humaniq.net.br.",
    ],
  },
  {
    titulo: "10. Alterações desta Política",
    paragrafos: [
      "Esta Política pode ser atualizada para refletir mudanças nas nossas práticas ou na legislação. A versão vigente é sempre a publicada nesta página, com a data da última atualização.",
    ],
  },
];
