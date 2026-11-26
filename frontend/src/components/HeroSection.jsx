
import { useState } from "react";
import HeroPanel from "./HeroPanel.jsx";
import cafeLeylaLogo from "../assets/cafeLeyla-logo.png";
import burgerWallpaperImage from "../assets/burger.avif";
import "./hero.css";

const panels = [
    {
        id: "menu",
        number: "01",
        subtitle: "LEZZETİ KEŞFET",
        title: "Menümüz",
        description: "Her fincanda ayrı bir hikaye, her tabakta yeni bir lezzet.",
        buttonText: "Menüyü Keşfet",
        image: burgerWallpaperImage,
        hoverImage: burgerWallpaperImage,
        path: "/#menu",
    },
    {
        id: "reservation",
        number: "02",
        subtitle: "ANI YAŞA",
        title: "Rezervasyon",
        description: "Sevdiklerinizle paylaşacağınız güzel anlar için yeriniz hazır.",
        buttonText: "Masanızı Ayırtın",
        image: null,
        hoverImage: null,
        path: "/rezervasyon",
    },
];

function HeroSection() {
    const [activePanel, setActivePanel] = useState(null);

    return (
        <section
            className="
        cafe-hero relative isolate flex w-full
        flex-col overflow-hidden bg-[#35241c]
        md:flex-row
      "
            onMouseLeave={() => setActivePanel(null)}
        >
            {panels.map((panel, index) => (
                <HeroPanel
                    key={panel.id}
                    {...panel}
                    index={index}
                    isActive={activePanel === panel.id}
                    isInactive={
                        activePanel !== null &&
                        activePanel !== panel.id
                    }
                    onHover={() => setActivePanel(panel.id)}
                    onLeave={() => setActivePanel(null)}
                />
            ))}

            {/* Center brand mark */}
            <div
                aria-hidden="true"
                className="
          hero-center pointer-events-none absolute
          left-1/2 top-1/2 z-30 hidden
          -translate-x-1/2 -translate-y-1/2
          items-center justify-center md:flex
        "
                style={{
                    opacity: activePanel ? 0 : 1,
                }}
            >
                <div
                    className="
            flex h-[112px] w-[112px] items-center
            justify-center overflow-hidden rounded-full border
            border-white/50 bg-[#fffaf3]
            p-2 shadow-[0_12px_40px_rgba(20,12,8,0.28)]
          "
                >
                    <img
                        src={cafeLeylaLogo}
                        alt="Café Leyla"
                        draggable="false"
                        className="h-full w-full object-contain"
                    />
                </div>
            </div>

            {/* Bottom scroll indicator */}
            <div
                aria-hidden="true"
                className="
          hero-scroll pointer-events-none absolute
          bottom-5 left-1/2 z-30 hidden
          -translate-x-1/2 flex-col items-center
          gap-3 text-white/70 md:flex
        "
            >
                <span className="text-[9px] tracking-[0.3em]">
                    KEŞFET
                </span>
                <span className="hero-scroll-line h-9 w-px bg-white/30" />
            </div>
        </section>
    );
}

export default HeroSection;
