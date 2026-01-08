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
import testimonial01 from "./src/assets/testimonial-01.webp";
import testimonial02 from "./src/assets/testimonial-02.webp";
import testimonial03 from "./src/assets/testimonial-03.webp";
import testimonial04 from "./src/assets/testimonial-04.webp";

// Link padrão de checkout (CTAs gerais)
export const CHECKOUT_LINK = "#oferta";

export const FEATURES: FeatureItem[] = [
  {
    title: "Educação Infantil",
    description:
      "Berçário, Infantil I e II (Campos de Experiência). Planejamento completo alinhado aos eixos da BNCC.",
    icon: Heart,
  },
  {
    title: "1º e 2º Ano",
    description:
      "Foco na alfabetização e letramento, matemática básica e fundamentos essenciais para os anos iniciais.",
    icon: PenTool,
  },
  {
    title: "3º e 4º Ano",
    description:
      "Consolidação da leitura, escrita, produção textual e aprofundamento em matemática e ciências.",
    icon: BookOpen,
  },
  {
    title: "5º Ano",
    description:
      "Preparação para o ciclo seguinte, com conteúdos mais complexos e sínteses de aprendizado.",
    icon: Layers,
  },
  {
    title: "Planos Anuais/Bimestrais",
    description:
      "Planejamento organizado por bimestre com habilidades da BNCC, objetivos, metodologias e avaliação.",
    icon: Calendar,
  },
  {
    title: "Atividades e AEE",
    description:
      "Atividades com códigos BNCC prontos e planejamento específico para Atendimento Educacional Especializado.",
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
      "Plano pronto por semana, da Educação Infantil ao 5º ano, conectando o planejamento anual à rotina da sala de aula.",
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
  "Para professoras e professores da Educação Infantil ao 5º ano que querem o ano planejado com antecedência.",
  "Para quem precisa provar alinhamento à BNCC sem perder horas formatando documentos.",
  "Para profissionais de AEE que buscam um planejamento anual estruturado e atividades prontas.",
  "Para coordenadores pedagógicos que desejam uma base sólida para orientar o time de professores.",
  "Para quem está cansado de começar tudo do zero a cada ano.",
];

export const DIFFERENTIATORS = [
  "Cobertura completa: anual, bimestral, mensal, semanal e diário.",
  "Organização por faixa etária e disciplina: da Educação Infantil ao 5º ano.",
  "BNCC sempre visível, com códigos destacados em todas as atividades.",
  "Material pensado para a realidade de sala de aula, e não só para cumprir burocracia.",
  "Inclui AEE e banco de atividades específico (raridade no mercado).",
  "Ajuda real na relação com coordenação/gestão, com documentos 100% organizados.",
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 1,
    image: testimonial01,
    alt: "Depoimento WhatsApp 1",
  },
  {
    id: 2,
    image: testimonial02,
    alt: "Depoimento WhatsApp 2",
  },
  {
    id: 3,
    image: testimonial03,
    alt: "Depoimento WhatsApp 3",
  },
  {
    id: 4,
    image: testimonial04,
    alt: "Depoimento WhatsApp 4",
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
      "Sim! O kit contempla da Educação Infantil ao 5º ano. Se você mudar de turma ano que vem, o material continua sendo útil para você.",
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

import sampleNew01 from "./src/assets/sample-new-01.png";
import sampleNew02 from "./src/assets/sample-new-02.png";
import sampleNew03 from "./src/assets/sample-new-03.png";
import sampleNew04 from "./src/assets/sample-new-04.png";
import sampleNew05 from "./src/assets/sample-new-05.png";
import sampleNew06 from "./src/assets/sample-new-06.png";

// Dados das amostras (Otimizados com w=800 para carrossel maior)
export const SAMPLES = [
  {
    id: 1,
    title: "Planejamento Anual",
    description: "Estrutura completa para o ano todo.",
    image: sampleNew01,
  },
  {
    id: 2,
    title: "Planos Bimestrais",
    description: "Organização por bimestre e habilidades.",
    image: sampleNew02,
  },
  {
    id: 3,
    title: "Atividades Prontas",
    description: "Centenas de atividades alinhadas à BNCC.",
    image: sampleNew03,
  },
  {
    id: 4,
    title: "Códigos BNCC",
    description: "Todas as atividades com códigos identificados.",
    image: sampleNew04,
  },
  {
    id: 5,
    title: "Recursos AEE",
    description: "Adaptações e inclusão garantida.",
    image: sampleNew05,
  },
  {
    id: 6,
    title: "Planos Semanais",
    description: "Rotina facilitada para o professor.",
    image: sampleNew06,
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
    price: "27,00",
    installmentPrice: "2,70",
    description:
      "Para quem quer apenas o planejamento anual e bimestral obrigatório.",
    idealFor: "Quem quer começar com o essencial e adaptar ao seu jeito.",
    justification: "",
    highlight: false,
    features: [
      "Base do planejamento para 2026",
      "Estrutura pronta para organizar aulas",
      "Modelos para você preencher e adaptar",
      "Acesso ao material digital",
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
    price: "37,00",
    installmentPrice: "3,70",
    description: "A escolha favorita de 97% das professoras. O pacote total.",
    idealFor: "Quem quer mais pronto, mais completo e menos correria no ano.",
    justification: "Recomendado",
    highlight: true,
    benefitText: "Melhor custo-benefício para o ano.",
    features: [
      "Tudo do Essencial",
      "Mais materiais prontos para aplicar",
      "Mais recursos para organizar o ano",
      "Pacote mais completo para 2026",
      "Bônus incluídos",
    ],
    ctaText: "QUERO ACESSO TOTAL + BÔNUS",
    checkoutLink: "https://chekoutpay.com.br/checkout/planos-de-aula",
  },
];
