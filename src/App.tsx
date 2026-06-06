import { ArrowUpRight } from "lucide-react";
import { motion, useInView, useScroll, useTransform, useMotionValue } from "framer-motion";
import {
  CSSProperties,
  ElementType,
  MouseEvent,
  PointerEvent as ReactPointerEvent,
  ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import aboutIconBrand from "../assets/about-icons/about-icon-brand.png";
import aboutIconGrowth from "../assets/about-icons/about-icon-growth.png";
import aboutIconWebsite from "../assets/about-icons/about-icon-website.png";
import aboutIconWorkflow from "../assets/about-icons/about-icon-workflow.png";
import lanceCartoonHead from "../assets/avatar/lance-cartoon-head.png";
import Ferrofluid from "./components/Ferrofluid";
import Lightfall from "./components/Lightfall";
import { WebsiteShowcase, ShowcaseProject } from "./components/WebsiteShowcase";
import DomeGallery from "./components/DomeGallery";
import SvgAnimations from "./components/SvgAnimations";
import EmailDesigns from "./components/EmailDesigns";
import ContactMacbook from "./components/ContactMacbook";

// Import real projects media
import aevionPreview from "../assets/live website builds and concepts/aevion/preview.webp";
import afterimagePreview from "../assets/live website builds and concepts/afterimage/preview.webp";
import cosmicMonolithPreview from "../assets/live website builds and concepts/cosmic-monolith/preview.webp";
import ctrlDesignPreview from "../assets/live website builds and concepts/ctrl-design/preview.webp";
import deepSeaObservatoryPreview from "../assets/live website builds and concepts/deep-sea-observatory/preview.webp";
import firstCupPreview from "../assets/live website builds and concepts/first-cup/preview.webp";
import kineticPreview from "../assets/live website builds and concepts/kinetic/preview.webp";
import lumaTripPreview from "../assets/live website builds and concepts/luma-trip/preview.webp";
import northlinePreview from "../assets/live website builds and concepts/northline/preview.webp";
import pulsePreview from "../assets/live website builds and concepts/pulse/preview.webp";
import sableHoneyPreview from "../assets/live website builds and concepts/sable-honey/preview.webp";
import veloraCacaoPreview from "../assets/live website builds and concepts/velora-cacao/preview.webp";


const heroLightfallColors = ["#EAF3F4", "#E8F2FF", "#87AFC0", "#6FA8FF", "#C2A15B"];
const aboutFluidColors = ["#EAF3F4", "#E8F2FF", "#87AFC0", "#6FA8FF", "#C2A15B"];

const decorImages = [
  {
    src: aboutIconBrand,
    className: "left-[2%] top-[7%] w-[104px] sm:left-[2%] sm:top-[4%] sm:w-[154px] md:left-[4%] md:w-[196px]",
    delay: 0.1,
    x: -80,
  },
  {
    src: aboutIconWebsite,
    className: "bottom-[6%] left-[1%] w-[124px] sm:left-[5%] sm:w-[170px] md:left-[8%] md:w-[220px]",
    delay: 0.25,
    x: -80,
  },
  {
    src: aboutIconWorkflow,
    className: "right-[2%] top-[7%] w-[104px] sm:right-[2%] sm:top-[4%] sm:w-[154px] md:right-[4%] md:w-[198px]",
    delay: 0.15,
    x: 80,
  },
  {
    src: aboutIconGrowth,
    className: "bottom-[6%] right-[1%] w-[124px] sm:right-[5%] sm:w-[170px] md:right-[8%] md:w-[220px]",
    delay: 0.3,
    x: 80,
  },
];

const marqueeImages = [
  "https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif",
  "https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif",
  "https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif",
  "https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif",
  "https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif",
  "https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif",
  "https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif",
  "https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif",
  "https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif",
  "https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif",
  "https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif",
  "https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif",
  "https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif",
  "https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif",
  "https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif",
  "https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif",
  "https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif",
  "https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif",
  "https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif",
  "https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif",
  "https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif",
];

const services = [
  {
    number: "01",
    label: "Web",
    name: "Premium Websites",
    description: "Custom websites and landing pages built with strong visuals, smooth interactions, and clear conversion paths. I can build clean business sites, cinematic hero sections, animated product pages, and 3D-inspired web experiences that make a brand feel more premium. Every build is shaped around making the offer easier to understand and easier to act on.",
    variant: "service-card--wide",
  },
  {
    number: "02",
    label: "Identity",
    name: "Brand Identity",
    description:
      "Logo direction, visual systems, brand styling, and design assets that make a business feel sharper and more recognizable.",
  },
  {
    number: "03",
    label: "AI",
    name: "AI Workflows",
    description:
      "Automations, AI tools, and workflow systems that help businesses save time and operate with more clarity.",
  },
  {
    number: "04",
    label: "Content",
    name: "Content Systems",
    description:
      "Short-form content workflows, hooks, scripts, thumbnails, and repeatable systems for publishing stronger content.",
  },
  {
    number: "05",
    label: "Ads",
    name: "Paid Social Creative",
    description: "Ad concepts, static creatives, campaign assets, and visual angles designed to support growth and testing.",
  },
  {
    number: "06",
    label: "Prototype",
    name: "Interactive Prototypes",
    description:
      "High-impact mockups, 3D-inspired interfaces, and live demos that help ideas feel real before full production. These are useful for pitching a concept, testing a direction, or showing what a full website, app, dashboard, or campaign system could become. The point is to create something people can actually see, click through, and believe in.",
    variant: "service-card--wide",
  },
];

const baseProjects: ShowcaseProject[] = [
  {
    id: "aevion",
    title: "Aevion",
    description: "A premium finance advice and consulting platform featuring smooth animations and a refined layout.",
    previewMedia: aevionPreview,
    liveUrl: "https://aevionadvice.com/",
    tags: ["Finance", "Animations", "Refined"],
    status: "live"
  },
  {
    id: "afterimage",
    title: "Afterimage",
    description: "A clean creative supply storefront prototype featuring smooth motion and minimal aesthetics.",
    previewMedia: afterimagePreview,
    liveUrl: "https://afterimage-supply.vercel.app/",
    tags: ["E-commerce", "Minimal", "Motion"],
    status: "live"
  },
  {
    id: "cosmic-monolith",
    title: "Cosmic Monolith",
    description: "A cinematic concept experience utilizing immersive 3D-inspired styling and layouts.",
    previewMedia: cosmicMonolithPreview,
    liveUrl: "https://cosmic-monolith-site.vercel.app/",
    tags: ["3D Styling", "Cinematic", "Layouts"],
    status: "live"
  },
  {
    id: "ctrl-design",
    title: "Ctrl Design",
    description: "A sleek creative portfolio showcase with bold visuals and interactive components.",
    previewMedia: ctrlDesignPreview,
    liveUrl: "https://ctrl-design.vercel.app/",
    tags: ["Portfolio", "Creative", "Interactive"],
    status: "live"
  },
  {
    id: "deep-sea-observatory",
    title: "Deep Sea Observatory",
    description: "An EV brand website focused on clean graphics, futuristic elements, and performance.",
    previewMedia: deepSeaObservatoryPreview,
    liveUrl: "https://ev-brand-frrg.vercel.app/",
    tags: ["EV Brand", "Futuristic", "Clean Graphics"],
    status: "live"
  },
  {
    id: "first-cup",
    title: "First Cup",
    description: "A premium coffee brand web design featuring cinematic visuals and modern grids.",
    previewMedia: firstCupPreview,
    liveUrl: "https://first-cup-nine.vercel.app/",
    tags: ["Brand Design", "Modern Grids", "Cinematic"],
    status: "live"
  },
  {
    id: "kinetic",
    title: "Kinetic",
    description: "An active motion-based web concept focusing on fluid scroll effects and dynamic interactions.",
    previewMedia: kineticPreview,
    liveUrl: "https://kinetic-blush-mu.vercel.app/",
    tags: ["Motion", "Scroll Effects", "Fluid"],
    status: "live"
  },
  {
    id: "luma-trip",
    title: "Luma Trip",
    description: "An interactive travel platform design featuring modern typography and structured layouts.",
    previewMedia: lumaTripPreview,
    liveUrl: "https://luma-trip-nu.vercel.app/",
    tags: ["Travel", "Typography", "Structured"],
    status: "live"
  },
  {
    id: "northline",
    title: "Northline",
    description: "A clean architectural design portfolio highlighting structured grids and premium visuals.",
    previewMedia: northlinePreview,
    liveUrl: "https://northline-five.vercel.app/",
    tags: ["Architecture", "Grids", "Portfolio"],
    status: "live"
  },
  {
    id: "pulse",
    title: "Pulse",
    description: "A music and event concept site featuring dense layouts, ambient motion, and a dark aesthetic.",
    previewMedia: pulsePreview,
    liveUrl: "https://pulse-navy-tau.vercel.app/",
    tags: ["Music", "Dense Grid", "Ambient Motion"],
    status: "live"
  },
  {
    id: "sable-honey",
    title: "Sable Honey",
    description: "A luxurious honey brand landing page design emphasizing high-end product presentation.",
    previewMedia: sableHoneyPreview,
    liveUrl: "https://sable-honey-site.vercel.app/",
    tags: ["Landing Page", "Luxury", "Product Design"],
    status: "live"
  },
  {
    id: "velora-cacao",
    title: "Velora Cacao",
    description: "A premium chocolate brand design highlighting rich colors, layout grids, and visual clarity.",
    previewMedia: veloraCacaoPreview,
    liveUrl: "https://velora-cacao-site.vercel.app/",
    tags: ["Branding", "Grids", "Visuals"],
    status: "live"
  }
];

const showcaseProjects: ShowcaseProject[] = Array.from({ length: 3 }).flatMap((_, i) =>
  baseProjects.map((p) => ({ ...p, id: `${p.id}-${i}` }))
);

type FadeInProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  style?: CSSProperties;
};

