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
  { name: "TronWeb Rentals", src: "/assets/tronweb-rentals.png" },
  { name: "GrowFX Pro", src: "/assets/growfx-pro.png" },
  { name: "Mox Mind Interactive", src: "/assets/mox-mind-interactive.webp" },
  { name: "Hungry Owl", src: "/assets/hungry-owl.png" },
  { name: "Aishu's Kitchen", src: "/assets/aishus-kitchen.png" },
  { name: "Behind the Curtain", src: "/assets/behind-the-curtain.png" },
  { name: "Growthmind Realty", src: "/assets/growthmind-realty.png" },
  { name: "Construction Managers", src: "/assets/construction-managers.png" },
  { name: "Interior Managers", src: "/assets/interior-managers.png" },
  { name: "Ifitmash", src: "/assets/ifitmash.jpg" },
  { name: "Architect 4 You", src: "/assets/architect-4-you.svg" },
  { name: "CyberPower", src: "/assets/cyberpower.png" },
  { name: "Palmo", src: "/assets/palmo.svg" },
  { name: "Classmate AI", src: "/assets/classmate-ai.png" },
];

function LogoRow({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul aria-hidden={duplicate || undefined}>
      {logos.map((logo) => (
        <li key={logo.src} className={["SUGAR Cosmetics", "Charminar Biryani", "Fast&Up"].includes(logo.name) ? "logo-chip-dark" : undefined}>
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
  
