import { Linkedin, Mail, Phone, Send } from "lucide-react";
import type { MotionValue } from "framer-motion";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import Galaxy from "./Galaxy";
import "./ContactMacbook.css";

const contactActions = [
  {
    label: "Email",
    value: "lancebradford10@gmail.com",
    href: "mailto:lancebradford10@gmail.com",
    icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "Connect with Lance",
    href: "https://www.linkedin.com/in/lance-b-a4b896350/",
    icon: Linkedin,
    external: true,
  },
  {
    label: "Phone",
    value: "678-708-5550",
    href: "tel:6787085550",
    icon: Phone,
  },
];

function ContactCard({ className = "" }: { className?: string }) {
  return (
    <div className={`contact-card ${className}`.trim()}>
      <p className="contact-card__label">AVAILABLE FOR SELECT PROJECTS</p>
      <h2>Let&apos;s build the next one.</h2>
      <p className="contact-card__support">
        Websites, brand systems, email designs, automations, and digital experiences built with clarity, taste, and execution.
      </p>
      <p className="contact-card__value">
        I&apos;m constantly learning, testing, and refining how modern tools can create better systems for real businesses. Bring me into
        the room, and you get someone who will keep pushing to find the workflows, designs, and creative direction that create the most
        value for your industry.
      </p>

      <div className="contact-actions" aria-label="Contact links">
        {contactActions.map((action) => {
          const Icon = action.icon;
          return (
            <a
              className="contact-action"
              href={action.href}
              key={action.label}
              target={action.external ? "_blank" : undefined}
              rel={action.external ? "noreferrer" : undefined}
            >
              <span className="contact-action__icon" aria-hidden="true">
                <Icon size={16} strokeWidth={1.8} />
              </span>
              <span>
                <strong>{action.label}</strong>
                <small>{action.value}</small>
              </span>
            </a>
          );
        })}
      </div>

      <a className="contact-start-button" href="mailto:lancebradford10@gmail.com?subject=Portfolio%20Inquiry">
        <span>Start a Project</span>
        <Send size={16} strokeWidth={1.8} aria-hidden="true" />
      </a>
    </div>
  );
}

function ScreenWorld({ galaxyActive }: { galaxyActive: boolean }) {
  return (
    <div className="mac-screen-world">
      <div className="mac-screen-galaxy" aria-hidden="true">
        {galaxyActive && (
          <Galaxy
            density={0.78}
            glowIntensity={0.3}
            hueShift={205}
            saturation={0.32}
            starSpeed={0.36}
            speed={0.62}
            twinkleIntensity={0.2}
            rotationSpeed={0.03}
            mouseInteraction={false}
            mouseRepulsion={false}
            transparent={true}
            dpr={1.25}
          />
        )}
      </div>
      <div className="mac-screen-vignette" aria-hidden="true" />
    </div>
  );
}

function KBtn({
  children,
  className = "",
  childrenClassName = "",
  backlit = true,
}: {
  children?: ReactNode;
  className?: string;
  childrenClassName?: string;
  backlit?: boolean;
}) {
  return (
    <div className={`mac-kbtn-shell ${backlit ? "mac-kbtn-shell--backlit" : ""}`}>
      <div className={`mac-kbtn ${className}`}>
        <div className={`mac-kbtn__content ${childrenClassName}`}>{children}</div>
      </div>
    </div>
  );
}

function SplitLabel({ top, bottom }: { top: ReactNode; bottom?: ReactNode }) {
  return (
    <>
      <span>{top}</span>
      {bottom ? <span>{bottom}</span> : null}
    </>
  );
}

function OptionGlyph({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect stroke="currentColor" strokeWidth="2" x="18" y="5" width="10" height="2" />
      <polygon stroke="currentColor" strokeWidth="2" points="10.6,5 4,5 4,7 9.4,7 18.4,27 28,27 28,25 19.6,25" />
    </svg>
  );
}

