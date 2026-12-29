import Image from "next/image";

const logos = [
  { name: "Nykaa", src: "/assets/nykaa.png" },
  { name: "Coca-Cola", src: "/assets/cocacola.png" },
  { name: "SlashLLM", src: "/assets/slashllm.png" },
  { name: "Navaro", src: "/assets/navaro.png" },
  { name: "CSG Advisory", src: "/assets/csg.png" },
  { name: "AI Launchpad", src: "/assets/ailaunchpad.png" },
  { name: "SUGAR Cosmetics", src: "/assets/sugar-cosmetics.png" },
  { name: "Veet", src: "/assets/veet.png" },
  { name: "Fast&Up", src: "/assets/fastandup.png" },
  { name: "Tencha", src: "/assets/tencha.png" },
  { name: "Charminar Biryani", src: "/assets/charminar-biryani.png" },
  { name: "FundsMama", src: "/assets/fundsmama.png" },
  { name: "Belbird Technologies", src: "/assets/belbird-technologies.png" },
  { name: "The Neo Studio", src: "/assets/the-neo-studio.png" },
  { name: "propVIVO", src: "/assets/propvivo.svg" },
  { name: "RKeon Life Sciences", src: "/assets/rkeon.png" },
  { name: "Eyecojic", src: "/assets/eyecojic.png" },
  { name: "Nuroen", src: "/assets/nuroen.svg" },
];

function LogoRow({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul aria-hidden={duplicate || undefined}>
      {logos.map((logo) => (
        <li key={logo.src}>
          <Image
            src={logo.src}
            alt={duplicate ? "" : `${logo.name} logo`}
            width={140}
            height={44}
            className="logo-marquee-img"
            style={{ objectFit: "contain" }}
          />
        </li>
      ))}
    </ul>
  );
}

export default function LogoMarquee() {
  return (
    <section className="logo-marquee-band" aria-label="Brands that have worked with Flare">
      <p className="logo-marquee-label">Brands that have worked with Flare</p>
      <div className="logo-marquee">
        <LogoRow />
        <LogoRow duplicate />
      </div>
    </section>
  );
}
