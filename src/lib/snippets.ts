import type { Lang } from "./content";

export type SnippetId = "letters" | "orb";

/** Short versions of the real code, shown by the "how it works" buttons. */
export const snippets: Record<SnippetId, { title: Record<Lang, string>; text: Record<Lang, string>; file: string; code: string }> = {
  letters: {
    title: { en: "How the bouncy letters work", pt: "Como as letras pulam" },
    text: {
      en: "Each letter is its own animated span. They enter one after another, and on hover a spring with little damping makes the letter jump and wobble. Screen readers get the whole name from the heading's aria-label.",
      pt: "Cada letra é um span animado. Elas entram uma depois da outra e, quando o mouse passa, uma mola com pouco amortecimento faz a letra pular e balançar. O leitor de tela lê o nome inteiro pelo aria-label do título.",
    },
    file: "Hero.tsx",
    code: `{[...text].map((ch, i) => (
  <motion.span
    key={i}
    className="inline-block"
    // letters enter one after another
    initial={{ y: "35%", opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ delay: delay + i * 0.03, duration: 0.7 }}
    // low damping = springy wobble on hover
    whileHover={{
      y: -14,
      rotate: i % 2 ? 6 : -6,
      transition: { type: "spring", stiffness: 400, damping: 8 },
    }}
  >
    {ch}
  </motion.span>
))}`,
  },
  orb: {
    title: { en: "How the orb works", pt: "Como a esfera funciona" },
    text: {
      en: "The cursor position becomes a value from -1 to 1, smoothed by a spring. That single value moves the 3D tilt, the face and the shine, so everything goes together. Scrolling makes the orb rise, and circles of light open behind it until they fill the screen.",
      pt: "A posição do cursor vira um valor de -1 a 1, suavizado por uma mola. Esse único valor move a inclinação 3D, o rosto e o brilho, então tudo anda junto. Ao rolar a página, a esfera sobe e círculos de luz se abrem atrás dela até encher a tela.",
    },
    file: "Orb.tsx, Light.tsx",
    code: `// 1. cursor: a value between -1 and 1, smoothed by a spring
const x = useTransform(pointer.x, (v) =>
  clamp((v - center.x) / (innerWidth * 0.4))
);
const nx = useSpring(x, { stiffness: 110, damping: 16 });

// 2. the same value drives tilt, face and shine
const rotateY = useTransform(nx, (v) => v * 20);
const faceX = useTransform(nx, (v) => v * 15);
const shineX = useTransform(nx, (v) => \`\${32 - v * 14}%\`);

// 3. blinks at random intervals
setTimeout(blink, 2400 + Math.random() * 3200);

// 4. scroll: the orb rises and circles of light open behind it.
//    All start at the same size, and the bigger ones travel farther
const orbY = useTransform(progress, [0, 0.5], ["0svh", "-14svh"]);
const scale = useTransform(progress, [0.06, 0.62], [0.5 / size, 1]);`,
  },
};
