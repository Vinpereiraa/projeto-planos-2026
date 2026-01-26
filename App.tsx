import React, { useState, useEffect, useRef } from "react";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Lock,
  Star,
  ShieldCheck,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Eye,
  Hand,
  Loader2,
  Sparkles,
  BookOpen,
  Download,
  FileText,
  AlertTriangle,
  Clock,
  X,
  Heart,
  PenTool,
  Layers,
} from "lucide-react";
import heroTeacher from "./src/assets/hero-teacher-v2.webp";
import contextTeacher from "./src/assets/context-teacher.webp"; // Mantendo por segurança se usado em outro lugar, se não, linter remove.
import audiencePin from "./src/assets/audience-pin.webp";
import bonusBundle from "./src/assets/bonus-bundle.webp";
import authorImg from "./src/assets/author.webp";
import mockupMaterial from "./src/assets/mockup-material.png";
import bgPatternCubes from "./src/assets/bg-pattern-cubes.png";

import {
  FEATURES,
  BONUS,
  AUDIENCE_CHECKLIST,
  DIFFERENTIATORS,
  TESTIMONIALS,
  FAQ_ITEMS,
  CHECKOUT_LINK,
  SAMPLES,
  RECENT_BUYERS,
  PLANS,
} from "./constants";

// --- UI Components ---

interface ButtonProps {
  children?: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "pulse";
  className?: string;
  onClick?: (e?: React.MouseEvent) => void;
  fullWidth?: boolean;
  href?: string;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  className = "",
  onClick,
  fullWidth = false,
  href,
}) => {
  const baseStyles =
    "font-extrabold text-lg md:text-xl py-3 md:py-4 px-6 md:px-8 rounded-2xl shadow-lg transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0 active:shadow-sm flex items-center justify-center gap-2 md:gap-3 uppercase tracking-wide relative overflow-hidden group";

  const variants = {
    primary:
      "bg-gradient-to-r from-green-500 to-green-600 text-white shadow-green-500/30 hover:shadow-green-500/50 border-b-4 border-green-700",
    pulse:
      "bg-gradient-to-r from-green-500 to-green-600 text-white shadow-green-500/30 border-b-4 border-green-700 animate-pulse",
    secondary:
      "bg-brand-yellow text-brand-blue border-b-4 border-yellow-500 shadow-yellow-500/30 hover:brightness-110",
    outline:
      "bg-transparent border-2 border-white text-white hover:bg-white/10",
  };

  return (
    <a
      href={href ?? CHECKOUT_LINK}
      className={`${baseStyles} ${variants[variant]} ${
        fullWidth ? "w-full" : ""
      } ${className}`}
      onClick={onClick}
    >
      <span className="absolute top-0 left-0 w-full h-full bg-white/20 transform -skew-x-12 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></span>
      <span className="relative z-10 flex items-center gap-2 text-center leading-tight">
        {children}
      </span>
    </a>
  );
};

interface SectionProps {
  children?: React.ReactNode;
  className?: string;
  id?: string;
  pattern?: boolean;
}

const Section: React.FC<SectionProps> = ({
  children,
  className = "",
  id = "",
  pattern = false,
}) => (
  <section
    id={id}
    className={`py-8 md:py-12 px-4 md:px-8 relative ${
      pattern ? "bg-grid-pattern" : ""
    } ${className}`}
  >
    <div className="max-w-6xl mx-auto relative z-10">{children}</div>
  </section>
);

interface CardProps {
  children?: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ children, className = "" }) => (
  <div
    className={`glass-card rounded-2xl p-6 md:p-8 transition-all duration-300 ${className}`}
  >
    {children}
  </div>
);

interface AccordionItemProps {
  question: string;
  answer: string;
}

