/* Dados do portfólio — edite aqui seus projetos, contatos e textos.
   (Carregado antes do main.js) */
/* =========================================================
   1) CONFIGURAÇÃO GERAL — edite aqui
   ========================================================= */
const CONFIG = {
  brand: 'Raul Spitaletti',
  role: 'Desenvolvedor Web',
  location: 'São Paulo · Brasil',
  // Número no formato internacional, só dígitos. Ex.: "5511999998888".
  // Vazio = o WhatsApp abre para a pessoa escolher o contato (a mensagem vai pré-preenchida).
  whatsappNumber: '5511947710444',
  whatsappMessage: 'Olá! Vi seu portfólio e gostaria de saber mais sobre a criação de um site para minha empresa.',
  instagram: 'https://www.instagram.com/spitaletti.dev/', // ex.: "https://instagram.com/seuusuario" (vazio = não aparece)
  email: '',     // ex.: "contato@seudominio.com.br" (vazio = não aparece)
  year: 2026
};

/* =========================================================
   2) PROJETOS — adicione, remova ou edite à vontade
   ---------------------------------------------------------
   status:     "real" = cliente real | "conceito" = projeto demonstrativo (NÃO é cliente real)  | "no-ar" = só informa que está publicado
   url:        link do site publicado ("" = botão desativado, sem link quebrado)
   screenshot: print real do site (1440x900). Se preenchido, substitui a prévia gerada.
               Precisa de uma versão menor ao lado (720x450): nome.webp e nome-sm.webp.
   autoScreenshot: true = gera o print do site automaticamente a partir da url.
   embed:      true = mostra o site ao vivo em iframe (só se o site permitir iframe).
   image:      foto usada na prévia gerada quando não há screenshot.
   theme/mock: cores e textos da prévia gerada.
   ========================================================= */