function FadeIn({
  as = "div",
  children,
  className,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  style,
}: FadeInProps) {
  const MotionTag = motion.create(as);

  return (
    <MotionTag
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "50px", amount: 0 }}
      transition={{ duration, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
      style={style}
    >
      {children}
    </MotionTag>
  );
}

function ContactButton({
  children = "Contact Me",
  className = "",
  href = "mailto:lancebradford10@gmail.com",
}: {
  children?: ReactNode;
  className?: string;
  href?: string;
}) {
  return (
    <a className={`contact-button ${className}`} href={href}>
      {children}
    </a>
  );
}

function LiveProjectButton() {
  return (
    <a className="live-button" href="#contact" aria-label="Open live project">
      Live Project
      <ArrowUpRight aria-hidden="true" size={18} strokeWidth={2.4} />
    </a>
  );
}

type MagnetProps = {
  children: ReactNode;
  padding?: number;
  strength?: number;
  activeTransition?: string;
  inactiveTransition?: string;
  className?: string;
};

function Magnet({
  children,
  padding = 150,
  strength = 3,
  activeTransition = "transform 0.3s ease-out",
  inactiveTransition = "transform 0.6s ease-in-out",
  className,
}: MagnetProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("translate3d(0, 0, 0)");
  const [transition, setTransition] = useState(inactiveTransition);

  function onMove(event: MouseEvent<HTMLDivElement>) {
    if (window.matchMedia("(pointer: coarse)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const withinX = event.clientX > rect.left - padding && event.clientX < rect.right + padding;
    const withinY = event.clientY > rect.top - padding && event.clientY < rect.bottom + padding;

    if (withinX && withinY) {
      setTransition(activeTransition);
      setTransform(`translate3d(${(event.clientX - centerX) / strength}px, ${(event.clientY - centerY) / strength}px, 0)`);
    }
  }

  function onLeave() {
    setTransition(inactiveTransition);
    setTransform("translate3d(0, 0, 0)");
  }

  return (
    <div
      ref={ref}
      className={className}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ transform, transition, willChange: "transform" }}
    >
      {children}
    </div>
  );
}