const AccordionItem: React.FC<AccordionItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-gray-100 mb-3 md:mb-4 rounded-xl bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <button
        className={`w-full py-4 px-5 md:py-5 md:px-6 text-left flex justify-between items-center focus:outline-none transition-colors duration-200 ${
          isOpen ? "bg-brand-light" : "bg-white"
        }`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="font-bold text-brand-blue text-base md:text-lg pr-4 leading-tight">
          {question}
        </span>
        <div
          className={`p-1.5 md:p-2 rounded-full transition-colors shrink-0 ${
            isOpen ? "bg-brand-blue text-white" : "bg-gray-100 text-gray-500"
          }`}
        >
          {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </div>
      </button>
      <div
        className={`transition-all duration-300 ease-in-out overflow-hidden ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="p-5 md:p-6 pt-2 text-gray-600 leading-relaxed border-t border-gray-50 text-sm md:text-base">
          {answer}
        </div>
      </div>
    </div>
  );
};

interface PricingCardProps {
  plan: (typeof PLANS)[0];
  onSelect?: () => void;
}

const PricingCard: React.FC<PricingCardProps> = ({ plan, onSelect }) => {
  return (
    <div
      className={`relative rounded-3xl p-6 md:p-8 flex flex-col items-center h-full transition-all duration-300 w-full ${
        plan.highlight
          ? "bg-white border-4 border-brand-yellow shadow-[0_0_50px_rgba(250,204,21,0.4)] transform scale-105 md:-translate-y-6 md:hover:-translate-y-8 z-20 ring-4 ring-yellow-100/20"
          : "bg-white/95 border border-gray-200 shadow-sm opacity-90 hover:opacity-100 scale-95"
      }`}
    >
      {plan.highlight && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-auto bg-brand-green text-white font-bold uppercase text-xs px-4 py-1.5 rounded-full shadow-md tracking-wider border-2 border-white text-center whitespace-nowrap z-30">
          {plan.justification || "Recomendado"}
        </div>
      )}

      <div className="text-center mb-6 w-full">
        <h3
          className={`text-2xl md:text-3xl font-black mb-2 ${
            plan.highlight ? "text-brand-green" : "text-gray-600"
          }`}
        >
          {plan.title}
        </h3>

        <div className="flex flex-col items-center justify-center px-4 mt-2">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
            Ideal para:
          </p>
          <p className="text-gray-600 text-sm font-medium leading-snug">
            {plan.idealFor}
          </p>
        </div>
      </div>

      {plan.highlight && (
        <div className="w-full mb-6 flex items-center justify-center relative">
          <div className="absolute w-40 h-40 bg-brand-yellow/10 rounded-full blur-3xl -z-10"></div>
          <img
            src={bonusBundle}
            alt="Kit Completo"
            loading="lazy"
            className="w-40 md:w-52 h-auto object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.15)]"
          />
        </div>
      )}

      {/* Preço */}
      <div className="mb-6 text-center w-full relative">
        {plan.highlight && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-brand-green/5 blur-3xl -z-10 rounded-full"></div>
        )}
        <span className="text-gray-400 font-bold text-lg md:text-xl line-through block mb-1">
          De R$ {plan.highlight ? "97,00" : "69,90"}
        </span>
        
        <div className="flex items-center justify-center gap-1 mb-2">
          <span
            className={`text-5xl md:text-6xl font-black tracking-tighter tabular-nums ${
              plan.highlight ? "text-brand-green" : "text-gray-800"
            }`}
          >
            <span className="text-2xl md:text-3xl font-bold mr-1">8x R$</span>
            {plan.installmentPrice}
          </span>
        </div>

        <div className={`inline-block px-4 py-1.5 rounded-lg ${plan.highlight ? "bg-green-50 text-green-700 border border-green-100" : "bg-gray-50 text-gray-600"}`}>
          <p className="text-sm font-bold">
            ou R$ {plan.price} à vista
          </p>
        </div>
        {plan.highlight && plan.benefitText && (
           <p className="text-brand-green font-bold text-sm mt-2">{plan.benefitText}</p>
        )}
      </div>

      {/* Lista de Features */}
      <div className="w-full mb-8 grow space-y-4">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">
          Inclui:
        </p>
        {/* Features Inclusas */}
        <ul className="space-y-3">
          {plan.features.map((feature, i) => (
            <li key={i} className="flex items-start gap-3 w-full group">
              <CheckCircle
                className={`shrink-0 w-5 h-5 mt-0.5 ${
                  plan.highlight
                    ? "text-brand-green fill-green-50"
                    : "text-gray-400"
                }`}
              />
              <span
                className={`text-sm text-left leading-tight ${
                  feature.includes("TUDO") ? "font-bold" : "font-medium"
                } ${plan.highlight ? "text-gray-800" : "text-gray-600"}`}
              >
                {feature}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="w-full mt-auto">
        <Button
          variant={plan.highlight ? "pulse" : "primary"}
          className={`w-full text-lg font-bold py-5 rounded-xl ${
            plan.highlight
              ? "shadow-green-300 transform hover:scale-[1.02]"
              : "!bg-none bg-gray-100 !text-gray-500 hover:!bg-gray-200 hover:!text-gray-700 shadow-none border-transparent"
            }`}
          href={plan.checkoutLink}
          onClick={(e) => {
            if (onSelect) {
              e?.preventDefault();
              onSelect();
            }
          }}
        >
          {plan.ctaText}
        </Button>
        <p className="text-center text-[10px] text-gray-400 mt-3 font-medium flex items-center justify-center gap-1">
          ✅ Garantia de 7 dias
        </p>
      </div>
    </div>
  );
};

// --- Sales Notification Component ---
const SalesNotification = () => {
  const [visible, setVisible] = useState(false);
  const [buyer, setBuyer] = useState(RECENT_BUYERS[0]);

  useEffect(() => {
    const showNotification = () => {
      const randomBuyer =
        RECENT_BUYERS[Math.floor(Math.random() * RECENT_BUYERS.length)];
      setBuyer(randomBuyer);
      setVisible(true);

      setTimeout(() => {
        setVisible(false);
      }, 5000);
    };

    const initialTimer = setTimeout(showNotification, 5000);

    const intervalTimer = setInterval(() => {
      setTimeout(showNotification, Math.random() * 5000);
    }, 20000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(intervalTimer);
    };
  }, []);

  return (
    <div
      className={`fixed bottom-4 left-4 md:bottom-6 md:left-6 z-50 transition-all duration-700 transform ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-10 opacity-0 pointer-events-none"
      }`}
    >
      <div className="relative">
        <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-brand-green/10 via-brand-yellow/10 to-brand-blue/10 blur-md -z-10"></div>
        <div
          role="status"
          aria-live="polite"
          className="bg-white/95 backdrop-blur-md rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.08)] border border-gray-100 ring-1 ring-gray-50 px-3 py-2.5 flex items-center gap-3 max-w-[260px] md:max-w-[300px]"
        >
          <div className="relative shrink-0">
            <div className="bg-green-50 rounded-full p-1.5 shadow-sm">
              <CheckCircle className="w-3.5 h-3.5 text-brand-green" />
            </div>
          </div>
          <div className="flex-1">
            <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wide mb-0.5 flex items-center gap-1">
              <span className="w-1 h-1 bg-brand-green rounded-full"></span>
              Compra recente
            </p>
            <p className="text-xs text-gray-700 font-medium leading-tight">
              <span className="font-bold text-brand-green">{buyer.name}</span> de {buyer.location} garantiu o kit.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Carousel Component (Simplified) ---
const SamplesCarousel = () => {
  const [curr, setCurr] = useState(0);
  const [imagesLoaded, setImagesLoaded] = useState<Record<number, boolean>>({});
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleImageLoad = (id: number) => {
    setImagesLoaded((prev) => ({ ...prev, [id]: true }));
  };

  const scrollToSlide = (index: number) => {
    if (scrollRef.current) {
      const width = scrollRef.current.offsetWidth;
      scrollRef.current.scrollTo({
        left: width * index,
        behavior: "smooth",
      });
    }
  };

  const prev = () => {
    const newIndex = curr === 0 ? SAMPLES.length - 1 : curr - 1;
    scrollToSlide(newIndex);
  };

  const next = () => {
    const newIndex = curr === SAMPLES.length - 1 ? 0 : curr + 1;
    scrollToSlide(newIndex);
  };

  const handleScroll = () => {
    if (scrollRef.current) {
      const width = scrollRef.current.offsetWidth;
      // Use .round to find the closest index
      const index = Math.round(scrollRef.current.scrollLeft / width);
      if (index !== curr) {
        setCurr(index);
      }
    }
  };

  // Auto-slide
  useEffect(() => {
    const slideInterval = setInterval(next, 6000);
    return () => clearInterval(slideInterval);
  }, [curr]); // Depend on curr to ensure we scroll from current position

  return (
    <div className="relative w-full max-w-4xl mx-auto mt-8 px-4 group">
      <div className="flex items-center gap-2 md:gap-6">
        {/* Prev Button (Desktop) */}
        <button
          onClick={prev}
          className="hidden md:flex p-3 rounded-full bg-white border border-gray-200 shadow-md text-brand-blue hover:bg-brand-blue hover:text-white transition-colors z-10"
          aria-label="Anterior"
        >
          <ChevronLeft size={24} />
        </button>

        {/* Image Container */}
        <div className="flex-1 rounded-2xl relative shadow-lg overflow-hidden bg-white aspect-[210/297] max-w-[350px] mx-auto">
          {/* Scroll Container */}
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="w-full h-full flex overflow-x-auto snap-x snap-mandatory scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']"
          >
            {SAMPLES.map((s) => (
              <div
                key={s.id}
                className="min-w-full h-full snap-center relative flex items-center justify-center bg-white"
              >
                {!imagesLoaded[s.id] && (
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-50">
                    <Loader2 className="w-8 h-8 text-brand-blue animate-spin opacity-50" />
                  </div>
                )}
                <img
                  src={s.image}
                  alt={s.title}
                  loading="lazy"
                  onLoad={() => handleImageLoad(s.id)}
                  className={`w-full h-full object-contain transition-opacity duration-500 ${
                    imagesLoaded[s.id] ? "opacity-100" : "opacity-0"
                  }`}
                  draggable="false"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Next Button (Desktop) */}
        <button
          onClick={next}
          className="hidden md:flex p-3 rounded-full bg-white border border-gray-200 shadow-md text-brand-blue hover:bg-brand-blue hover:text-white transition-colors z-10"
          aria-label="Próximo"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Mobile Navigation Controls */}
      <div className="flex md:hidden justify-between items-center mt-4 px-2">
        <button
          onClick={prev}
          className="p-2 rounded-full bg-white border border-gray-200 shadow-sm text-gray-600"
        >
          <ChevronLeft size={20} />
        </button>
        <span className="text-sm text-gray-400 font-medium">
          {curr + 1} / {SAMPLES.length}
        </span>
        <button
          onClick={next}
          className="p-2 rounded-full bg-white border border-gray-200 shadow-sm text-gray-600"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Text Info Below Image */}
      <div className="text-center mt-6 max-w-2xl mx-auto">
        <h3 className="text-xl md:text-2xl font-bold text-brand-blue mb-2 transition-all duration-300">
          {SAMPLES[curr].title}
        </h3>
        <p className="text-gray-600 md:text-lg leading-relaxed transition-all duration-300">
          {SAMPLES[curr].description}
        </p>
      </div>
    </div>
  );
};

// --- Testimonial Carousel Component ---
const TestimonialCarousel = () => {
  const [curr, setCurr] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToSlide = (index: number) => {
    if (scrollRef.current) {
      const width = scrollRef.current.offsetWidth;
      scrollRef.current.scrollTo({
        left: width * index,
        behavior: "smooth",
      });
    }
  };

  const prev = () => {
    const newIndex = curr === 0 ? TESTIMONIALS.length - 1 : curr - 1;
    scrollToSlide(newIndex);
  };

  const next = () => {
    const newIndex = curr === TESTIMONIALS.length - 1 ? 0 : curr + 1;
    scrollToSlide(newIndex);
  };

  const handleScroll = () => {
    if (scrollRef.current) {
      const width = scrollRef.current.offsetWidth;
      const index = Math.round(scrollRef.current.scrollLeft / width);
      if (index !== curr) {
        setCurr(index);
      }
    }
  };

  // Auto-slide
  useEffect(() => {
    const slideInterval = setInterval(next, 5000);
    return () => clearInterval(slideInterval);
  }, [curr]);

  return (
    <div className="relative w-full max-w-4xl mx-auto mt-8 px-4 group">
      <div className="flex items-center gap-2 md:gap-6">
        {/* Prev Button (Desktop) */}
        <button
          onClick={prev}
          className="hidden md:flex p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-lg text-white hover:bg-white/20 transition-colors z-10"
          aria-label="Anterior"
        >
          <ChevronLeft size={24} />
        </button>

        {/* Image Container */}
        <div className="flex-1 rounded-2xl relative shadow-2xl overflow-hidden bg-white/5 backdrop-blur-sm border border-white/10 aspect-[9/16] md:aspect-[3/4] max-w-[300px] md:max-w-[350px] mx-auto">
          {/* Scroll Container */}
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="w-full h-full flex overflow-x-auto snap-x snap-mandatory scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']"
          >
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="min-w-full h-full snap-center relative flex items-center justify-center p-2"
              >
                <img
                  src={t.image}
                  alt={t.alt}
                  loading="lazy"
                  className="w-full h-full object-contain rounded-xl drop-shadow-xl"
                  draggable="false"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Next Button (Desktop) */}
        <button
          onClick={next}
          className="hidden md:flex p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-lg text-white hover:bg-white/20 transition-colors z-10"
          aria-label="Próximo"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Mobile Navigation Controls */}
      <div className="flex md:hidden justify-between items-center mt-4 px-8 text-white/80">
        <button
          onClick={prev}
          className="p-2 rounded-full bg-white/10 border border-white/20 shadow-sm"
        >
          <ChevronLeft size={20} />
        </button>
        <span className="text-sm font-medium">
          {curr + 1} / {TESTIMONIALS.length}
        </span>
        <button
          onClick={next}
          className="p-2 rounded-full bg-white/10 border border-white/20 shadow-sm"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

// --- Upsell Modal Component ---
const UpsellModal = ({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) => {
  if (!isOpen) return null;

  const completePlan = PLANS.find((p) => p.id === "complete");
  const essentialPlan = PLANS.find((p) => p.id === "essential");

  if (!completePlan || !essentialPlan) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-white rounded-2xl md:rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden animate-fade-in-up transform transition-all mx-2 md:mx-0 flex flex-col max-h-[90vh] md:max-h-none">
        {/* Header */}
        <div className="bg-brand-yellow/10 p-5 md:p-6 text-center border-b border-brand-yellow/10 shrink-0">
          <div className="inline-block bg-red-100 text-red-600 px-3 py-0.5 md:py-1 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-wide mb-2 md:mb-3 animate-pulse">
            Espere! Oferta Especial
          </div>
          <h3 className="text-xl md:text-3xl font-black text-brand-blue leading-tight">
            Leve o Kit Completo por apenas{" "}
            <span className="text-brand-green bg-green-50 px-1 md:px-2 rounded-lg decoration-wavy underline decoration-brand-yellow whitespace-nowrap">
              + R$ 10,00
            </span>
          </h3>
        </div>

        {/* Body - Scrollable on small screens if needed */}
        <div className="p-5 md:p-8 space-y-4 md:space-y-6 overflow-y-auto">
          <p className="text-gray-600 text-center text-base md:text-lg leading-relaxed">
            Você escolheu o Kit Essencial por <strong>R$ 27,00</strong>. <br className="hidden md:block" />
            Por só <strong>R$ 47,00</strong> (diferença de R$ 20), você leva:
          </p>

          <div className="bg-slate-50 rounded-xl p-4 md:p-5 border border-slate-100">
            <ul className="space-y-2 md:space-y-3">
              {[
                "Planos Semanais Prontos",
                "Planos Diários Editáveis",
                "+500 Atividades AEE Extras",
                "Calendário Pedagógico 2026",
                "Bônus Exclusivos Extras",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2 md:gap-3">
                  <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-brand-green shrink-0 mt-0.5" />
                  <span className="font-semibold text-gray-700 text-xs md:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 pt-2">
            {/* Botão de Aceite - Modesto mas Claro */}
            <Button
              variant="primary"
              className="w-full text-sm md:text-lg py-3 md:py-4 shadow-lg hover:shadow-xl !uppercase"
              href={completePlan.checkoutLink}
            >
              Sim! Quero o Completo por R$ 47
            </Button>
            
            {/* Botão de Recusa - Diferenciado (Outline/Ghost) */}
            <a
              href={essentialPlan.checkoutLink}
              className="block w-full text-center py-3 rounded-xl border-2 border-gray-100 text-gray-400 font-bold text-xs md:text-sm hover:text-gray-600 hover:border-gray-300 hover:bg-gray-50 transition-all cursor-pointer"
            >
              Não, obrigado. Quero apenas o Básico.
            </a>
          </div>
        </div>
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-3 right-3 md:top-4 md:right-4 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors z-10"
        >
          <X size={20} />
        </button>
      </div>
    </div>
  );
};

// --- Main App Component ---

export default function App() {
  const [isUpsellOpen, setIsUpsellOpen] = useState(false);

  return (
    <div className="font-sans text-gray-800 bg-slate-50 overflow-x-hidden selection:bg-brand-yellow selection:text-brand-blue">
      {/* Upsell Modal */}
      <UpsellModal
        isOpen={isUpsellOpen}
        onClose={() => setIsUpsellOpen(false)}
      />

      {/* Sales Notification - Prova Social */}
      <SalesNotification />

      {/* SEÇÃO 1 – HERO DE ABERTURA */}
      <div className="bg-[#0F2646] text-white pt-8 pb-8 md:pt-10 md:pb-12 px-4 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none bg-[radial-gradient(circle_at_50%_50%,_rgba(37,99,235,0.4),transparent_70%)]"></div>
        <div className="absolute top-20 right-10 w-64 h-64 bg-brand-yellow/10 rounded-full blur-3xl animate-float"></div>
        <div
          className="absolute bottom-20 left-10 w-48 h-48 bg-brand-green/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        ></div>

        <div className="max-w-4xl mx-auto text-center relative z-10 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 px-3 py-1 md:px-4 md:py-1.5 rounded-full text-xs md:text-sm font-semibold mb-6 md:mb-8 shadow-lg animate-fade-in-up">
            <span className="w-2 h-2 rounded-full bg-brand-yellow animate-pulse"></span>
            <span className="text-brand-yellow tracking-wide uppercase">
              Atualizado 2026
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-4 md:mb-6 leading-tight tracking-tight drop-shadow-xl max-w-3xl">
            Chega de sofrer para montar <br />
            <span className="relative inline-block mt-1 md:mt-2">
              <span className="relative z-10 text-brand-yellow font-hand transform -rotate-2 inline-block">
                planos de aula
              </span>
              <span className="absolute bottom-1 md:bottom-2 left-0 w-full h-2 md:h-3 bg-brand-blue/50 -z-0 blur-sm rounded-full"></span>
            </span>
            <span className="ml-2 md:ml-3">em 2026!</span>
          </h1>

          <p className="text-base sm:text-lg md:text-2xl text-blue-100 mb-6 md:mb-10 max-w-2xl mx-auto leading-relaxed font-light px-4">
            Organize seu ano letivo com materiais pedagógicos prontos, editáveis e alinhados à BNCC.
          </p>

          {/* Feature Pills */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-6 md:mb-10 px-2">
            {[
              "Educação Infantil ao 5º Ano",
              "Planejamentos Anuais a Diários",
              "100% Alinhado à BNCC",
            ].map((text, i) => (
              <div
                key={i}
                className="flex items-center gap-1.5 md:gap-2 bg-white/5 backdrop-blur-md px-3 py-2 md:px-5 md:py-2.5 rounded-xl border border-white/10 hover:bg-white/10 hover:border-brand-yellow/50 transition-all duration-300 cursor-default shadow-sm group"
              >
                <CheckCircle className="text-brand-yellow w-4 h-4 md:w-5 md:h-5 shrink-0 group-hover:scale-110 transition-transform" />
                <span className="font-medium text-xs md:text-base">{text}</span>
              </div>
            ))}
          </div>

          {/* Teacher Image with Glass Frame */}
          <div className="relative w-80 md:w-[32rem] max-w-full mx-auto mb-8 md:mb-10 group perspective-1000">
            <div className="absolute inset-0 bg-brand-yellow rounded-[2rem] transform rotate-3 translate-y-2 group-hover:rotate-6 group-hover:translate-y-4 transition-transform duration-500 shadow-xl"></div>
            <div className="absolute inset-0 bg-brand-green rounded-[2rem] transform -rotate-3 translate-y-2 group-hover:-rotate-6 group-hover:translate-y-4 transition-transform duration-500 opacity-80"></div>
            <img
              src={heroTeacher}
              alt="Professora Feliz com o Planejamento"
              className="relative rounded-[2rem] shadow-2xl border-4 border-white/90 w-full aspect-square object-cover object-top transform transition-transform duration-500 group-hover:scale-[1.02]"
              loading="eager"
            />
            {/* Floating Badge */}
            <div className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 bg-white p-3 md:p-4 rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.2)] flex items-center gap-3 animate-bounce-slow max-w-[150px] md:max-w-[180px] text-left border border-gray-100 z-20">
              <div className="bg-green-100 p-1.5 md:p-2 rounded-full shrink-0">
                <BookOpen className="text-green-600 w-5 h-5 md:w-6 md:h-6" />
              </div>
              <div>
                <p className="text-[10px] md:text-xs text-gray-500 font-bold uppercase">
                  Formato
                </p>
                <p className="font-bold text-gray-800 text-xs md:text-sm leading-tight">
                  100% Editável (Word)
                </p>
              </div>
            </div>
          </div>

          {/* CTA Button Area */}
          <div className="flex flex-col items-center gap-3 md:gap-4 relative z-20 mb-10 md:mb-12 w-full px-4">
            <Button
              variant="primary"
              className="w-full md:w-auto text-lg md:text-xl px-8 py-4 md:px-12 md:py-5 shadow-[0_0_40px_rgba(34,197,94,0.3)] hover:shadow-[0_0_60px_rgba(34,197,94,0.5)]"
            >
              QUERO MEU KIT 2026 AGORA
            </Button>
            <div className="flex items-center justify-center gap-4">
              <p className="text-xs md:text-sm text-blue-200/80 flex items-center gap-1.5 font-medium">
                <Lock size={12} className="text-brand-yellow" /> Acesso imediato
              </p>
              <p className="text-xs md:text-sm text-blue-200/80 flex items-center gap-1.5 font-medium">
                <ShieldCheck size={12} className="text-brand-yellow" /> Garantia de 7 dias
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SEÇÃO 2 – CONTEXTO / DOR x SOLUÇÃO (Versão Cirúrgica) */}
      <Section className="bg-slate-50 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-red-100/40 rounded-full blur-3xl animate-float -z-10"></div>
        <div
          className="absolute bottom-0 left-0 w-80 h-80 bg-blue-100/30 rounded-full blur-3xl animate-float -z-10"
          style={{ animationDelay: "3s" }}
        ></div>

        <div className="text-center mb-8 md:mb-10 max-w-4xl mx-auto">
          <span className="font-bold text-red-500 tracking-widest uppercase text-xs md:text-sm bg-red-50 px-3 py-1 rounded-full border border-red-100">
            Pare o ciclo da exaustão
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-brand-blue mt-4 leading-tight">
            Seu domingo à noite não deveria ser para{" "}
            <span className="relative inline-block text-red-600">
              <span className="absolute inset-0 bg-red-100 transform -skew-y-2 rounded -z-10"></span>
              planejar aulas
            </span>
            .
          </h2>
          <p className="text-gray-600 mt-6 text-lg md:text-xl leading-relaxed font-medium">
            Você ama ensinar, mas a burocracia está roubando o tempo que deveria
            ser seu e da sua família.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-stretch max-w-5xl mx-auto">
          {/* Card DOR (Pain) */}
          <div className="bg-white p-6 md:p-8 rounded-3xl border border-red-100 shadow-sm relative group hover:border-red-200 hover:shadow-md transition-all">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-red-50 border border-red-100 p-3 rounded-2xl shadow-sm">
              <AlertTriangle className="text-red-500 w-6 h-6 md:w-8 md:h-8" />
            </div>
            <h3 className="text-center font-bold text-gray-400 uppercase tracking-widest text-xs md:text-sm mb-6 mt-4">
              Realidade Atual
            </h3>
            <ul className="space-y-4 md:space-y-6">
              <li className="flex gap-4 items-center opacity-80">
                <Clock className="w-5 h-5 md:w-6 md:h-6 text-red-400 shrink-0" />
                <p className="text-gray-600 text-sm md:text-base font-medium">
                  Horas perdidas buscando códigos na BNCC.
                </p>
              </li>
              <li className="flex gap-4 items-center opacity-80">
                <FileText className="w-5 h-5 md:w-6 md:h-6 text-red-400 shrink-0" />
                <p className="text-gray-600 text-sm md:text-base font-medium">
                  Copiar e colar interminável em tabelas.
                </p>
              </li>
              <li className="flex gap-4 items-center opacity-80">
                <AlertTriangle className="w-5 h-5 md:w-6 md:h-6 text-red-400 shrink-0" />
                <p className="text-gray-600 text-sm md:text-base font-medium">
                  Insegurança se o plano está correto.
                </p>
              </li>
              <li className="flex gap-4 items-center opacity-80">
                <X className="w-5 h-5 md:w-6 md:h-6 text-red-400 shrink-0" />
                <p className="text-gray-600 text-sm md:text-base font-medium">
                  Sem tempo livre para a família.
                </p>
              </li>
            </ul>
          </div>

          {/* Card SOLUÇÃO (Gain) */}
          <div className="bg-white p-6 md:p-8 rounded-3xl border-2 border-green-500 shadow-2xl relative transform md:-translate-y-4 hover:-translate-y-5 transition-transform duration-300">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-green-500 border-4 border-white p-3 rounded-2xl shadow-lg ring-4 ring-green-50">
              <Sparkles className="text-white w-6 h-6 md:w-8 md:h-8 animate-pulse" />
            </div>
            <div className="absolute top-4 right-4 animate-bounce-slow">
              <span className="bg-green-100 text-green-700 text-[10px] md:text-xs font-bold px-2 py-1 rounded-md uppercase border border-green-200">
                Desejado
              </span>
            </div>

            <h3 className="text-center font-bold text-brand-blue uppercase tracking-widest text-xs md:text-sm mb-6 mt-4">
              Com o Kit 2026
            </h3>
            <ul className="space-y-4 md:space-y-6">
              <li className="flex gap-4 items-center">
                <div className="bg-green-100 p-1.5 rounded-full shrink-0">
                  <Check className="w-4 h-4 text-green-600 stroke-[3]" />
                </div>
                <p className="text-brand-blue text-sm md:text-base font-bold">
                  Planejamento pronto em minutos.
                </p>
              </li>
              <li className="flex gap-4 items-center">
                <div className="bg-green-100 p-1.5 rounded-full shrink-0">
                  <Check className="w-4 h-4 text-green-600 stroke-[3]" />
                </div>
                <p className="text-brand-blue text-sm md:text-base font-bold">
                  100% alinhado à BNCC.
                </p>
              </li>
              <li className="flex gap-4 items-center">
                <div className="bg-green-100 p-1.5 rounded-full shrink-0">
                  <Check className="w-4 h-4 text-green-600 stroke-[3]" />
                </div>
                <p className="text-brand-blue text-sm md:text-base font-bold">
                  Segurança total com a coordenação.
                </p>
              </li>
              <li className="flex gap-4 items-center">
                <div className="bg-green-100 p-1.5 rounded-full shrink-0">
                  <Check className="w-4 h-4 text-green-600 stroke-[3]" />
                </div>
                <p className="text-brand-blue text-sm md:text-base font-bold">
                  Finais de semana livres.
                </p>
              </li>
            </ul>
            <div className="mt-8 pt-6 border-t border-gray-100 text-center">
              <p className="font-hand text-xl md:text-2xl text-brand-green">
                "É só baixar, adaptar e aplicar."
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* SEÇÃO 3 – O QUE VOCÊ VAI RECEBER */}
      <Section
        id="conteudo"
        className="bg-[#0B5D3B] text-white relative mt-4 md:mt-8"
        pattern
      >
        {/* Subtle Glow */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent animate-pulse pointer-events-none"></div>

        <div className="text-center mb-12 relative z-10 pt-4 md:pt-8">
          <span className="font-hand text-brand-yellow text-xl md:text-3xl rotate-2 inline-block mb-2">
            O que tem na caixa?
          </span>
          <h2 className="text-3xl md:text-5xl font-black mb-4">
            Um pacote completo
          </h2>
          <p className="text-green-100 text-base md:text-lg max-w-2xl mx-auto px-4">
            Tudo o que você precisa para lecionar com tranquilidade e segurança
            pedagógica.
          </p>
          <div className="mt-8 px-4 relative z-10">
            <img
              src={mockupMaterial}
              alt="Pacote Completo - Visualização do Kit"
              className="mx-auto w-full md:max-w-lg rounded-xl shadow-2xl border-4 border-white/20 transform hover:scale-[1.01] transition-transform duration-500"
              loading="lazy"
            />
          </div>
        </div>

        <div className="max-w-5xl mx-auto mb-12 relative z-10 px-4">
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 md:p-8">
            <h3 className="text-xl md:text-2xl font-bold mb-6 text-center flex items-center justify-center gap-3">
              <span className="bg-brand-yellow text-brand-green rounded-full p-1">
                <Check size={20} />
              </span>
              Você recebe:
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-left max-w-3xl mx-auto">
              {[
                "Educação Infantil (Berçário ao Pré-II)",
                "Ensino Fundamental (1º ao 5º Ano)",
                "Planejamentos Anuais e Bimestrais",
                "Planejamentos Mensais e Semanais",
                "Planos Diários Detalhados",
                "Atividades Prontas com códigos BNCC",
                "Adaptações AEE (Educação Especial)",
                "Arquivos 100% Editáveis (Word)",
              ].map((item, i) => (
                <li
                  key={i}
                  className="flex items-center gap-3 text-green-50 font-medium text-sm md:text-base bg-white/5 p-3 rounded-lg border border-white/5 hover:bg-white/10 transition-colors"
                >
                  <CheckCircle className="text-brand-yellow shrink-0 w-5 h-5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 relative z-10 pb-12">
          {FEATURES.map((feature, idx) => (
            <div
              key={idx}
              className="group bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8 hover:bg-white/20 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.2)] transition-all duration-300"
            >
              <div className="w-12 h-12 md:w-14 md:h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-4 md:mb-6 text-brand-yellow group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300 shadow-inner">
                <feature.icon size={24} className="md:w-7 md:h-7" />
              </div>
              <h3 className="text-lg md:text-xl font-bold mb-3 tracking-tight">
                {feature.title}
              </h3>
              <p className="text-green-50 leading-relaxed text-sm opacity-90">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center relative z-10 pb-8 md:pb-12">
          <Button
            variant="secondary"
            className="w-full md:w-auto px-12 py-5 shadow-xl"
          >
            SIM, QUERO ESSE PACOTE
          </Button>
        </div>
      </Section>

      {/* SEÇÃO DE AMOSTRAS (CARROSSEL) */}
      <Section id="amostras" className="bg-brand-blue/5 pb-8 pt-8">
        <div className="text-center mb-8">
          <div className="inline-flex justify-center items-center gap-2 px-4 py-1 rounded-full bg-blue-50 text-brand-blue font-bold text-xs md:text-sm mb-4 uppercase tracking-wider">
            <Eye size={14} /> Espiada Exclusiva
          </div>
          <h2 className="text-2xl md:text-4xl font-black text-brand-blue mb-4">
            Veja o material por dentro
          </h2>
          <p className="text-sm md:text-base text-gray-500 max-w-xl mx-auto px-4">
            Design limpo, organizado e profissional. Tudo pronto para você
            imprimir ou editar.
          </p>
        </div>

        <SamplesCarousel />

        <div className="text-center mt-8 md:mt-12 text-xs md:text-sm text-gray-400 font-medium">
          *Imagens ilustrativas. O material é 100% digital.
        </div>
      </Section>

      {/* SEÇÃO 4 – BÔNUS */}
      <Section
        id="bonus"
        className="bg-gray-50 border-t border-dashed border-gray-200 relative overflow-hidden"
      >
        {/* Floating Shapes */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-brand-yellow/10 rounded-full animate-float -z-0"></div>
        <div
          className="absolute bottom-40 right-10 w-32 h-32 bg-brand-blue/5 rounded-lg rotate-12 animate-float -z-0"
          style={{ animationDelay: "1.5s" }}
        ></div>

        <div className="text-center mb-8 md:mb-10 relative z-10">
          <h2 className="text-2xl md:text-5xl font-black text-brand-blue mb-3 md:mb-4">
            <span className="text-brand-green">+5 Bônus</span> Exclusivos
          </h2>
          <p className="text-lg md:text-xl text-gray-600 font-hand">
            Para deixar seu 2026 totalmente organizado
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 relative z-10">
          {BONUS.map((item, idx) => (
            <Card
              key={idx}
              className="bg-white border border-gray-100 hover:border-brand-yellow/50 hover:shadow-2xl relative overflow-hidden group p-0 pb-6 flex flex-col h-full transition-all duration-300 hover:-translate-y-2"
            >
              {/* Image Showcase - Refined Presentation */}
              <div className="aspect-square w-full bg-slate-50 relative border-b border-gray-50 p-6 flex items-center justify-center overflow-visible group-hover:bg-brand-lightBlue/5 transition-colors duration-500">
                {/* Decorative background circle behind image */}
                <div className="absolute w-32 h-32 bg-white rounded-full blur-2xl opacity-80 group-hover:opacity-100 transition-opacity"></div>

                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-auto max-h-full object-contain drop-shadow-lg transform transition-all duration-500 group-hover:scale-105 group-hover:-rotate-1 group-hover:-translate-y-2 relative z-10 rounded-lg"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-brand-lightBlue text-white rounded-lg">
                    <span className="text-2xl font-bold opacity-20">
                      Bônus {idx + 1}
                    </span>
                  </div>
                )}

                {/* Premium Badge */}
                <div className="absolute top-4 right-4 bg-gradient-to-r from-brand-yellow to-yellow-400 text-brand-blue font-bold px-4 py-1.5 text-xs rounded-full shadow-md z-20 tracking-wide transform group-hover:scale-110 transition-transform">
                  GRÁTIS
                </div>
              </div>

              <div className="p-6 md:p-8 flex flex-col flex-grow text-center">
                <h3 className="text-lg md:text-xl font-bold text-brand-blue mb-2 group-hover:text-brand-green transition-colors leading-tight">
                  {item.title}
                </h3>
                
                {/* Price Anchor */}
                <div className="mb-4 flex flex-col items-center gap-1">
                   <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">
                     Valor individual: <span className="line-through decoration-red-400 decoration-2 font-bold">R$ {item.value}</span>
                   </p>
                   <span className="text-[10px] font-black text-white bg-green-500 px-2 py-0.5 rounded uppercase tracking-wider shadow-sm">
                     Grátis no Kit
                   </span>
                </div>

                <p className="text-gray-600 text-sm leading-relaxed flex-grow">
                  {item.description}
                </p>
              </div>
            </Card>
          ))}

          {/* Summary Card - Valor Inestimável */}
          <div className="bg-gradient-to-br from-brand-blue to-blue-900 rounded-2xl p-0 text-white shadow-2xl flex flex-col transition-all duration-300 relative overflow-hidden hover:-translate-y-2 group border border-blue-700">
          <div className="absolute inset-0 bg-repeat opacity-10" style={{ backgroundImage: `url(${bgPatternCubes})` }}></div>

            {/* Image for Summary */}
            <div className="aspect-square w-full bg-blue-950/30 overflow-hidden relative p-6 flex items-center justify-center">
              <div className="absolute w-40 h-40 bg-brand-yellow/20 rounded-full blur-3xl animate-pulse"></div>
              <img
                src={bonusBundle}
                alt="Pacote Completo"
                className="w-full h-auto max-h-full object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)] transform transition-all duration-500 group-hover:scale-105 relative z-10"
                loading="lazy"
              />

              <div className="absolute bottom-6 left-0 w-full flex justify-center z-20">
                <div className="bg-white/10 backdrop-blur-md px-4 py-1 rounded-full border border-white/20 shadow-lg">
                  <Star className="w-5 h-5 text-brand-yellow fill-brand-yellow inline-block mr-1" />
                  <span className="text-xs font-bold uppercase tracking-widest text-brand-yellow">
                    Kit Completo
                  </span>
                </div>
              </div>
            </div>

            <div className="p-6 md:p-8 pt-4 text-center flex flex-col items-center flex-grow relative z-10">
              <p className="text-blue-200 text-xs font-bold uppercase tracking-widest mb-1">
                Total em Bônus
              </p>
              <h3 className="text-3xl md:text-4xl font-black mb-1 text-white">
                R$ 249,50
              </h3>
              <div className="bg-brand-yellow text-brand-blue font-black text-sm px-3 py-1 rounded mb-4 transform -rotate-2 shadow-lg">
                 HOJE: R$ 0,00
              </div>

              <p className="text-blue-100 text-xs md:text-sm mb-6 leading-relaxed">
                Você leva todo esse material extra sem pagar nenhum centavo a mais no Kit Completo.
              </p>
              <Button
                variant="secondary"
                fullWidth
                className="text-sm py-3 px-4 mt-auto shadow-lg hover:shadow-brand-yellow/50"
              >
                GARANTIR TUDO
              </Button>
            </div>
          </div>
        </div>
      </Section>

      {/* SEÇÃO 5 – PARA QUEM É */}
      <Section
        className="bg-[#0F2646] text-white overflow-hidden relative"
        pattern
      >
        <div className="absolute -left-20 top-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>

        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center relative z-10">
          <div className="order-2 md:order-1 relative px-4 md:px-0">
            <div className="absolute inset-0 bg-brand-yellow rounded-[2rem] md:rounded-[3rem] rotate-6 translate-y-4 blur-sm opacity-50"></div>
            <img
              src={audiencePin}
              alt="Público Alvo do Kit"
              className="relative rounded-[2rem] md:rounded-[3rem] shadow-2xl border-4 border-white/20 rotate-0 hover:-rotate-1 transition duration-500 z-10"
              loading="lazy"
            />
            {/* Floating Checklist Badge */}
            <div className="absolute bottom-6 -left-2 md:bottom-10 md:-left-10 bg-white text-brand-blue p-3 md:p-4 rounded-xl shadow-xl z-20 flex items-center gap-3 animate-float max-w-[140px] md:max-w-none border border-gray-200">
              <div className="bg-green-100 p-1.5 md:p-2 rounded-full shrink-0">
                <CheckCircle
                  size={20}
                  className="text-green-600 md:w-6 md:h-6"
                />
              </div>
              <div>
                <p className="font-bold text-sm md:text-lg">100% BNCC</p>
                <p className="text-[10px] md:text-xs text-gray-500">
                  Garantido
                </p>
              </div>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <h2 className="text-2xl md:text-4xl font-black mb-6 md:mb-8 leading-tight">
              Para quem foi criado o <br />
              <span className="text-brand-yellow">Kit 2026</span>?
            </h2>
            <div className="space-y-3 md:space-y-4">
              {AUDIENCE_CHECKLIST.map((item, idx) => (
                <div
                  key={idx}
                  className="flex gap-3 md:gap-4 p-3 md:p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors duration-300 items-start"
                >
                  <div className="bg-green-500 rounded-full p-1 h-5 w-5 md:h-6 md:w-6 flex items-center justify-center shrink-0 shadow-lg shadow-green-500/30 mt-0.5">
                    <Check
                      size={12}
                      className="text-white stroke-[3] md:w-3.5 md:h-3.5"
                    />
                  </div>
                  <span className="text-sm md:text-lg text-blue-50 font-medium leading-snug">
                    {item}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <p className="font-hand text-xl md:text-2xl text-brand-yellow">
                "Se você marcou pelo menos um desses pontos, esse kit é para
                você!"
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* SEÇÃO 6 – DIFERENCIAIS */}
      <Section className="bg-white">
        <h2 className="text-2xl md:text-4xl font-black text-center text-brand-blue mb-8 md:mb-10">
          Por que somos a{" "}
          <span className="bg-brand-yellow/20 px-2 rounded">
            melhor escolha
          </span>
          ?
        </h2>
        <div className="grid md:grid-cols-2 gap-4 md:gap-6 max-w-5xl mx-auto">
          {DIFFERENTIATORS.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-4 md:gap-5 p-5 md:p-6 bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-gray-100 hover:border-brand-blue/20 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="bg-brand-lightBlue text-white w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-transform">
                <Star
                  size={20}
                  className="fill-brand-yellow text-brand-yellow md:w-6 md:h-6"
                />
              </div>
              <p className="font-semibold text-gray-700 text-sm md:text-lg leading-snug">
                {item}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* SEÇÃO 7 – COMO FUNCIONA */}
      <Section className="bg-slate-50 border-t border-gray-200 relative">
        <div className="absolute inset-0 bg-grid-pattern opacity-50 pointer-events-none"></div>
        <h2 className="text-2xl md:text-3xl font-black text-center text-brand-blue mb-8 md:mb-10 relative z-10">
          3 Passos para sua Liberdade
        </h2>

        <div className="grid md:grid-cols-3 gap-8 relative max-w-5xl mx-auto">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gray-300 to-transparent border-t-2 border-dashed border-gray-300 z-0"></div>

          {[
            {
              title: "Garanta o Acesso",
              desc: "Pagamento seguro e rápido.",
              icon: Lock,
            },
            {
              title: "Receba no E-mail",
              desc: "Acesso imediato aos arquivos.",
              icon: Download,
            },
            {
              title: "Baixe e Aplique",
              desc: "Adapte e use em minutos.",
              icon: FileText,
            },
          ].map((step, i) => (
            <div
              key={i}
              className="relative z-10 flex flex-col items-center text-center group"
            >
              <div className="w-20 h-20 md:w-24 md:h-24 bg-white rounded-full flex items-center justify-center shadow-xl border-4 border-gray-50 mb-4 md:mb-6 group-hover:scale-110 group-hover:border-brand-green transition-all duration-300">
                <div className="bg-brand-green w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center text-white">
                  <step.icon size={24} className="md:w-8 md:h-8" />
                </div>
              </div>
              <h3 className="font-bold text-lg md:text-xl mb-1 md:mb-2 text-brand-blue">
                {step.title}
              </h3>
              <p className="text-gray-500 text-sm md:text-base max-w-[200px]">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 md:mt-16 text-center relative z-10">
          <Button variant="primary" className="shadow-2xl w-full md:w-auto">
            QUERO COMEÇAR 2026 JÁ PLANEJADA
          </Button>
        </div>
      </Section>

      {/* SEÇÃO 8 – PROVA SOCIAL */}
      <Section
        className="bg-brand-blue text-white relative overflow-hidden"
        pattern
      >
        {/* Floating Particles */}
        <div className="absolute top-10 left-20 w-4 h-4 bg-brand-yellow/30 rounded-full animate-float"></div>
        <div
          className="absolute bottom-20 right-20 w-6 h-6 bg-white/10 rounded-full animate-float"
          style={{ animationDelay: "2s" }}
        ></div>

        <h2 className="text-2xl md:text-4xl font-black text-center mb-8 md:mb-10 relative z-10">
          Quem usa, <span className="text-brand-yellow">recomenda</span>
        </h2>
        
        <TestimonialCarousel />
      </Section>

      {/* SEÇÃO 9 – OFERTA FINAL (REDESIGN) */}
      <Section
        id="oferta"
        className="bg-[#0A1E3A] pt-10 pb-10 md:pt-16 md:pb-16 relative overflow-hidden"
      >
        {/* Efeitos de Luz de Palco */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-80 bg-brand-blue/50 blur-[100px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-green/10 blur-[80px] rounded-full"></div>
        <div className="absolute top-20 right-0 w-40 h-40 bg-brand-yellow/5 blur-[60px] rounded-full"></div>

        <div className="max-w-4xl mx-auto relative z-10 px-4">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
              Oferta Especial Limitada
            </h2>
            <p className="text-blue-200 text-lg">
              Comece agora sua transformação
            </p>
          </div>

          {/* Bloco Escolha Rápida */}
          <div className="w-full max-w-md mx-auto bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 mb-16 relative z-20 text-center shadow-lg">
            <h3 className="text-brand-yellow font-bold text-xs uppercase tracking-widest mb-3 text-center">OFERTA ÚNICA</h3>
            <div className="space-y-3 text-sm text-blue-100">
              <p>
                Você está adquirindo o <strong className="text-white">Kit Completo 2026</strong> com acesso vitalício.
              </p>
              <p>
                Inclui <strong className="text-white">todos os bônus</strong>, planejamentos editáveis e materiais adaptados (AEE).
              </p>
            </div>
            <p className="text-xs text-gray-400 mt-4 text-center italic">
              Tudo o que você precisa em um só pacote.
            </p>
          </div>

          <div className="max-w-lg mx-auto pt-8">
            {PLANS.map((plan) => (
              <PricingCard
                key={plan.id}
                plan={plan}
              />
            ))}
          </div>
        </div>
      </Section>

      {/* SEÇÃO 11 – GARANTIA */}
      <Section className="bg-gray-50">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-10 bg-white p-8 md:p-12 rounded-3xl shadow-lg border border-gray-100">
          <div className="shrink-0 relative">
            <div className="absolute inset-0 bg-brand-green blur-2xl opacity-20 rounded-full"></div>
            <div className="relative w-28 h-28 md:w-36 md:h-36 bg-[#0B5D3B] rounded-full border-[6px] border-white shadow-xl flex flex-col items-center justify-center text-white transform rotate-[-5deg] hover:rotate-0 transition-transform duration-500">
              <span className="text-4xl md:text-5xl font-black">7</span>
              <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest mt-1">
                Dias de
                <br />
                Garantia
              </span>
            </div>
          </div>
          <div className="text-center md:text-left space-y-4">
            <h3 className="text-2xl md:text-3xl font-black text-brand-blue">
              Risco Zero para você
            </h3>
            <p className="text-gray-600 leading-relaxed text-base md:text-lg">
              Se você não gostar do material, não se adaptar ou achar que não
              valeu a pena, nós devolvemos <strong>100% do seu dinheiro</strong>
              . Basta enviar um único e-mail. Sem letras miúdas.
            </p>
          </div>
        </div>
      </Section>

      

      {/* SEÇÃO 10 – FAQ */}
      <Section className="bg-white" id="faq">
        <h2 className="text-2xl md:text-4xl font-black text-center text-brand-blue mb-8 md:mb-10">
          Perguntas Frequentes
        </h2>
        <div className="max-w-3xl mx-auto">
          {FAQ_ITEMS.map((item, idx) => (
            <AccordionItem
              key={idx}
              question={item.question}
              answer={item.answer}
            />
          ))}
        </div>
      </Section>

      {/* Footer */}
      <footer className="bg-[#0F2646] text-slate-400 py-10 md:py-12 text-center text-xs md:text-sm border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-center mb-6 md:mb-8">
            <BookOpen className="text-brand-yellow w-6 h-6 md:w-8 md:h-8 opacity-50" />
          </div>
          <p className="mb-4 text-slate-300">
            © 2026 Kit Planos de Aula. Todos os direitos reservados.
          </p>

          <p className="mt-8 text-[10px] md:text-xs opacity-40 max-w-lg mx-auto leading-relaxed">
            Este site não possui vínculo institucional com o Ministério da
            Educação. O material é uma produção independente baseada nas
            diretrizes públicas da BNCC.
          </p>
        </div>
      </footer>
    </div>
  );
}
