import Image from "next/image";

const DIR = "/seasonal/christmas/gate";
const DUST = [
  { l: "12%", t: "46%", s: 5, d: 0 }, { l: "26%", t: "70%", s: 4, d: 1.2 }, { l: "41%", t: "34%", s: 3, d: 2.1 },
  { l: "58%", t: "78%", s: 5, d: 0.6 }, { l: "74%", t: "40%", s: 4, d: 1.8 }, { l: "88%", t: "64%", s: 5, d: 2.6 },
];

/** Cenário natalino da tela de entrada: pinheiro e ornamentos, presentes e poeira dourada. */
export function GateDecor() {
  return (
    <div aria-hidden="true" className="xmas-gate-decor pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <Image
        src={`${DIR}/left-decor.svg`}
        alt=""
        width={640}
        height={600}
        unoptimized
        priority
        className="xmas-gate-pine absolute -left-[6vw] -top-[4vw] h-auto w-[56vw] max-w-[660px] opacity-45 sm:left-0 sm:top-0 sm:w-[40vw] sm:opacity-100 lg:w-[34vw]"
      />
      <Image
        src={`${DIR}/gift-right.svg`}
        alt=""
        width={400}
        height={380}
        unoptimized
        className="absolute -right-[4vw] -top-[3vw] hidden h-auto w-[26vw] max-w-[420px] rotate-[6deg] md:block"
      />
      <Image
        src={`${DIR}/gift-left.svg`}
        alt=""
        width={400}
        height={380}
        unoptimized
        className="absolute -bottom-[4vw] -left-[3vw] hidden h-auto w-[17vw] max-w-[280px] md:block"
      />
      {DUST.map((p, i) => (
        <span
          key={i}
          className="xmas-gate-dust absolute rounded-full bg-[#ffcf7a]"
          style={{ left: p.l, top: p.t, width: p.s, height: p.s, animationDelay: `${p.d}s` }}
        />
      ))}
    </div>
  );
}

/** Gorro sobre o selo da campanha. */
export function SealHat() {
  return (
    <Image src={`${DIR}/hat.svg`} alt="" width={260} height={190} unoptimized className="eg-seal-hat h-auto" />
  );
}

/** Gorro sobre o balão de conversa 3D. */
export function BubbleHat() {
  return (
    <Image src={`${DIR}/hat.svg`} alt="" width={260} height={190} unoptimized className="eg-chat-hat h-auto" />
  );
}