function AnimatedCharacter({ children, progress, index, total }: { children: string; progress: number; index: number; total: number }) {
  const start = index / total;
  const end = Math.min(1, start + 0.18);
  const opacity = progress <= start ? 0.2 : progress >= end ? 1 : 0.2 + ((progress - start) / (end - start)) * 0.8;

  return (
    <span className="relative inline-block">
      <span className="opacity-0">{children}</span>
      <span className="absolute inset-0" style={{ opacity }}>
        {children}
      </span>
    </span>
  );
}

function AnimatedText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const rect = ref.current?.getBoundingClientRect();
      if (!rect) return;
      const start = window.innerHeight * 0.8;
      const end = window.innerHeight * 0.2;
      const next = (start - rect.top) / (start - end + rect.height);
      setProgress(Math.max(0, Math.min(1, next)));
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <p ref={ref} className="about-copy">
      {text.split("").map((char, index) => (
        <AnimatedCharacter key={`${char}-${index}`} progress={progress} index={index} total={text.length}>
          {char === " " ? "\u00A0" : char}
        </AnimatedCharacter>
      ))}
    </p>
  );
}

function HeroSection() {
  const navItems = ["About", "Services", "Projects", "Contact"];

  return (
    <section id="home" className="hero-section">
      <div className="hero-lightfall" aria-hidden="true">
        <Lightfall
          colors={heroLightfallColors}
          backgroundColor="#132021"
          speed={0.42}
          streakCount={7}
          streakWidth={0.78}
          streakLength={1.35}
          glow={0.92}
          density={0.62}
          twinkle={0.58}
          zoom={2.7}
          backgroundGlow={0.34}
          opacity={0.62}
          mouseInteraction={false}
          dpr={1.5}
          mixBlendMode="screen"
        />
      </div>

      <FadeIn as="nav" className="hero-nav" y={-20}>
        {navItems.map((link) => (
          <a key={link} href={`#${link.toLowerCase()}`}>
            {link}
          </a>
        ))}
      </FadeIn>

      <FadeIn className="hero-title-wrap" delay={0.15} y={40}>
        <h1 className="hero-heading hero-title">HI, I’M LANCE</h1>
      </FadeIn>

      <FadeIn className="hero-identity" delay={0.25} y={24}>
        <p>AI-Integrated Creative Developer</p>
        <span>Websites · Branding · Content Systems · AI Workflows</span>
      </FadeIn>

      <div className="hero-avatar-wrap">
        <FadeIn delay={0.6} y={30}>
          <Magnet padding={100} strength={24}>
            <img className="hero-avatar-img" src={lanceCartoonHead} alt="Cartoon avatar of Lance" draggable="false" />
          </Magnet>
        </FadeIn>
      </div>

      <div className="hero-bottom">
        <FadeIn as="p" className="hero-intro" delay={0.35} y={20}>
          I build premium websites, sharp brand experiences, and AI-powered systems for businesses that want better execution.
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <div className="hero-actions">
            <a className="contact-button" href="#projects">
              View Projects
            </a>
            <a className="hero-secondary-button" href="#services">
              Services
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function MarqueeRow({ images, direction }: { images: string[]; direction: "right" | "left" }) {
  const ref = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const repeated = [...images, ...images, ...images];

  useEffect(() => {
    let rafId = 0;
    const updateOffset = () => {
      const rect = ref.current?.getBoundingClientRect();
      if (!rect || !trackRef.current) return;
      const sectionTop = window.scrollY + rect.top;
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      const x = direction === "right" ? offset - 200 : -(offset - 200);
      trackRef.current.style.transform = `translate3d(${x}px, 0, 0)`;
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateOffset);
    };

    updateOffset();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateOffset);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateOffset);
    };
  }, [direction]);

  return (
    <div ref={ref} className="marquee-viewport">
      <div ref={trackRef} className="marquee-track">
        {repeated.map((src, index) => (
          <img key={`${src}-${index}`} src={src} alt="" loading="lazy" />
        ))}
      </div>
    </div>
  );
}