function CommandGlyph({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M8 8H6.7A2.7 2.7 0 1 1 9.4 5.3V8H14.6V5.3A2.7 2.7 0 1 1 17.3 8H16V13.2H17.3A2.7 2.7 0 1 1 14.6 15.9V14.6H9.4V15.9A2.7 2.7 0 1 1 6.7 13.2H8V8ZM9.4 8V13.2H14.6V8H9.4Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FunctionGlyph({ children }: { children: ReactNode }) {
  return <span className="mac-function-glyph">{children}</span>;
}

function ArrowCluster() {
  return (
    <div className="mac-arrow-cluster" aria-hidden="true">
      <KBtn className="mac-kbtn--arrow-mini">
        <span>▲</span>
      </KBtn>
      <div className="mac-arrow-cluster__bottom">
        <KBtn className="mac-kbtn--arrow-mini">
          <span>◀</span>
        </KBtn>
        <KBtn className="mac-kbtn--arrow-mini">
          <span>▼</span>
        </KBtn>
        <KBtn className="mac-kbtn--arrow-mini">
          <span>▶</span>
        </KBtn>
      </div>
    </div>
  );
}

function Keypad() {
  return (
    <div className="mac-keypad" aria-hidden="true">
      <div className="mac-key-row">
        <KBtn className="mac-kbtn--wide mac-kbtn--align-left" childrenClassName="mac-kbtn__content--align-left">esc</KBtn>
        <KBtn><FunctionGlyph>☼</FunctionGlyph><span>F1</span></KBtn>
        <KBtn><FunctionGlyph>☀</FunctionGlyph><span>F2</span></KBtn>
        <KBtn><FunctionGlyph>▦</FunctionGlyph><span>F3</span></KBtn>
        <KBtn><FunctionGlyph>⌕</FunctionGlyph><span>F4</span></KBtn>
        <KBtn><FunctionGlyph>◉</FunctionGlyph><span>F5</span></KBtn>
        <KBtn><FunctionGlyph>☾</FunctionGlyph><span>F6</span></KBtn>
        <KBtn><FunctionGlyph>◀◀</FunctionGlyph><span>F7</span></KBtn>
        <KBtn><FunctionGlyph>▶▶</FunctionGlyph><span>F8</span></KBtn>
        <KBtn><FunctionGlyph>▶▶|</FunctionGlyph><span>F9</span></KBtn>
        <KBtn><FunctionGlyph>▾</FunctionGlyph><span>F10</span></KBtn>
        <KBtn><FunctionGlyph>▸</FunctionGlyph><span>F11</span></KBtn>
        <KBtn><FunctionGlyph>▰</FunctionGlyph><span>F12</span></KBtn>
        <KBtn>
          <span className="mac-power-key" />
        </KBtn>
      </div>

      <div className="mac-key-row">
        <KBtn><SplitLabel top="~" bottom="`" /></KBtn>
        <KBtn><SplitLabel top="!" bottom="1" /></KBtn>
        <KBtn><SplitLabel top="@" bottom="2" /></KBtn>
        <KBtn><SplitLabel top="#" bottom="3" /></KBtn>
        <KBtn><SplitLabel top="$" bottom="4" /></KBtn>
        <KBtn><SplitLabel top="%" bottom="5" /></KBtn>
        <KBtn><SplitLabel top="^" bottom="6" /></KBtn>
        <KBtn><SplitLabel top="&" bottom="7" /></KBtn>
        <KBtn><SplitLabel top="*" bottom="8" /></KBtn>
        <KBtn><SplitLabel top="(" bottom="9" /></KBtn>
        <KBtn><SplitLabel top=")" bottom="0" /></KBtn>
        <KBtn><SplitLabel top="-" bottom="_" /></KBtn>
        <KBtn><SplitLabel top="+" bottom="=" /></KBtn>
        <KBtn className="mac-kbtn--wide mac-kbtn--align-right" childrenClassName="mac-kbtn__content--align-right">delete</KBtn>
      </div>

      <div className="mac-key-row">
        <KBtn className="mac-kbtn--wide mac-kbtn--align-left" childrenClassName="mac-kbtn__content--align-left">tab</KBtn>
        {["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"].map((key) => <KBtn key={key}>{key}</KBtn>)}
        <KBtn><SplitLabel top="{" bottom="[" /></KBtn>
        <KBtn><SplitLabel top="}" bottom="]" /></KBtn>
        <KBtn><SplitLabel top="|" bottom="\\" /></KBtn>
      </div>

      <div className="mac-key-row">
        <KBtn className="mac-kbtn--caps mac-kbtn--align-left" childrenClassName="mac-kbtn__content--align-left">caps lock</KBtn>
        {["A", "S", "D", "F", "G", "H", "J", "K", "L"].map((key) => <KBtn key={key}>{key}</KBtn>)}
        <KBtn><SplitLabel top=":" bottom=";" /></KBtn>
        <KBtn><SplitLabel top={'"'} bottom="'" /></KBtn>
        <KBtn className="mac-kbtn--return mac-kbtn--align-right" childrenClassName="mac-kbtn__content--align-right">return</KBtn>
      </div>

      <div className="mac-key-row">
        <KBtn className="mac-kbtn--shift mac-kbtn--align-left" childrenClassName="mac-kbtn__content--align-left">shift</KBtn>
        {["Z", "X", "C", "V", "B", "N", "M"].map((key) => <KBtn key={key}>{key}</KBtn>)}
        <KBtn><SplitLabel top="<" bottom="," /></KBtn>
        <KBtn><SplitLabel top=">" bottom="." /></KBtn>
        <KBtn><SplitLabel top="?" bottom="/" /></KBtn>
        <KBtn className="mac-kbtn--shift mac-kbtn--align-right" childrenClassName="mac-kbtn__content--align-right">shift</KBtn>
      </div>

      <div className="mac-key-row">
        <KBtn childrenClassName="mac-kbtn__content--modifier"><span>fn</span><span>◎</span></KBtn>
        <KBtn childrenClassName="mac-kbtn__content--modifier"><span>⌃</span><span>control</span></KBtn>
        <KBtn childrenClassName="mac-kbtn__content--modifier"><OptionGlyph className="mac-key-icon" /><span>option</span></KBtn>
        <KBtn className="mac-kbtn--command" childrenClassName="mac-kbtn__content--modifier"><CommandGlyph className="mac-key-icon" /><span>command</span></KBtn>
        <KBtn className="mac-kbtn--space" />
        <KBtn className="mac-kbtn--command" childrenClassName="mac-kbtn__content--modifier"><CommandGlyph className="mac-key-icon" /><span>command</span></KBtn>
        <KBtn childrenClassName="mac-kbtn__content--modifier"><OptionGlyph className="mac-key-icon" /><span>option</span></KBtn>
        <ArrowCluster />
      </div>
    </div>
  );
}

function SpeakerGrid() {
  return <div className="mac-speaker-grid" aria-hidden="true" />;
}

function Trackpad() {
  return <div className="mac-trackpad" aria-hidden="true" />;
}

function Lid({
  galaxyActive,
  emergeScale,
  emergeY,
}: {
  galaxyActive: boolean;
  emergeScale: MotionValue<number>;
  emergeY: MotionValue<number>;
}) {
  return (
    <div className="mac-lid-scene">
      {/* The open laptop screen — the lid itself STAYS in place. The dark fill + bezel are
          the "off" screen revealed once the live surface lifts off and comes forward. */}
      <div className="mac-screen-plane">
        <div className="mac-screen-fill" aria-hidden="true" />
        <div className="mac-screen-frame" aria-hidden="true" />

        {/* The live Galaxy + card surface that lifts off and comes forward as you scroll. */}
        <motion.div className="mac-screen-emerge" style={{ scale: emergeScale, y: emergeY }}>
          <ScreenWorld galaxyActive={galaxyActive} />
        </motion.div>
      </div>
    </div>
  );
}

function MacbookScrollShell({
  galaxyActive,
  emergeScale,
  emergeY,
}: {
  galaxyActive: boolean;
  emergeScale: MotionValue<number>;
  emergeY: MotionValue<number>;
}) {
  return (
    <div className="macbook-scroll-shell">
      <Lid galaxyActive={galaxyActive} emergeScale={emergeScale} emergeY={emergeY} />

      <div className="mac-hardware">
        <div className="mac-base" aria-hidden="true">
          <div className="mac-base__topbar" />
          <div className="mac-base__deck">
            <div className="mac-base__speaker">
              <SpeakerGrid />
            </div>
            <div className="mac-base__keys">
              <Keypad />
            </div>
            <div className="mac-base__speaker">
              <SpeakerGrid />
            </div>
          </div>
          <Trackpad />
          <div className="mac-base__lip" />
        </div>
      </div>
    </div>
  );
}

function ContactPortalCard({
  cardInteractive,
  portalScale,
  portalY,
}: {
  cardInteractive: boolean;
  portalScale: MotionValue<number>;
  portalY: MotionValue<number>;
}) {
  return (
    <motion.div
      className={`contact-portal-card-layer ${cardInteractive ? "contact-portal-card-layer--interactive" : ""}`.trim()}
      style={{ scale: portalScale, y: portalY }}
      aria-hidden={!cardInteractive}
    >
      <ContactCard className="contact-card--portal" />
    </motion.div>
  );
}

export default function ContactMacbook() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [galaxyActive, setGalaxyActive] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [cardInteractive, setCardInteractive] = useState(false);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  // Mount the WebGL Galaxy only while the section is near the viewport (perf), so the
  // screen always already shows the live contact section when you reach it.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => setGalaxyActive(entry.isIntersecting),
      { rootMargin: "200px" },
    );
    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  // The laptop body stays put; only this live screen surface lifts off and comes forward,
  // scaling up to a readable size as you scroll into the section, then holding (clamped).
  // End-state keeps the panel larger and easier to read without touching the laptop or
  // previous sections. The card is scaled in CSS to stay proportionate inside the Galaxy.
  const emergeScale = useTransform(scrollYProgress, [0, 0.35], [1, isMobile ? 1.78 : 2.22]);
  // Vertical centering: at rest the panel sits in the lid; at full out it lands centered
  // in the viewport so the card is readable and the laptop is visible behind it.
  const emergeY = useTransform(scrollYProgress, [0, 0.35], [0, isMobile ? 230 : 315]);
  // The card is rendered once, outside the scaled laptop layer, so text stays clear.
  // These values visually park it inside the screen at first, then bring it forward.
  const portalScale = useTransform(scrollYProgress, [0, 0.35], [isMobile ? 0.34 : 0.44, 1]);
  const portalY = useTransform(scrollYProgress, [0, 0.35], [isMobile ? -96 : -158, 0]);

  // Buttons become clickable once the surface has substantially come forward.
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    setCardInteractive((current) => (current === progress > 0.3 ? current : progress > 0.3));
  });

  return (
    <section id="contact" className="contact-macbook-section" ref={sectionRef}>
      <div className="contact-macbook-sticky">
        <div className="macbook-scroll-stage">
          <MacbookScrollShell
            galaxyActive={galaxyActive}
            emergeScale={emergeScale}
            emergeY={emergeY}
          />
        </div>
        <ContactPortalCard cardInteractive={cardInteractive} portalScale={portalScale} portalY={portalY} />
      </div>
    </section>
  );
}