const projects = [
  {
    id: 201, status: 'real',
    name: 'Arthur Muller',
    category: 'Fitness & Nutrição', type: 'Site de personal trainer', location: 'São Paulo — SP',
    description: 'Site para personal trainer com treino presencial e consultoria online: apresenta o método em seis etapas, os resultados e os depoimentos, e leva o visitante direto ao WhatsApp.',
    url: 'https://mullerpersonal.vercel.app', screenshot: 'assets/img/sites/arthur-muller.webp',
    tags: ['Método em etapas', 'Consultoria online', 'Depoimentos', 'WhatsApp'],
    theme: { accent: '#7d9b2f' }
  },
  {
    id: 202, status: 'conceito',
    name: 'Sovani',
    category: 'Hotelaria', type: 'Redesign conceitual', location: 'Maldivas',
    description: 'Redesign conceitual e independente da experiência digital do resort Soneva Jani, nas Maldivas: uma lagoa em tempo real em que o visitante muda a hora do dia e explora as vilas sobre a água.',
    url: 'https://sovani-amber.vercel.app', screenshot: 'assets/img/sites/sovani.webp',
    tags: ['Cenário em tempo real', 'Controle da hora do dia', 'Galeria de vilas', 'Animações'],
    theme: { accent: '#c98a62' }
  },
  {
    id: 203, status: 'real',
    name: 'Infuveg',
    category: 'E-commerce & Varejo', type: 'E-commerce', location: 'Venda online',
    description: 'E-commerce de shots, extratos e cappuccino vegetal: vitrines por categoria, combos, busca de produtos, compra online e atendimento pelo WhatsApp.',
    url: 'https://www.infuveg.com.br', screenshot: 'assets/img/sites/infuveg.webp',
    tags: ['Carrinho e checkout', 'Busca de produtos', 'Combos', 'Atendimento no WhatsApp'],
    theme: { accent: '#2a7a33' }
  },
  {
    id: 0, status: 'no-ar',
    name: 'Nox Bijoux',
    category: 'E-commerce & Varejo', type: 'Loja virtual', location: 'Semijoias',
    description: 'Loja virtual de semijoias com catálogo por categoria, escolha de banho (dourado, prateado e rosé) e do tamanho do aro, busca com filtros, carrinho com progresso para frete grátis e checkout.',
    url: 'https://nox-lac-gamma.vercel.app',
    screenshot: 'assets/img/sites/nox.webp',
    tags: ['Carrinho e checkout', 'Busca e filtros', 'Variações de banho', 'Frete grátis progressivo'],
    theme: { accent: '#b89be0' }
  },
  {
    id: 204, status: 'real',
    name: 'Shin Conceito Institute',
    category: 'Estética', type: 'Site institucional', location: 'Salto — SP',
    description: 'Site do instituto da Dra. Patrícia Silva, em Salto: apresenta tratamentos de estética natural e bioestimulação, a clínica e os resultados, com agendamento de avaliação.',
    url: 'https://www.shinconceito.com', screenshot: 'assets/img/sites/shin-conceito.webp',
    tags: ['Tratamentos', 'Resultados', 'Depoimentos', 'Agendamento'],
    theme: { accent: '#c9a26b' }
  },
  {
    id: 205, status: 'real',
    name: 'Instituto Renove',
    category: 'Estética', type: 'Site institucional', location: 'Zona Sul — São Paulo',
    description: 'Site da Dra. Roselaine Ferreira, no Capão Redondo: harmonização orofacial e rejuvenescimento facial, com a história da profissional, antes e depois e agendamento de consulta.',
    url: 'https://www.institutorenove.com.br', screenshot: 'assets/img/sites/instituto-renove.webp',
    tags: ['Antes e depois', 'Procedimentos', 'Marca pessoal', 'Agendamento'],
    theme: { accent: '#c2a36c' }
  },
  {
    id: 206, status: 'real',
    name: 'Andrade Renova',
    category: 'Obras & Climatização', type: 'Site institucional', location: 'São Paulo — SP',
    description: 'Site para empresa de gestão de obras e pintura: mostra as frentes de trabalho, o portfólio de reformas e o contato direto com o responsável, Diego Andrade.',
    url: 'https://andraderenova.vercel.app', screenshot: 'assets/img/sites/andrade-renova.webp',
    tags: ['Portfólio de obras', 'Áreas de atuação', 'WhatsApp', 'Instagram'],
    theme: { accent: '#c9a56a' }
  },
  {
    id: 207, status: 'real',
    name: 'TSV Climatização',
    category: 'Obras & Climatização', type: 'Site de serviços', location: 'São Paulo e região',
    description: 'Site para empresa de ar-condicionado: instalação, manutenção, higienização e consertos explicados em um catálogo, com pedido de orçamento pelo WhatsApp.',
    url: 'https://tsvclimatizacao.vercel.app', screenshot: 'assets/img/sites/tsv-climatizacao.webp',
    tags: ['Catálogo de serviços', 'Orçamento via WhatsApp', 'Avaliações', 'Perguntas frequentes'],
    theme: { accent: '#2f7fd6' }
  },
  {
    id: 208, status: 'real',
    name: 'Casaretto Pasta & Vinho',
    category: 'Gastronomia', type: 'Site de restaurante', location: 'Piracicaba — SP',
    description: 'Site para restaurante italiano em Piracicaba: cardápio com pratos e preços, ambiente, avaliações e botões para pedir ou reservar mesa.',
    url: 'https://casaretto-two.vercel.app', screenshot: 'assets/img/sites/casaretto.webp',
    tags: ['Cardápio com preços', 'Reserva de mesa', 'Pedidos', 'Avaliações'],
    theme: { accent: '#a3492f' }
  },
  {
    id: 209, status: 'real',
    name: 'Julia Trinca',
    category: 'Fitness & Nutrição', type: 'Site de nutricionista', location: 'Atendimento online',
    description: 'Site para nutricionista esportiva: apresenta a abordagem, o acompanhamento e o atendimento online em tom acolhedor, com agendamento pelo WhatsApp.',
    url: 'https://julia-trinca-nutricionista-bray.vercel.app', screenshot: 'assets/img/sites/julia-trinca.webp',
    tags: ['Atendimento online', 'Marca pessoal', 'Agendamento via WhatsApp', 'Instagram'],
    theme: { accent: '#2f6b4c' }
  },
  {
    id: 210, status: 'real',
    name: 'Master Contabilidade',
    category: 'Contabilidade', type: 'Site institucional', location: 'Osasco — SP',
    description: 'Site para escritório de contabilidade em Osasco: organiza os serviços por departamento, mostra para quem é o atendimento e facilita o contato com um especialista.',
    url: 'https://master-contabilidade-ten.vercel.app', screenshot: 'assets/img/sites/master-contabilidade.webp',
    tags: ['Serviços por departamento', 'MEI, ME e EPP', 'WhatsApp', 'Localização'],
    theme: { accent: '#8a1f45' }
  },
  {
    id: 104, status: 'real',
    name: 'Castilho Imóveis',
    category: 'Imobiliário', type: 'Site de corretor', location: 'Araçariguama — SP',
    description: 'Site para corretor de imóveis em Araçariguama: busca por bairro, condomínio e faixa de preço, páginas com fotos de cada imóvel — de casas em condomínio a chácaras — e contato direto pelo WhatsApp.',
    url: 'https://imoveis-castilho.vercel.app', screenshot: 'assets/img/sites/castilho.webp',
    tags: ['Busca com filtros', 'Página por imóvel', 'WhatsApp', 'SEO local'],
    theme: { accent: '#d8c7a6' }
  },
  {
    id: 105, status: 'real',
    name: 'BFG Odontologia',
    category: 'Saúde & Bem-estar', type: 'Site institucional', location: 'Centro — Osasco, SP',
    description: 'Site para o consultório da Dra. Bruna Fazzio: apresenta odontologia e harmonização facial, o consultório e as avaliações de pacientes, com agendamento direto pelo WhatsApp.',
    url: 'https://bfg-odonto.vercel.app', screenshot: 'assets/img/sites/bfg.webp',
    tags: ['Agendamento via WhatsApp', 'Avaliações do Google', 'Galeria do consultório', 'SEO local'],
    theme: { accent: '#9db4d9' }
  },
  {
    id: 101, status: 'real',
    name: 'Arpoador Imóveis',
    category: 'Imobiliário', type: 'Site de imobiliária', location: 'Zona Oeste — São Paulo',
    description: 'Site de imobiliária na Zona Oeste de São Paulo: busca de imóveis por tipo, vitrine de destaques com fotos grandes e contato direto com um consultor pelo WhatsApp.',
    url: 'https://arpoador-imoveis.vercel.app', screenshot: 'assets/img/sites/arpoador.webp',
    tags: ['Busca de imóveis', 'Vitrine de destaques', 'WhatsApp', 'SEO local'],
    theme: { accent: '#d9c8a4' }
  },
  {
    id: 103, status: 'real',
    name: 'Vinicius Ribeiro',
    category: 'Imobiliário', type: 'Site de corretor', location: 'Araçatuba — SP',
    description: 'Site para corretor de imóveis em Araçatuba: curadoria de imóveis em destaque, serviços de compra, venda, locação e consultoria, e agendamento de visitas direto com o corretor.',
    url: 'https://vinicius-imoveis.vercel.app', screenshot: 'assets/img/sites/vinicius.webp',
    tags: ['Imóveis em destaque', 'Agendamento de visitas', 'WhatsApp', 'Marca pessoal'],
    theme: { accent: '#c8b48c' }
  },
  {
    id: 1, status: 'real',
    name: 'Aurora Prime Integrativa',
    category: 'Estética', type: 'Site institucional', location: 'Itapevi — SP',
    description: 'Site da clínica de estética integrativa: apresenta tratamentos de laser, bronzeamento e harmonização com fotos e linguagem acolhedora, reforça a confiança com depoimentos e leva o visitante ao agendamento online ou pelo WhatsApp.',
    url: 'https://primeaurora.com.br', screenshot: 'assets/img/sites/aurora.webp',
    tags: ['Agendamento online', 'WhatsApp', 'Depoimentos', 'SEO local'],
    theme: { accent: '#596044' }
  },
  {
    id: 2, status: 'real',
    name: 'Harmonic Head Spa',
    category: 'Saúde & Bem-estar', type: 'Site institucional', location: 'Cajamar — SP',
    description: 'Site do primeiro head spa de Cajamar: apresenta os rituais com fotos do próprio espaço, explica cada experiência e leva direto ao agendamento pelo WhatsApp.',
    url: 'https://harmonicheadspa.vercel.app', screenshot: 'assets/img/sites/harmonic.webp',
    tags: ['Fotos do espaço', 'Agendamento via WhatsApp', 'Perguntas frequentes', 'Depoimentos'],
    theme: { accent: '#9c6746' }
  },
  {
    id: 3, status: 'real',
    name: 'Neide Estética',
    category: 'Estética', type: 'Site institucional', location: 'Osasco — SP',
    description: 'Site para clínica de estética facial e corporal com duas unidades em Osasco: tratamentos explicados com clareza, depoimentos de clientes e agendamento da avaliação pelo WhatsApp.',
    url: 'https://neide-estetica.vercel.app', screenshot: 'assets/img/sites/neide.webp',
    tags: ['Duas unidades', 'Agendamento via WhatsApp', 'Depoimentos', 'SEO local'],
    theme: { accent: '#d9c3a5' }
  },
  {
    id: 4, status: 'real',
    name: 'Dra. Mariana Garrido',
    category: 'Estética', type: 'Site institucional', location: 'Alphaville · Cajamar — SP',
    description: 'Site para clínica de harmonização facial: apresenta tratamentos como full face, botox e bioestimuladores com um visual sofisticado e conduz a paciente ao agendamento da avaliação.',
    url: 'https://marina-garrido.vercel.app', screenshot: 'assets/img/sites/garrido.webp',
    tags: ['Catálogo de tratamentos', 'Agendamento via WhatsApp', 'Depoimentos', 'Três unidades'],
    theme: { accent: '#ead8c2' }
  },
  {
    id: 5, status: 'real',
    name: 'Joana D\'arc Massoterapia',
    category: 'Saúde & Bem-estar', type: 'Site institucional', location: 'Itapevi — SP',
    description: 'Site para massoterapeuta com espaço em Itapevi e atendimento em domicílio: apresenta as massagens, as duas formas de atendimento e facilita o agendamento pelo WhatsApp.',
    url: 'https://joana-darc-massoterapia.vercel.app', screenshot: 'assets/img/sites/joana.webp',
    tags: ['Atendimento em domicílio', 'Agendamento via WhatsApp', 'Depoimentos', 'SEO local'],
    theme: { accent: '#b7956a' }
  },
  {
    id: 6, status: 'real',
    name: 'Loja da Mary',
    category: 'E-commerce & Varejo', type: 'Catálogo online', location: 'Barueri — SP',
    description: 'Site para brechó em Barueri: vitrine com os achados da semana, categorias para navegar pelas peças e contato direto com a dona pelo WhatsApp para pedir mais fotos.',
    url: 'https://lojadamary.com.br', screenshot: 'assets/img/sites/mary.webp',
    tags: ['Vitrine de peças', 'Categorias', 'WhatsApp', 'Localização'],
    theme: { accent: '#6d3f27' }
  },
  {
    id: 7, status: 'real',
    name: 'Podologia Roseli Rosendo',
    category: 'Saúde & Bem-estar', type: 'Site institucional', location: 'Franca — SP',
    description: 'Site da clínica de podologia em Franca: organiza os tratamentos — de unha encravada a pé diabético — em páginas próprias para aparecer no Google, com contato direto pelo WhatsApp.',
    url: 'https://podologiaroselirosendo.com.br', screenshot: 'assets/img/sites/roseli.webp',
    tags: ['Páginas por tratamento', 'SEO local', 'WhatsApp', 'Publicações'],
    theme: { accent: '#0e7a43' }
  },
  {
    id: 102, status: 'real',
    name: 'Prime Imóveis',
    category: 'Imobiliário', type: 'Site de imobiliária', location: 'São Paulo — SP',
    description: 'Site para imobiliária boutique em São Paulo: busca com filtros por tipo, região, preço e quartos, imóveis em destaque e contato com um corretor pelo WhatsApp.',
    url: 'https://prime-imoveis-bice.vercel.app', screenshot: 'assets/img/sites/prime.webp',
    tags: ['Busca com filtros', 'Imóveis em destaque', 'Página por imóvel', 'WhatsApp'],
    theme: { accent: '#c9a46c' }
  }
];