function MarqueeSection() {
  return (
    <section className="marquee-section" aria-label="Project preview marquee">
      <MarqueeRow images={marqueeImages.slice(0, 11)} direction="right" />
      <MarqueeRow images={marqueeImages.slice(11)} direction="left" />
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="about-section">
      <div className="about-fluid-bg" aria-hidden="true">
        <Ferrofluid
          colors={aboutFluidColors}
          speed={0.16}
          scale={1.62}
          turbulence={0.58}
          fluidity={0.18}
          rimWidth={0.17}
          sharpness={2}
          shimmer={0.5}
          glow={1.15}
          flowDirection="down"
          opacity={0.42}
          mouseInteraction={true}
          mouseStrength={0.48}
          mouseRadius={0.3}
          mouseDampening={0.24}
          dpr={1.05}
          mixBlendMode="screen"
        />
      </div>

      {decorImages.map((image) => (
        <FadeIn
          key={image.src}
          className={`about-decor ${image.className}`}
          delay={image.delay}
          duration={0.9}
          x={image.x}
          y={0}
        >
          <img src={image.src} alt="" loading="lazy" />
        </FadeIn>
      ))}

      <div className="about-content">
        <FadeIn delay={0} y={40}>
          <h2 className="hero-heading section-heading">ABOUT ME</h2>
        </FadeIn>
        <div className="about-copy-group">
          <FadeIn as="p" className="about-lead" delay={0.08} y={24}>
            I like turning scattered ideas into work that feels clean, useful, and ready to launch.
          </FadeIn>
          <FadeIn as="p" className="about-copy" delay={0.16} y={24}>
            That usually means a mix of websites, branding, content, ads, automations, and AI workflows. I care about the way
            a brand looks, but I also care about whether the system behind it actually helps the business move better.
          </FadeIn>
        </div>
        <ContactButton href="#services">View Services</ContactButton>
      </div>
    </section>
  );
}

