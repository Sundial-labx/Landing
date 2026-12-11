"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "framer-motion";

type Member = {
  id: string;
  name: string;
  role: string;
  company: string;
  city: string;
  sector: string;
  years: number;
  quote: string;
  focus: string[];
  /** Drop a file in /public/images/team/ and it will be used automatically. */
  photo: string;
  /** Per-card physics so the cards never swing in unison. */
  sway: { angle: number; duration: number; delay: number };
};

const MEMBERS: Member[] = [
  {
   id: "Faith",
    name: "Faith Emitse",
    role: "Product Manager",
    company: "Sundial Labs",
    city: "Lagos",
    sector: "Product Design And Team Management",
    years: 3,
    quote:
      "Shaping product visions into impactful digital experiences, building scalable solutions that redefine industries and empower businesses to compete, innovate, and grow.",
    focus: ["Product Strategy", "Digital Innovation", "Business Transformation"],
    photo: "/images/team/faith.png",
    sway: { angle: 1.4, duration: 5.2, delay: 0 },
  },
  {
    id: "Gaius",
    name: "Gaius Shugaba Gana",
    role: "UI/UX Design",
    company: "Sundial Labs",
    city: "Osun",
    sector: "Frontend, Ui/UX",
    years: 5,
    quote:
      "Designing intuitive digital experiences that bridge creativity and technology, transforming complex ideas into elegant, accessible, and user-centred products that make technology more meaningful.",
    focus: ["User Experience Design", "Interface Design", "Design Innovation"],
    photo: "/images/team/gaius.jpeg",
    sway: { angle: 1.8, duration: 4.4, delay: 0.6 },
  },
  {
    id: "Davies",
    name: "Victor Davies Ibiamu",
    role: "Team Leader",
    company: "Sundial Labs",
    city: "Abuja",
    sector: "Full Stack Developer",
    years: 7,
    quote:
      "Spearheaded the development of an integrated logistics infrastructure ecosystem designed to challenge platforms like Odoo and Zoho while giving small businesses a competitive advantage.",
    focus: ["Advance infrastructure", "Military Technology", "Governance"],
    photo: "/images/team/davies.png",
    sway: { angle: 1.4, duration: 5.2, delay: 0 },
  },
  {
    id: "Maimuna",
    name: "Maimuna Muhammad Garkuwa",
    role: "Product Design",
    company: "Sundial Labs",
    city: "Abuja",
    sector: "Design Specialist",
    years: 3,
    quote:
      "Designing intuitive digital products while bridging frontend experiences and backend engineering to deliver seamless, scalable, and user-centred solutions.",
    focus: ["Product Design", "Backend Engineering", "User Experience"],
    photo: "/images/team/kwame.jpg",
    sway: { angle: 1.6, duration: 4.8, delay: 0.3 },
  },
  {
    id: "Abdulah",
    name: "Abdulah Mas'ud",
    role: "Specialist",
    company: "Sundial Labs",
    city: "Niger",
    sector: "Agriculture",
    years: 7,
    quote:
      "Advancing sustainable agricultural practices through innovation, modern farming techniques, and technology-driven solutions that improve productivity and strengthen food systems.",
    focus: ["Agricultural Innovation", "Sustainable Farming", "Food Production"],
    photo: "/images/team/abdulah.png",
    sway: { angle: 1.3, duration: 5.4, delay: 0.9 },
  },
];

const MAX_EXPERIENCE = 20;

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
}

function Portrait({ member }: { member: Member }) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // The image can fail before React hydrates, so onError never fires.
  // Check the element's state once on mount to catch that case.
  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed) {
    return (
      <div className="team-portrait team-portrait--fallback" aria-hidden="true">
        <span>{initials(member.name)}</span>
      </div>
    );
  }

  return (
    <div className="team-portrait">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={member.photo}
        alt={`Portrait of ${member.name}`}
        loading="lazy"
        draggable={false}
        onError={() => setFailed(true)}
      />
    </div>
  );
}