/* Seções por segmento, na ordem em que aparecem. O 1º texto precisa ser igual ao "category" do projeto. */
const niches = [
  ['Fitness & Nutrição', 'Para quem vende acompanhamento e precisa transmitir confiança.'],
  ['Obras & Climatização', 'Prestadores de serviço que recebem pedidos de orçamento.'],
  ['Estética', 'Clínicas e profissionais de harmonização e tratamentos.'],
  ['Saúde & Bem-estar', 'Consultórios, massoterapia e spas com agendamento fácil.'],
  ['Imobiliário', 'Imobiliárias e corretores com busca e página por imóvel.'],
  ['E-commerce & Varejo', 'Lojas virtuais e vitrines para vender pela internet.'],
  ['Gastronomia', 'Cardápio, reservas e pedidos.'],
  ['Contabilidade', 'Serviços explicados com clareza.'],
  ['Hotelaria', 'Experiência imersiva do destino.']
];

/* Automações de exemplo: [aba, título, etapas [título, texto], conversa [quem, texto]]
   quem: 'in' = cliente | 'out' = resposta automática | 'btn' = botão | 'note' = aviso */
const automations = [
  ['Instagram', 'Do comentário ao direct', [
    ['Comentário', 'A pessoa comenta a palavra-chave no post.'],
    ['Mensagem no direct', 'A resposta chega com um botão.'],
    ['Link entregue', 'Ela toca no botão e recebe o que pediu.']
  ], [['note', 'Comentou no seu post: “QUERO”'], ['out', 'Oi! Vi seu comentário. Posso te enviar o catálogo por aqui?'], ['btn', 'Quero o catálogo'], ['out', 'Prontinho, aqui está o link. Qualquer dúvida, é só responder.']]],
  ['WhatsApp', 'Atendimento fora do horário', [
    ['Mensagem recebida', 'O cliente escreve depois do expediente.'],
    ['Triagem', 'O fluxo pergunta o assunto e guarda a resposta.'],
    ['Você assume', 'De manhã, a conversa já está organizada.']
  ], [['in', 'Boa noite! Vocês fazem orçamento?'], ['out', 'Boa noite! Fazemos, sim. Sobre qual serviço você quer saber?'], ['in', 'Instalação'], ['out', 'Anotado. Nossa equipe continua com você amanhã, a partir das 8h.']]],
  ['Site', 'Formulário que vira contato', [
    ['Formulário enviado', 'O visitante preenche os dados no site.'],
    ['Registro na planilha', 'O contato é salvo sem digitação.'],
    ['Aviso no celular', 'Você recebe os dados na hora.']
  ], [['note', 'Novo contato pelo site'], ['out', 'Interesse: orçamento de site. Prefere falar à tarde.'], ['note', 'Salvo na planilha de contatos'], ['btn', 'Abrir conversa']]]
];

