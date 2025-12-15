import {
  BookOpen,
  Calendar,
  CheckCircle,
  FileText,
  Layers,
  PenTool,
  Heart,
} from "lucide-react";
import { FeatureItem, BonusItem, FaqItem, TestimonialItem } from "./types";

import bonusMonthly from "./src/assets/bonus-monthly.webp";
import bonusWeekly from "./src/assets/bonus-weekly.webp";
import bonusDaily from "./src/assets/bonus-daily.webp";
import bonusAee from "./src/assets/bonus-aee.webp";
import bonusCalendar from "./src/assets/bonus-calendar.webp";
import sampleAnnual from "./src/assets/sample-annual.webp";
import sampleLesson from "./src/assets/sample-lesson.webp";
import sampleCodes from "./src/assets/sample-codes.webp";
import sampleAee from "./src/assets/sample-aee.webp";

// Link padrão de checkout (CTAs gerais)
export const CHECKOUT_LINK = "#oferta";

export const FEATURES: FeatureItem[] = [
  {
    title: "Planos Anuais/Bimestrais",
    description:
      "Do 1º ao 5º ano. Planejamento organizado por bimestre, habilidades da BNCC, objetivos, metodologias, desenvolvimento e avaliação.",
    icon: Layers,
  },
  {
    title: "Plano Anual AEE",
    description:
      "Planejamento específico para Atendimento Educacional Especializado, com objetivos, habilidades e recursos acessíveis.",
    icon: Heart,
  },
  {
    title: "Atividades com Códigos BNCC",
    description:
      "Atividades prontas ligadas diretamente às habilidades e códigos para facilitar registro, relatório e documentação pedagógica.",
    icon: FileText,
  },
];

export const BONUS: BonusItem[] = [
  {
    title: "Planos Mensais 2026",
    description:
      "Distribuição de conteúdos, habilidades e objetivos ao longo dos meses, facilitando a visão do ano como um todo.",
    image: bonusMonthly,
  },
  {
    title: "Planos Semanais",
    description:
      "Plano pronto por semana, do 1º ao 5º ano, conectando o planejamento anual à rotina da sala de aula.",
    image: bonusWeekly,
  },
  {
    title: "Planos Diários",
    description:
      "Modelos de planos diários com campos para objetivo, conteúdo, desenvolvimento, recursos e avaliação, já ligados à BNCC.",
    image: bonusDaily,
  },
  {
    title: "+500 Atividades para AEE",
    description:
      "Banco de atividades variadas para o Atendimento Educacional Especializado, cobrindo áreas sensoriais, cognitivas, motoras e de linguagem.",
    image: bonusAee,
  },
  {
    title: "Calendário Pedagógico 2026",
    description:
      "Calendário com datas importantes e quadros para acompanhar projetos, avaliações e habilidades ao longo do ano.",
    image: bonusCalendar,
  },
];

export const AUDIENCE_CHECKLIST = [
  "Para professoras e professores do 1º ao 5º ano que querem o ano planejado com antecedência.",
  "Para quem precisa provar alinhamento à BNCC sem perder horas formatando documentos.",
  "Para profissionais de AEE que buscam um planejamento anual estruturado e atividades prontas.",
  "Para coordenadores pedagógicos que desejam uma base sólida para orientar o time de professores.",
  "Para quem está cansado de começar tudo do zero a cada ano.",
];