type CardProps = {
  member: Member;
  index: number;
  /** True when this card has been pinned open (via "+" or a click). */
  pinned: boolean;
  /** Pin this card open (id) or release it (null). */
  onSelect: (id: string | null) => void;
  swing: MotionValue<number>;
  reduceMotion: boolean;
};

function TeamCard({
  member,
  index,
  pinned,
  onSelect,
  swing,
  reduceMotion,
}: CardProps) {
  const kick = useMotionValue(0);

  // Hover turns the card over temporarily. Pinning (via "+") keeps it open
  // until the "x" is pressed, regardless of the pointer.
  const [hovered, setHovered] = useState(false);
  // After pressing "x" while the pointer is still on the card, ignore hover
  // until the pointer leaves, otherwise the card would flip straight back.
  const [hoverSuppressed, setHoverSuppressed] = useState(false);
  const flipped = pinned || (hovered && !hoverSuppressed);
  const firstRender = useRef(true);

  // Scroll velocity + manual "kicks" feed a spring, which gives the
  // overshoot-and-settle motion of something hanging on a wire.
  const target = useTransform([swing, kick], (latest: number[]) => {
    const [scrollSwing, manualKick] = latest;
    return scrollSwing * (0.7 + index * 0.12) + manualKick;
  });
  const rotate = useSpring(target, {
    stiffness: 55 + index * 6,
    damping: 5 + index,
    mass: 1,
  });

  // Nudge the card whenever it flips.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (reduceMotion) return;
    kick.set(index % 2 === 0 ? 7 : -7);
    const id = window.setTimeout(() => kick.set(0), 90);
    return () => window.clearTimeout(id);
  }, [flipped, index, kick, reduceMotion]);

  const progress = Math.min(member.years / MAX_EXPERIENCE, 1) * 100;
  const panelId = `team-card-${member.id}`;

  return (
    <li className="team-col" style={{ zIndex: flipped ? 5 : 1 }}>
      <motion.span
        className="team-wire"
        aria-hidden="true"
        initial={reduceMotion ? false : { scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      />

      <motion.div
        className="team-hanger"
        onPointerEnter={(event) => {
          // Mouse and pen only; touch devices keep using the "+" button.
          if (event.pointerType === "touch") return;
          setHovered(true);
        }}
        onPointerLeave={() => {
          setHovered(false);
          setHoverSuppressed(false);
        }}
        initial={reduceMotion ? false : { opacity: 0, y: -80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          type: "spring",
          stiffness: 70,
          damping: 12,
          delay: 0.25 + index * 0.12,
        }}
      >
        <motion.div
          className="team-swing"
          style={{ rotate: reduceMotion ? 0 : rotate }}
        >
          <motion.div
            className="team-idle"
            animate={
              reduceMotion
                ? undefined
                : {
                    rotate: [
                      -member.sway.angle,
                      member.sway.angle,
                      -member.sway.angle,
                    ],
                  }
            }
            transition={{
              duration: member.sway.duration,
              delay: member.sway.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <span className="team-clip" aria-hidden="true" />

            <motion.article
              id={panelId}
              className="team-card"
              data-flipped={flipped}
              style={{ transformPerspective: 1400 }}
              animate={{ rotateY: flipped ? 180 : 0, scale: flipped ? 1.03 : 1 }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: 0.8, ease: [0.65, 0, 0.35, 1] }
              }
            >
              {/* FRONT */}
              <div className="team-face team-face--front" aria-hidden={flipped}>
                <div className="team-meta-row">
                  <span>{member.city}</span>
                  <span>✓ Verified</span>
                </div>

                <div className="team-photo-wrap">
                  <Portrait member={member} />
                  <button
                    type="button"
                    className="team-toggle"
                    aria-label={`Show more about ${member.name}`}
                    aria-expanded={flipped}
                    aria-controls={panelId}
                    tabIndex={flipped ? -1 : 0}
                    onClick={() => onSelect(member.id)}
                  >
                    <span aria-hidden="true">+</span>
                  </button>
                </div>

                <div className="team-identity">
                  <h3>{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                  <p className="team-company">{member.company}</p>
                </div>

                <div className="team-footer">
                  <div className="team-footer-row">
                    <span>{member.sector}</span>
                    <span>{member.years} yrs</span>
                  </div>
                  <div className="team-ticks" aria-hidden="true">
                    <motion.i
                      style={{ width: `${progress}%`, transformOrigin: "left center" }}
                      initial={reduceMotion ? false : { scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: 0.5 + index * 0.1, ease: "easeOut" }}
                    />
                  </div>
                </div>
              </div>

              {/* BACK */}
              <div
                className="team-face team-face--back"
                aria-hidden={!flipped}
                // A click on a hover-opened card pins it, so mouse users can
                // keep it open without having to find the "+" first.
                onClick={() => {
                  if (!pinned) onSelect(member.id);
                }}
              >
                <div className="team-meta-row">
                  <span>{member.city}</span>
                  <span>✓ Verified</span>
                </div>

                <div className="team-back-identity">
                  <h3>{member.name}</h3>
                  <p>{member.role}</p>
                  <p>{member.company}</p>
                </div>

                <blockquote className="team-quote">{member.quote}</blockquote>

                <div className="team-focus">
                  <span className="team-focus-label">Focus</span>
                  <ul>
                    {member.focus.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  className="team-toggle team-toggle--close"
                  aria-label={`Close details for ${member.name}`}
                  tabIndex={flipped ? 0 : -1}
                  onClick={(event) => {
                    event.stopPropagation();
                    setHoverSuppressed(true);
                    onSelect(null);
                  }}
                >
                  <span aria-hidden="true">×</span>
                </button>
              </div>
            </motion.article>
          </motion.div>
        </motion.div>
      </motion.div>
    </li>
  );
}

export default function TeamSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion() ?? false;
  const [activeId, setActiveId] = useState<string | null>(null);

  // Headline: slides in left -> right, driven by scroll position.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    // Finishes when the section top reaches 65% of the viewport, so the
    // headline is fully in place well before the end of the page.
    offset: ["start end", "start 0.65"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    mass: 0.4,
  });
  const line1X = useTransform(progress, [0, 1], ["-34vw", "0vw"]);
  const line2X = useTransform(progress, [0, 1], ["-60vw", "0vw"]);
  const lineOpacity = useTransform(progress, [0, 0.55], [0, 1]);
  const noteOpacity = useTransform(progress, [0.5, 1], [0, 1]);

  // Page scroll velocity -> a gentle swing for every hanging card.
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(velocity, { stiffness: 300, damping: 50 });
  const swing = useTransform(smoothVelocity, [-3000, 0, 3000], [7, 0, -7], {
    clamp: true,
  });

  // Escape closes any open card.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);


  return (
    <section
      ref={sectionRef}
      className="team-section"
      id="team"
      aria-labelledby="team-heading"
    >
      <div className="team-stage">
        <span className="team-rail" aria-hidden="true" />

        <div className="team-heading-block">
          <h2 id="team-heading" className="team-heading">
            <span className="team-heading-mask">
              <motion.span
                className="team-heading-line"
                style={reduceMotion ? undefined : { x: line1X, opacity: lineOpacity }}
              >
                Meet the people
              </motion.span>
            </span>
            <span className="team-heading-mask team-heading-mask--second">
              <motion.span
                className="team-heading-line team-heading-line--muted"
                style={reduceMotion ? undefined : { x: line2X, opacity: lineOpacity }}
              >
                behind the work.
              </motion.span>
            </span>
          </h2>

          <motion.p
            className="team-note"
            style={reduceMotion ? undefined : { opacity: noteOpacity }}
          >
            Different minds, shared standards. A curated network of people who
            have built, financed and run the work themselves.
          </motion.p>
        </div>

        <ul className="team-grid">
          {MEMBERS.map((member, index) => (
            <TeamCard
              key={member.id}
              member={member}
              index={index}
              pinned={activeId === member.id}
              onSelect={setActiveId}
              swing={swing}
              reduceMotion={reduceMotion}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}