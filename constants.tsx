import { 
  BookOpen, 
  Calendar, 
  CheckCircle, 
  FileText, 
  Layers, 
  PenTool,
  Heart
} from 'lucide-react';
import { FeatureItem, BonusItem, FaqItem, TestimonialItem } from './types';

// Link de checkout (simulado)
export const CHECKOUT_LINK = "#oferta";

export const FEATURES: FeatureItem[] = [
  {
    title: "Planos Anuais/Bimestrais",
    description: "Do 1º ao 5º ano. Planejamento organizado por bimestre, habilidades da BNCC, objetivos, metodologias, desenvolvimento e avaliação.",
    icon: Layers
  },
  {
    title: "Plano Anual AEE",
    description: "Planejamento específico para Atendimento Educacional Especializado, com objetivos, habilidades e recursos acessíveis.",
    icon: Heart
  },
  {
    title: "Atividades com Códigos BNCC",
    description: "Atividades prontas ligadas diretamente às habilidades e códigos para facilitar registro, relatório e documentação pedagógica.",
    icon: FileText
  }
];

export const BONUS: BonusItem[] = [
  {
    title: "Planos Mensais 2026",
    description: "Distribuição de conteúdos, habilidades e objetivos ao longo dos meses, facilitando a visão do ano como um todo.",
    image: "https://i.imgur.com/iptXuab.png"
  },
  {
    title: "Planos Semanais",
    description: "Plano pronto por semana, do 1º ao 5º ano, conectando o planejamento anual à rotina da sala de aula.",
    image: "https://i.imgur.com/4QY0mgk.png"
  },
  {
    title: "Planos Diários",
    description: "Modelos de planos diários com campos para objetivo, conteúdo, desenvolvimento, recursos e avaliação, já ligados à BNCC.",
    image: "https://i.imgur.com/9lioBAN.png"
  },
  {
    title: "+500 Atividades para AEE",
    description: "Banco de atividades variadas para o Atendimento Educacional Especializado, cobrindo áreas sensoriais, cognitivas, motoras e de linguagem.",
    image: "https://i.imgur.com/i0QTFmp.png"
  },
  {
    title: "Calendário Pedagógico 2026",
    description: "Calendário com datas importantes e quadros para acompanhar projetos, avaliações e habilidades ao longo do ano.",
    image: "https://i.imgur.com/IziBwON.png"
  }
];

export const AUDIENCE_CHECKLIST = [
  "Para professoras e professores do 1º ao 5º ano que querem o ano planejado com antecedência.",
  "Para quem precisa provar alinhamento à BNCC sem perder horas formatando documentos.",
  "Para profissionais de AEE que buscam um planejamento anual estruturado e atividades prontas.",
  "Para coordenadores pedagógicos que desejam uma base sólida para orientar o time de professores.",
  "Para quem está cansado de começar tudo do zero a cada ano."
];

export const DIFFERENTIATORS = [
  "Cobertura completa: anual, bimestral, mensal, semanal e diário.",
  "BNCC sempre visível, com códigos destacados em todas as atividades.",
  "Material pensado para a realidade de sala de aula, e não só para cumprir burocracia.",
  "Inclui AEE e banco de atividades específico (raridade no mercado).",
  "Ajuda real na relação com coordenação/gestão, com documentos 100% organizados."
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: "Mariana S.",
    role: "Professora do 3º Ano",
    text: "Gente, esse kit salvou meu janeiro! Eu sempre demorava semanas para montar o anual. Com esse material, só ajustei para a minha turma e entreguei para a coordenadora. Ela elogiou muito a organização da BNCC."
  },
  {
    name: "Cláudia R.",
    role: "Professora de AEE",
    text: "Dificílimo achar material de qualidade para AEE que não seja infantil demais ou desconectado. As 500 atividades são ótimas e o plano anual me deu um norte maravilhoso para 2026."
  },
  {
    name: "Fernanda T.",
    role: "Professora do 1º Ano",
    text: "O que eu mais amei foram os códigos da BNCC nas atividades. Facilita demais na hora de preencher o diário de classe e os relatórios. Valeu cada centavo."
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "O material é físico ou digital?",
    answer: "O material é 100% digital (arquivos em PDF e Word/editáveis onde aplicável). Você recebe o acesso por e-mail para baixar e imprimir quantas vezes quiser."
  },
  {
    question: "Como recebo o Kit?",
    answer: "Assim que o pagamento for confirmado, você recebe um e-mail automático da plataforma com o link de acesso à área de membros para baixar todos os arquivos."
  },
  {
    question: "Por quanto tempo tenho acesso?",
    answer: "O acesso ao material é vitalício. Você pode baixar e guardar no seu computador para usar em 2026 e nos próximos anos."
  },
  {
    question: "Posso usar em turmas diferentes?",
    answer: "Sim! O kit contempla do 1º ao 5º ano. Se você mudar de turma ano que vem, o material continua sendo útil para você."
  },
  {
    question: "Os planos realmente seguem a BNCC?",
    answer: "Sim, todo o material foi estruturado com base nas competências e habilidades da Base Nacional Comum Curricular."
  },
  {
    question: "Serve para qualquer rede (municipal, estadual, particular)?",
    answer: "Sim. Como a BNCC é a base nacional, o material serve para qualquer escola, bastando fazer pequenas adaptações regionais se necessário."
  }
];

// Dados das amostras (Otimizados com w=800 para carrossel maior)
export const SAMPLES = [
  {
    id: 1,
    title: "Planejamento Anual Estruturado",
    description: "Visão geral com competências e habilidades organizadas bimestralmente.",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    title: "Planos de Aula Detalhados",
    description: "Passo a passo da aula, metodologia e recursos necessários.",
    image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    title: "Atividades com Códigos BNCC",
    description: "Folhas de atividades prontas para imprimir com o código da habilidade no cabeçalho.",
    image: "https://images.unsplash.com/photo-1596496356938-a22e1a7296f9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    title: "Material de AEE",
    description: "Atividades adaptadas e inclusivas com foco no desenvolvimento cognitivo e motor.",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }
];

// Dados para notificação de prova social
export const RECENT_BUYERS = [
  { name: "Ana P.", location: "São Paulo, SP" },
  { name: "Juliana M.", location: "Rio de Janeiro, RJ" },
  { name: "Carla S.", location: "Belo Horizonte, MG" },
  { name: "Patrícia L.", location: "Curitiba, PR" },
  { name: "Fernanda R.", location: "Porto Alegre, RS" },
  { name: "Beatriz C.", location: "Salvador, BA" },
  { name: "Larissa T.", location: "Recife, PE" },
  { name: "Camila O.", location: "Brasília, DF" },
  { name: "Mariana G.", location: "Fortaleza, CE" },
  { name: "Renata B.", location: "Goiânia, GO" },
  { name: "Vanessa D.", location: "Manaus, AM" },
  { name: "Tatiane F.", location: "Belém, PA" }
];