export const DIFFERENTIATORS = [
  "Cobertura completa: anual, bimestral, mensal, semanal e diário.",
  "BNCC sempre visível, com códigos destacados em todas as atividades.",
  "Material pensado para a realidade de sala de aula, e não só para cumprir burocracia.",
  "Inclui AEE e banco de atividades específico (raridade no mercado).",
  "Ajuda real na relação com coordenação/gestão, com documentos 100% organizados.",
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: "Mariana S.",
    role: "Professora do 3º Ano",
    text: "Gente, esse kit salvou meu janeiro! Eu sempre demorava semanas para montar o anual. Com esse material, só ajustei para a minha turma e entreguei para a coordenadora. Ela elogiou muito a organização da BNCC.",
  },
  {
    name: "Cláudia R.",
    role: "Professora de AEE",
    text: "Dificílimo achar material de qualidade para AEE que não seja infantil demais ou desconectado. As 500 atividades são ótimas e o plano anual me deu um norte maravilhoso para 2026.",
  },
  {
    name: "Fernanda T.",
    role: "Professora do 1º Ano",
    text: "O que eu mais amei foram os códigos da BNCC nas atividades. Facilita demais na hora de preencher o diário de classe e os relatórios. Valeu cada centavo.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "O material é físico ou digital?",
    answer:
      "O material é 100% digital (arquivos em PDF e Word/editáveis onde aplicável). Você recebe o acesso por e-mail para baixar e imprimir quantas vezes quiser.",
  },
  {
    question: "Como recebo o Kit?",
    answer:
      "Assim que o pagamento for confirmado, você recebe um e-mail automático da plataforma com o link de acesso à área de membros para baixar todos os arquivos.",
  },
  {
    question: "Por quanto tempo tenho acesso?",
    answer:
      "O acesso ao material é vitalício. Você pode baixar e guardar no seu computador para usar em 2026 e nos próximos anos.",
  },
  {
    question: "Posso usar em turmas diferentes?",
    answer:
      "Sim! O kit contempla do 1º ao 5º ano. Se você mudar de turma ano que vem, o material continua sendo útil para você.",
  },
  {
    question: "Os planos realmente seguem a BNCC?",
    answer:
      "Sim, todo o material foi estruturado com base nas competências e habilidades da Base Nacional Comum Curricular.",
  },
  {
    question: "Serve para qualquer rede (municipal, estadual, particular)?",
    answer:
      "Sim. Como a BNCC é a base nacional, o material serve para qualquer escola, bastando fazer pequenas adaptações regionais se necessário.",
  },
];

import sample01 from "./src/assets/sample-01.webp";
import sample02 from "./src/assets/sample-02.webp";
import sample03 from "./src/assets/sample-03.webp";
import sample04 from "./src/assets/sample-04.webp";
import sample05 from "./src/assets/sample-05.webp";
import sample06 from "./src/assets/sample-06.webp";
import sample07 from "./src/assets/sample-07.webp";

// Dados das amostras (Otimizados com w=800 para carrossel maior)
export const SAMPLES = [
  {
    id: 1,
    title: "Planejamento Anual",
    description: "Estrutura completa para o ano todo.",
    image: sample01,
  },
  {
    id: 2,
    title: "Planos Bimestrais",
    description: "Organização por bimestre e habilidades.",
    image: sample02,
  },
  {
    id: 3,
    title: "Atividades Prontas",
    description: "Centenas de atividades alinhadas à BNCC.",
    image: sample03,
  },
  {
    id: 4,
    title: "Códigos BNCC",
    description: "Todas as atividades com códigos identificados.",
    image: sample04,
  },
  {
    id: 5,
    title: "Recursos AEE",
    description: "Adaptações e inclusão garantida.",
    image: sample05,
  },
  {
    id: 6,
    title: "Planos Semanais",
    description: "Rotina facilitada para o professor.",
    image: sample06,
  },
  {
    id: 7,
    title: "Diários de Classe",
    description: "Modelos prontos para preenchimento.",
    image: sample07,
  },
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
  { name: "Tatiane F.", location: "Belém, PA" },
];

export const PLANS = [
  {
    id: "essential",
    title: "Kit Essencial 2026",
    price: "19,90",
    installmentPrice: "1,79",
    description:
      "Para quem quer apenas o planejamento anual e bimestral obrigatório.",
    highlight: false,
    features: [
      "Planejamento Anual e Bimestral",
      "Plano Anual AEE",
      "Atividades com Códigos BNCC",
      "Arquivos Editáveis (Word)",
      "Acesso Vitalício",
    ],
    missingFeatures: [
      "Planos Semanais Prontos",
      "Planos Diários Editáveis",
      "+500 Atividades AEE Extras",
      "Calendário Pedagógico 2026",
      "Bônus Exclusivos",
    ],
    ctaText: "QUERO APENAS O BÁSICO",
    checkoutLink: "https://chekoutpay.com.br/checkout/planos-de-aula-mj4ujgmj",
  },
  {
    id: "complete",
    title: "Kit Completo 2026",
    price: "29,90",
    installmentPrice: "2,79",
    description: "A escolha favorita de 97% das professoras. O pacote total.",
    highlight: true,
    features: [
      "TUDO do Kit Essencial",
      "Planos Semanais Prontos",
      "Planos Diários Editáveis",
      "+500 Atividades AEE Extras",
      "Calendário Pedagógico 2026",
      "Bônus Exclusivos Extras",
    ],
    ctaText: "QUERO ACESSO TOTAL + BÔNUS",
    checkoutLink: "https://chekoutpay.com.br/checkout/planos-de-aula",
  },
];