const services = [
  ['Sites institucionais', 'A presença completa da sua empresa: quem vocês são, o que fazem e como entrar em contato.'],
  ['Landing Pages', 'Uma página focada em um serviço ou campanha, feita para levar o visitante a uma única ação.'],
  ['E-commerce', 'Lojas virtuais com vitrine organizada, páginas de produto claras e compra descomplicada.'],
  ['Sites para negócios locais', 'Clínicas, restaurantes, salões e escritórios encontrados por quem está perto.'],
  ['Páginas de vendas', 'Estrutura e texto pensados para apresentar uma oferta com clareza e convencer sem exageros.'],
  ['Automações', 'Respostas no Instagram e no WhatsApp, formulários e avisos funcionando sem trabalho manual.'],
  ['Social Media', 'Posts, carrosséis e stories com identidade visual alinhada ao seu site.'],
  ['Projetos personalizados', 'Precisa de algo diferente? Conversamos e desenhamos uma solução para o seu caso.']
];
const reasons = [
  ['Ser encontrado no Google', 'Quem procura pelo seu serviço na sua região tem mais chance de chegar até você.'],
  ['Fácil de compartilhar', 'Um único link para enviar a clientes, colocar na bio e no cartão de visita.'],
  ['Informações em um só lugar', 'Serviços, horários, endereço e contato organizados e sempre à mão.'],
  ['Apresentação profissional', 'Seus serviços explicados do jeito certo, com o visual que o seu negócio merece.'],
  ['Contato direto pelo WhatsApp', 'Do interesse à conversa em um toque, sem etapas desnecessárias.'],
  ['Mais credibilidade', 'Um site bem feito ajuda a transmitir seriedade antes mesmo do primeiro contato.'],
  ['Disponível 24 horas', 'Seu negócio continua se apresentando mesmo quando você não está atendendo.']
];