function ServiceCard({ service, index }: { service: (typeof services)[number]; index: number }) {
  function onPointerMove(event: ReactPointerEvent<HTMLElement>) {
    if (window.matchMedia("(pointer: coarse)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    event.currentTarget.style.setProperty("--mx", `${x}%`);
    event.currentTarget.style.setProperty("--my", `${y}%`);
  }

  function onPointerLeave(event: ReactPointerEvent<HTMLElement>) {
    event.currentTarget.style.setProperty("--mx", "50%");
    event.currentTarget.style.setProperty("--my", "18%");
  }

  return (
    <FadeIn delay={index * 0.08} y={28} className={`service-card-wrap ${service.variant ?? ""}`}>
      <article className="service-card" onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
        <div className="service-card__ambient" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="service-card__top">
          <span className="service-card__number">{service.number}</span>
          <span className="service-card__label">{service.label}</span>
        </div>
        <div className="service-card__body">
          <h3>{service.name}</h3>
          <p>{service.description}</p>
        </div>
      </article>
    </FadeIn>
  );
}

function ServicesSection() {
  return (
    <section id="services" className="services-section">
      <div className="services-shell">
        <FadeIn y={40} className="services-heading-block">
          <h2 className="services-title">SERVICES</h2>
          <p className="services-intro">Digital systems built to help brands look sharper, move faster, and launch with more confidence.</p>
        </FadeIn>

        <div className="services-bento-grid">
          {services.map((service, index) => (
            <ServiceCard key={service.number} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(viewportRef, { once: true, amount: 0.5 });
  const [showcaseStarted, setShowcaseStarted] = useState(false);
  const [posterOpen, setPosterOpen] = useState(false);

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => {
        setShowcaseStarted(true);
      }, 1300);
      return () => clearTimeout(timer);
    }
  }, [isInView]);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"]
  });

  const startedValue = useMotionValue(0);

  useEffect(() => {
    startedValue.set(showcaseStarted ? 1 : 0);
  }, [showcaseStarted, startedValue]);

  const showcaseOpacity = useTransform<number, number>(
    [scrollYProgress, startedValue],
    ([p, s]) => {
      if (s === 0) return 0;
      if (p < 0.225) return 1;
      if (p > 0.285) return 0;
      return 1 - (p - 0.225) / 0.06;
    }
  );

  const showcaseScale = useTransform<number, number>(
    [scrollYProgress, startedValue],
    ([p, s]) => {
      if (s === 0) return 0.96;
      if (p < 0.225) return 1;
      if (p > 0.285) return 0.95;
      return 1 - ((p - 0.225) / 0.06) * 0.05;
    }
  );

  const showcasePointerEvents = useTransform<number, "auto" | "none">(
    [scrollYProgress, startedValue],
    ([p, s]) => {
      return (s === 1 && p < 0.255) ? "auto" : "none";
    }
  );

  const showcaseVisibility = useTransform<number, "visible" | "hidden">(
    [scrollYProgress, startedValue],
    ([p, s]) => {
      return (s === 1 && p < 0.30) ? "visible" : "hidden";
    }
  );

  const postersOpacity = useTransform<number, number>(
    [scrollYProgress, startedValue],
    ([p, s]) => {
      if (s === 0) return 0;
      if (p < 0.2625) return 0;
      if (p < 0.3225) return (p - 0.2625) / 0.06;
      if (p < 0.4875) return 1;
      if (p > 0.5475) return 0;
      return 1 - (p - 0.4875) / 0.06;
    }
  );

  const postersScale = useTransform<number, number>(
    [scrollYProgress, startedValue],
    ([p, s]) => {
      if (s === 0) return 0.95;
      if (p < 0.2625) return 0.95;
      if (p < 0.3225) return 0.95 + ((p - 0.2625) / 0.06) * 0.05;
      if (p < 0.4875) return 1;
      if (p > 0.5475) return 0.95;
      return 1 - ((p - 0.4875) / 0.06) * 0.05;
    }
  );

  const postersPointerEvents = useTransform<number, "auto" | "none">(
    [scrollYProgress, startedValue],
    ([p, s]) => {
      return (s === 1 && p > 0.30 && p < 0.5175) ? "auto" : "none";
    }
  );

  const postersVisibility = useTransform<number, "visible" | "hidden">(
    [scrollYProgress, startedValue],
    ([p, s]) => {
      return (s === 1 && p > 0.24 && p < 0.57) ? "visible" : "hidden";
    }
  );

  const svgAnimationsOpacity = useTransform<number, number>(
    [scrollYProgress, startedValue],
    ([p, s]) => {
      if (s === 0) return 0;
      if (p < 0.525) return 0;
      if (p < 0.585) return (p - 0.525) / 0.06;
      if (p < 0.75) return 1;
      if (p > 0.81) return 0;
      return 1 - (p - 0.75) / 0.06;
    }
  );

  const svgAnimationsScale = useTransform<number, number>(
    [scrollYProgress, startedValue],
    ([p, s]) => {
      if (s === 0) return 0.95;
      if (p < 0.525) return 0.95;
      if (p < 0.585) return 0.95 + ((p - 0.525) / 0.06) * 0.05;
      if (p < 0.75) return 1;
      if (p > 0.81) return 0.95;
      return 1 - ((p - 0.75) / 0.06) * 0.05;
    }
  );

  const svgAnimationsPointerEvents = useTransform<number, "auto" | "none">(
    [scrollYProgress, startedValue],
    ([p, s]) => {
      return (s === 1 && p > 0.5625 && p < 0.78) ? "auto" : "none";
    }
  );

  const svgAnimationsVisibility = useTransform<number, "visible" | "hidden">(
    [scrollYProgress, startedValue],
    ([p, s]) => {
      return (s === 1 && p > 0.5025 && p < 0.85) ? "visible" : "hidden";
    }
  );

  const emailDesignsOpacity = useTransform<number, number>(
    [scrollYProgress, startedValue],
    ([p, s]) => {
      if (s === 0) return 0;
      if (p < 0.81) return 0;
      if (p > 0.87) return 1;
      return (p - 0.81) / 0.06;
    }
  );

  const emailDesignsScale = useTransform<number, number>(
    [scrollYProgress, startedValue],
    ([p, s]) => {
      if (s === 0) return 0.95;
      if (p < 0.81) return 0.95;
      if (p > 0.87) return 1;
      return 0.95 + ((p - 0.81) / 0.06) * 0.05;
    }
  );

  const emailDesignsPointerEvents = useTransform<number, "auto" | "none">(
    [scrollYProgress, startedValue],
    ([p, s]) => {
      return (s === 1 && p > 0.84) ? "auto" : "none";
    }
  );

  const emailDesignsVisibility = useTransform<number, "visible" | "hidden">(
    [scrollYProgress, startedValue],
    ([p, s]) => {
      return (s === 1 && p > 0.78) ? "visible" : "hidden";
    }
  );

  return (
    <section id="projects" className="projects-section projects-stage" ref={stageRef}>
      <div className="projects-sticky-viewport" ref={viewportRef}>
        
        {/* Intro Layer */}
        {!showcaseStarted && (
          <motion.div 
            className="projects-intro-layer"
            initial={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            animate={isInView ? {
              opacity: [1, 1, 0],
              scale: [1, 1, 0.94],
              filter: ["blur(0px)", "blur(0px)", "blur(12px)"]
            } : {}}
            transition={{
              duration: 1.3,
              times: [0, 0.615, 1], // holds for 0.8s, then fades/blurs out to 1.3s
              ease: "easeOut"
            }}
            style={{ 
              visibility: showcaseStarted ? "hidden" : "visible",
              pointerEvents: showcaseStarted ? "none" : "auto"
            }}
          >
            <div className="projects-intro-content">
              <h2 className="projects-intro-heading">PROJECTS</h2>
              <div className="projects-intro-accent" aria-hidden="true" />
            </div>
          </motion.div>
        )}

        {/* Website Showcase Layer Scroll Wrapper */}
        <motion.div
          style={{
            opacity: showcaseOpacity,
            scale: showcaseScale,
            pointerEvents: showcasePointerEvents,
            visibility: showcaseVisibility,
            width: "100%",
            height: "100%",
            position: "absolute",
            inset: 0,
            zIndex: 10
          }}
        >
          {/* Website Showcase Layer */}
          <motion.div 
            className="website-showcase-layer flex-col"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={showcaseStarted ? {
              opacity: 1,
              scale: 1
            } : {}}
            transition={{
              duration: 0.7,
              ease: "easeOut"
            }}
            style={{ 
              visibility: showcaseStarted ? "visible" : "hidden",
              pointerEvents: showcaseStarted ? "auto" : "none"
            }}
          >
            <div className="absolute top-8 md:top-12 left-1/2 -translate-x-1/2 z-[100] px-6 py-2.5 rounded-full border border-[rgba(135,175,192,0.15)] bg-[#0d1518]/90 backdrop-blur-md shadow-2xl pointer-events-none">
              <span className="text-[rgba(232,242,255,0.85)] text-xs md:text-sm tracking-[0.2em] uppercase font-semibold">Live Website Builds / Live Demos</span>
            </div>
            <WebsiteShowcase projects={showcaseProjects} />
          </motion.div>
        </motion.div>

        {/* Graphic Design Posters Layer Scroll Wrapper */}
        <motion.div
          style={{
            opacity: postersOpacity,
            scale: postersScale,
            pointerEvents: postersPointerEvents,
            visibility: postersVisibility,
            width: "100%",
            height: "100%",
            position: "absolute",
            inset: 0,
            zIndex: 10
          }}
        >
          <div className="graphic-posters-layer flex-col w-full h-full flex items-center justify-center relative">
            {/* Header Label */}
            <div
              className="absolute top-6 md:top-8 left-1/2 -translate-x-1/2 z-[100] px-6 py-2 md:py-2.5 rounded-2xl md:rounded-full border border-[rgba(135,175,192,0.15)] bg-[#0d1518]/90 backdrop-blur-md shadow-2xl pointer-events-none flex flex-col items-center gap-1 text-center whitespace-nowrap"
              style={{
                opacity: posterOpen ? 0 : 1,
                transform: posterOpen ? "translate(-50%, -8px)" : "translate(-50%, 0)",
                transition: "opacity 260ms ease, transform 260ms ease"
              }}
            >
              <span className="text-[rgba(232,242,255,0.85)] text-xs md:text-sm tracking-[0.2em] uppercase font-semibold">Graphic Design Posters</span>
              <span className="text-[rgba(135,175,192,0.7)] text-[9px] md:text-[11px] tracking-wide">
                Poster systems, brand concepts, visual experiments, and campaign-style design work.
              </span>
            </div>
            <DomeGallery grayscale={false} overlayBlurColor="#0d1518" onOpenChange={setPosterOpen} />
          </div>
        </motion.div>

        {/* SVG Animations Layer Scroll Wrapper */}
        <motion.div
          style={{
            opacity: svgAnimationsOpacity,
            scale: svgAnimationsScale,
            pointerEvents: svgAnimationsPointerEvents,
            visibility: svgAnimationsVisibility,
            width: "100%",
            height: "100%",
            position: "absolute",
            inset: 0,
            zIndex: 10
          }}
        >
          <div className="svg-animations-layer w-full h-full relative">
            <SvgAnimations />
          </div>
        </motion.div>

        {/* Email Designs Layer Scroll Wrapper */}
        <motion.div
          style={{
            opacity: emailDesignsOpacity,
            scale: emailDesignsScale,
            pointerEvents: emailDesignsPointerEvents,
            visibility: emailDesignsVisibility,
            width: "100%",
            height: "100%",
            position: "absolute",
            inset: 0,
            zIndex: 10
          }}
        >
          <div className="email-designs-layer w-full h-full relative">
            <EmailDesigns />
          </div>
        </motion.div>
        
      </div>
    </section>
  );
}

export default function App() {
  return (
    <main className="site-shell">
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <ContactMacbook />
    </main>
  );
}
