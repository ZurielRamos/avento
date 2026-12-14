// Rascunho da tradução para o português do Brasil. Pendente de revisão por um falante nativo.
import { img } from '../media';
import { path } from '../../i18n';
import type { Pages } from './index';

const to = (id: Parameters<typeof path>[0]) => path(id, 'pt');
const contact = { label: 'Escreva para nós', href: to('form') };

const pages: Pages = {
  // ——— Sobre Nós ———
  about: {
    hero: { image: img.glassTower, alt: 'Fachada de vidro de um edifício corporativo ao entardecer' },
    blocks: [
      { kind: 'split', eyebrow: 'Quem somos', title: 'Um grupo empresarial', accent: 'projetado para perdurar.', text: 'O Grupo Avento reúne empresas industriais que compartilham a mesma forma de pensar e de executar. Alinhamos propósito, estratégia e operação para crescer com estabilidade.', points: ['Sede em Medellín, Colômbia', 'Três unidades estratégicas de negócio', 'Mercados OEM, B2B e B2B2C'], image: img.factoryFloor, alt: 'Interior de uma planta metalmecânica' },
      { kind: 'stats', image: img.weldingSparks, alt: 'Faíscas de solda em uma planta', title: 'Uma operação que se mede em resultados', items: [['98%', 'OTIF'], ['20', 'Anos de experiência'], ['3', 'Unidades de negócio'], ['6', 'Dimensões do modelo']] },
    ],
  },
  history: {
    hero: { image: img.factoryFloor, alt: 'Interior de uma planta metalmecânica' },
    blocks: [
      { kind: 'split', eyebrow: 'Nossa origem', title: 'Conhecemos a indústria', accent: 'por dentro.', text: 'Nascemos no chão de fábrica, resolvendo problemas reais de manufatura. Essa experiência direta continua sendo a base de como decidimos e executamos hoje.', image: img.welder, alt: 'Soldador trabalhando em uma planta metalmecânica' },
      { kind: 'steps', eyebrow: 'Trajetória', title: 'Como chegamos', accent: 'até aqui.', items: [['Etapa 01', 'O começo', 'Uma oficina metalmecânica focada em peças sob medida para clientes industriais.'], ['Etapa 02', 'Especialização', 'Processos-chave de soldagem, dobra de tubos e estampagem com padrão OEM.'], ['Etapa 03', 'Diversificação', 'Chegam o poliuretano e os assentos para veículos leves.'], ['Etapa 04', 'Grupo Avento', 'Três unidades de negócio sob um mesmo modelo estratégico.']] },
      { kind: 'quote', image: img.welder, alt: 'Soldador trabalhando em uma planta', text: 'Organizações que perduram não são improvisadas, são projetadas.', by: 'Modelo Avento' },
    ],
  },
  milestones: {
    hero: { image: img.orangeLine, alt: 'Linha de produção com estruturas metálicas' },
    blocks: [
      { kind: 'steps', eyebrow: 'Linha do tempo', title: 'Momentos que marcam', accent: 'nosso crescimento.', text: 'Cada marco reflete uma decisão tomada a tempo e executada com disciplina.', items: [['Marco 01', 'Primeira certificação de qualidade', 'Processos documentados e auditados segundo padrões internacionais.'], ['Marco 02', 'Primeiro cliente OEM', 'Entrada na cadeia de suprimentos de um fabricante de equipamento original.'], ['Marco 03', 'Nasce a Thermoliner Seats', 'Inovação em poliuretano para motocicletas, UTVs e quadriciclos.'], ['Marco 04', 'Lançamento da NUBO', 'Chegada ao mercado de bem-estar e descanso com modelo B2B2C.'], ['Marco 05', 'OTIF acima de 98%', 'Entregas completas e no prazo como padrão do grupo.']] },
      { kind: 'gallery', eyebrow: 'Galeria', title: 'Nossa evolução', accent: 'em imagens.', images: [[img.assemblyRail, 'Linha de montagem', 'Montagem'], [img.upholsterySewing, 'Costura de estofamento para assentos', 'Assentos'], [img.pillows, 'Travesseiros de poliuretano', 'Bem-estar']] },
    ],
  },
  location: {
    hero: { image: img.medellin, alt: 'Vista de Medellín, Colômbia, com as montanhas ao fundo' },
    blocks: [
      { kind: 'split', eyebrow: 'Onde estamos', title: 'Operamos a partir de', accent: 'Medellín, Colômbia.', text: 'Nossa sede e nossas plantas ficam na região metropolitana do Vale de Aburrá, com acesso aos principais corredores logísticos do país.', points: ['Sede administrativa', 'Plantas de manufatura', 'Centro de distribuição'], image: img.medellin, alt: 'Vista panorâmica de Medellín', cta: { label: 'Como chegar', href: to('contact') } },
      { kind: 'cards', eyebrow: 'Unidades', title: 'Nossas', accent: 'instalações.', items: [['Sede corporativa', 'Endereço temporário de diagramação, Medellín.'], ['Planta UMO', 'Endereço temporário de diagramação, Itagüí.'], ['Planta SEKI / NUBO', 'Endereço temporário de diagramação, Envigado.']] },
    ],
  },
  // ——— Governança Corporativa ———
  governance: {
    hero: { image: img.businessmen, alt: 'Dois executivos conversando em um escritório' },
    blocks: [
      { kind: 'split', eyebrow: 'Transparência e ética', title: 'Uma estrutura que facilita', accent: 'a execução.', text: 'Nossa governança corporativa organiza as decisões, define responsabilidades claras e alinha os incentivos de todo o sistema.', points: ['Decisões com responsáveis claros', 'Controles proporcionais ao risco', 'Prestação de contas periódica'], image: img.glassTower, alt: 'Edifício corporativo de vidro' },
      { kind: 'cards', eyebrow: 'Princípios', title: 'O que orienta', accent: 'nossas decisões.', items: [['Integridade', 'Agimos da mesma forma quando ninguém está olhando.'], ['Transparência', 'A informação chega com clareza a quem precisa dela.'], ['Responsabilidade', 'Cada decisão tem um responsável e um propósito.']] },
    ],
  },
  org: {
    hero: { image: img.glassTower, alt: 'Fachada de vidro de um edifício corporativo' },
    blocks: [
      { kind: 'steps', eyebrow: 'Estrutura', title: 'Como se organizam', accent: 'as decisões.', text: 'Estrutura temporária de diagramação.', items: [['Nível 01', 'Assembleia de acionistas', 'Define o rumo e aprova a estratégia do grupo.'], ['Nível 02', 'Conselho de administração', 'Supervisiona a execução e zela pela governança corporativa.'], ['Nível 03', 'Presidência', 'Lidera o sistema e alinha as unidades de negócio.'], ['Nível 04', 'Gerências das unidades', 'Executam a estratégia em cada mercado.']] },
      { kind: 'split', title: 'Uma estrutura a serviço', accent: 'da operação.', text: 'Não existe para mandar, mas para facilitar a execução. Cada nível tem responsabilidades claras e autonomia para decidir.', image: img.businessmen, alt: 'Executivos conversando', reverse: true },
    ],
  },
  code: {
    hero: { image: img.businessmen, alt: 'Executivos conversando em um escritório' },
    blocks: [
      { kind: 'cards', eyebrow: 'Nossos compromissos', title: 'Princípios que orientam', accent: 'nossa forma de agir.', items: [['Respeito', 'Tratamos cada pessoa com dignidade e equidade.'], ['Conformidade', 'Seguimos a lei e nossas políticas internas.'], ['Conflitos de interesse', 'Declaramos e gerenciamos qualquer conflito.'], ['Confidencialidade', 'Protegemos as informações de clientes e parceiros.'], ['Anticorrupção', 'Tolerância zero ao suborno e à fraude.'], ['Segurança', 'Cuidamos da integridade das pessoas em cada processo.']] },
      { kind: 'docs', title: 'Baixe', accent: 'o código.', items: [['Código de Conduta', 'PDF · Documento temporário'], ['Política anticorrupção', 'PDF · Documento temporário']] },
    ],
  },
  ethics: {
    hero: { image: img.glassTower, alt: 'Edifício corporativo de vidro' },
    blocks: [
      { kind: 'steps', eyebrow: 'Como funciona', title: 'Um canal seguro', accent: 'e confidencial.', text: 'Qualquer pessoa pode relatar, de boa-fé, uma conduta contrária aos nossos princípios.', items: [['Passo 01', 'Relate', 'Descreva o seu caso de forma anônima ou identificada.'], ['Passo 02', 'Recebemos', 'Um comitê independente registra o relato.'], ['Passo 03', 'Investigamos', 'Analisamos os fatos com confidencialidade.'], ['Passo 04', 'Respondemos', 'Informamos a conclusão e as ações tomadas.']] },
      { kind: 'split', title: 'Sem retaliação.', accent: 'Com total sigilo.', text: 'Protegemos a identidade de quem relata e proibimos qualquer retaliação. Canal temporário de diagramação.', image: img.businessmen, alt: 'Executivos conversando', cta: contact },
    ],
  },
  // ——— Unidades de negócio ———
  umo: {
    hero: { image: img.welder, alt: 'Soldador trabalhando em uma planta metalmecânica' },
    blocks: [
      { kind: 'split', eyebrow: 'Capacidades', title: 'Metalmecânica', accent: 'com padrão OEM.', text: 'Produzimos peças metalmecânicas para fabricantes de equipamento original, com processos controlados e entregas no prazo.', points: ['Soldagem MIG / TIG', 'Dobra de tubos', 'Estampagem', 'Pintura eletrostática'], image: img.orangeLine, alt: 'Operador soldando uma estrutura metálica', reverse: true },
      { kind: 'gallery', eyebrow: 'Planta', title: 'Assim trabalhamos', accent: 'na UMO.', images: [[img.factoryFloor, 'Planta metalmecânica', 'Planta'], [img.assemblyRail, 'Linha de montagem', 'Montagem'], [img.medellin, 'Vista de Medellín, Colômbia', 'Medellín']] },
    ],
  },
  seki: {
    hero: { image: img.upholsterySewing, alt: 'Costura de estofamento para assentos' },
    blocks: [
      { kind: 'split', eyebrow: 'Capacidades', title: 'Assentos em poliuretano', accent: 'para veículos leves.', text: 'Projetamos e fabricamos assentos para motocicletas, UTVs e quadriciclos, com moldes de baixo custo e um time to market de dois meses.', points: ['Espumação de poliuretano', 'Estofamento e costura', 'Moldes de baixo custo', 'Lotes curtos'], image: img.assemblyRail, alt: 'Sistema de trilhos em uma linha de montagem', reverse: true },
      { kind: 'gallery', eyebrow: 'Produto', title: 'Do projeto', accent: 'ao assento.', images: [[img.upholsterySewing, 'Costura de estofamento', 'Estofamento'], [img.orangeLine, 'Operador em estrutura metálica', 'Estruturas'], [img.factoryFloor, 'Planta de produção', 'Planta']] },
    ],
  },
  nubo: {
    hero: { image: img.pillows, alt: 'Cama com travesseiros tricotados em tons neutros' },
    blocks: [
      { kind: 'split', eyebrow: 'Capacidades', title: 'Tendências em bem-estar', accent: 'ao alcance do mercado.', text: 'Desenvolvemos produtos de descanso em poliuretano para marcas próprias e de terceiros, com estoque make to stock.', points: ['Travesseiros e colchonetes', 'Marca própria ou de terceiros', 'Baixo volume', 'Modelo B2B2C'], image: img.pillows, alt: 'Travesseiros de poliuretano', reverse: true },
      { kind: 'quote', image: img.pillows, alt: 'Travesseiros em tons neutros', text: 'Conectamos as tendências do mercado à rentabilidade dos nossos clientes.', by: 'NUBO' },
    ],
  },
  // ——— Talentos e Parcerias ———
  talent: {
    hero: { image: img.factoryFloor, alt: 'Operadores trabalhando em uma planta de produção' },
    blocks: [
      { kind: 'split', eyebrow: 'Pessoas e fornecedores', title: 'Um ecossistema que eleva', accent: 'o padrão.', text: 'Buscamos pessoas com liderança inspiradora e parceiros que compartilhem nossa disciplina operacional.', image: img.businessmen, alt: 'Executivos conversando', cta: contact },
    ],
  },
  work: {
    hero: { image: img.upholsterySewing, alt: 'Estofador trabalhando em sua estação' },
    blocks: [
      { kind: 'cards', eyebrow: 'Por que a Avento', title: 'Cresça em um ecossistema', accent: 'que valoriza a execução.', items: [['Aprendizado real', 'Você trabalha no chão de fábrica e com clientes desde o primeiro dia.'], ['Autonomia', 'Decisões com responsáveis claros e espaço para propor.'], ['Desenvolvimento', 'Planos de capacitação e crescimento por competências.']] },
      { kind: 'split', eyebrow: 'Vagas', title: 'Candidate-se', accent: 'às nossas vagas.', text: 'Envie seu currículo e conte em qual área você quer contribuir. Processo temporário de diagramação.', points: ['Produção e qualidade', 'Engenharia e design', 'Administração e finanças'], image: img.welder, alt: 'Soldador trabalhando na planta', cta: contact },
    ],
  },
  supplier: {
    hero: { image: img.assemblyRail, alt: 'Sistema de trilhos em uma linha de montagem' },
    blocks: [
      { kind: 'steps', eyebrow: 'Processo', title: 'Torne-se um', accent: 'parceiro estratégico.', items: [['Passo 01', 'Cadastro', 'Envie as informações da sua empresa.'], ['Passo 02', 'Avaliação', 'Analisamos capacidades, qualidade e conformidade.'], ['Passo 03', 'Homologação', 'Validamos amostras e documentação.'], ['Passo 04', 'Parceria', 'Integramos sua empresa à nossa cadeia.']] },
      { kind: 'split', title: 'O que buscamos', accent: 'em um fornecedor.', text: 'Parceiros que compartilhem nosso padrão de qualidade, conformidade e execução.', points: ['Qualidade certificada', 'Entregas no prazo', 'Conformidade legal'], image: img.orangeLine, alt: 'Linha de produção', reverse: true, cta: contact },
    ],
  },
  // ——— Conformidade ———
  compliance: {
    hero: { image: img.glassTower, alt: 'Edifício corporativo de vidro' },
    blocks: [
      { kind: 'split', eyebrow: 'Documentação legal', title: 'A confiança', accent: 'se conquista com fatos.', text: 'Aqui você encontra as políticas e os documentos que sustentam nossa conformidade.', image: img.businessmen, alt: 'Executivos conversando' },
    ],
  },
  legal: {
    hero: { image: img.glassTower, alt: 'Edifício corporativo de vidro' },
    blocks: [
      { kind: 'docs', eyebrow: 'Documentos', title: 'Políticas', accent: 'e documentos legais.', text: 'Documentos temporários de diagramação.', items: [['Política de tratamento de dados pessoais', 'PDF · Documento temporário'], ['Termos e condições', 'PDF · Documento temporário'], ['Política SAGRILAFT (prevenção à lavagem de dinheiro)', 'PDF · Documento temporário'], ['Programa de ética empresarial', 'PDF · Documento temporário'], ['Política de qualidade', 'PDF · Documento temporário']] },
    ],
  },
};
export default pages;
