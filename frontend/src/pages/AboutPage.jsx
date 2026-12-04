
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

import cafeInterior from "../assets/about/cafe-interior.jpg";
import coffeeBar from "../assets/about/coffee-bar.jpg";
import cafeTable from "../assets/about/cafe-table.jpg";
import cafeLogo from "../assets/cafeLeyla-logo.png";

import { cafeInfo } from "../data/cafeInfo.js";
import "../components/hero.css";

const mapsUrl = cafeInfo.mapsUrl;

const values = [
    {
        number: "01",
        icon: "coffee",
        title: "Özenle Hazırlanır.",
        text: "Her fincanda özen, her tabakta taze lezzetler.",
    },
    {
        number: "02",
        icon: "heart",
        title: "İçten Bir Karşılama.",
        text: "Kendinizi evinizde hissedeceğiniz samimi bir atmosfer.",
    },
    {
        number: "03",
        icon: "sparkles",
        title: "Güzel Anılar.",
        text: "Günlük hayatın en güzel molalarına eşlik ediyoruz.",
    },
];

function Icon({ name, className = "h-5 w-5" }) {
    return (
        <svg
            className={className}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {name === "arrow" && (
                <path d="M7 17 17 7M7 7h10v10" />
            )}

            {name === "location" && (
                <>
                    <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
                    <circle cx="12" cy="10" r="2.5" />
                </>
            )}

            {name === "coffee" && (
                <>
                    <path d="M3 9h14v5a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6Z" />
                    <path d="M17 10h2a3 3 0 0 1 0 6h-2" />
                    <path d="M6 3v3M10 3v3M14 3v3" />
                </>
            )}

            {name === "heart" && (
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.9-8.6a5.5 5.5 0 0 0-.1-7.8Z" />
            )}

            {name === "sparkles" && (
                <>
                    <path d="m12 3 2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4L12 3Z" />
                    <path d="M5 2v4M3 4h4M20 18v4M18 20h4" />
                </>
            )}
        </svg>
    );
}

function Reveal({
    children,
    className = "",
    delay = 0,
    direction = "up",
}) {
    const ref = useRef(null);

    useEffect(() => {
        const element = ref.current;

        if (!element) return;

        if (!("IntersectionObserver" in window)) {
            element.classList.add("is-visible");
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    element.classList.add("is-visible");
                    observer.unobserve(element);
                }
            },
            {
                threshold: 0.1,
            }
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            data-direction={direction}
            style={{ "--reveal-delay": `${delay}ms` }}
            className={`about-reveal ${className}`}
        >
            {children}
        </div>
    );
}

function SectionLabel({ children }) {
    return (
        <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-7 bg-[#a88b65]" />

            <span className="text-[10px] font-semibold tracking-[0.24em] text-[#987b57]">
                {children}
            </span>
        </div>
    );
}

function ActionLink({
    children,
    to,
    href,
    light = false,
}) {
    const className = `
    about-action group inline-flex w-fit
    items-center gap-5 border-b pb-3
    text-xs font-semibold tracking-wide
    transition-colors duration-300
    ${light
            ? "border-white/30 text-[#fff8ed]"
            : "border-[#b8a58b] text-[#233d32]"
        }
  `;

    const content = (
        <>
            <span>{children}</span>

            <span
                className={`
          flex h-9 w-9 items-center justify-center
          rounded-full border
          transition-all duration-500
          ${light
                        ? "border-white/30 group-hover:bg-white group-hover:text-[#233d32]"
                        : "border-[#d8cebc] group-hover:border-[#233d32] group-hover:bg-[#233d32] group-hover:text-white"
                    }
        `}
            >
                <Icon name="arrow" className="h-4 w-4" />
            </span>
        </>
    );

    if (href) {
        return (
            <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
            >
                {content}
            </a>
        );
    }

    return (
        <Link to={to} className={className}>
            {content}
        </Link>
    );
}

function AboutPage() {
    return (
        <div className="about-page bg-[#f7f5ef] text-[#233d32]">

            {/* =========================
          LOCATION SECTION
      ========================== */}

            <section className="relative px-5 py-10 md:px-10 md:py-16">

                <div className="mx-auto grid max-w-[1240px] items-center gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">

                    {/* Location information */}

                    <div className="py-4 lg:py-8">

                        <div className="about-opening">
                            <SectionLabel>BİZE ULAŞIN</SectionLabel>
                        </div>

                        <h1 className="about-serif about-opening about-delay-1 text-[48px] font-normal leading-[1.02] tracking-[-0.04em] sm:text-[60px] lg:text-[76px]">
                            Bilecik&apos;te
                            <span className="block italic text-[#a88b65]">
                                güzel bir mola.
                            </span>
                        </h1>

                        <p className="about-opening about-delay-2 mt-6 max-w-[370px] text-sm leading-7 text-[#77776d] md:text-base">
                            Şehrin içinde, günlük hayatın telaşından
                            uzaklaşabileceğiniz sıcacık bir köşe.
                            Kahveniz ve güzel anlarınız sizi bekliyor.
                        </p>

                        <div className="about-opening about-delay-3 mt-8 flex items-center gap-4 border-y border-[#dfdbd0] py-5">

                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#e9e8dc]">
                                <Icon
                                    name="location"
                                    className="h-5 w-5 text-[#45604e]"
                                />
                            </div>

                            <div>
                                <p className="text-sm font-semibold">
                                    Café Leyla
                                </p>

                                <p className="mt-1 text-xs text-[#858377]">
                                    Bilecik / Merkez
                                </p>
                            </div>

                        </div>

                        <div className="about-opening about-delay-4 mt-7">
                            <ActionLink href={mapsUrl}>
                                Yol Tarifi Al
                            </ActionLink>
                        </div>

                    </div>

                    {/* Compact map */}

                    <div className="about-map-opening relative">

                        <div className="absolute -right-2 -top-2 hidden h-24 w-24 border-r border-t border-[#b9aa90] sm:block md:-right-3 md:-top-3" />

                        <div className="relative h-[280px] overflow-hidden rounded-[4px] sm:h-[330px] border border-[#ded9ce] bg-[#e8e5dc] md:h-[420px]">

                            <iframe
                                title="Café Leyla Google Maps konumu"
                                src={cafeInfo.mapsEmbed}
                                className="h-full w-full border-0"
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                allowFullScreen
                            />

                            <a
                                href={mapsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group absolute bottom-4 left-4 right-4 flex items-center gap-3 border border-white/60 bg-[#fffdf7]/95 p-3 shadow-lg backdrop-blur-md sm:right-auto sm:min-w-[260px]"
                            >

                                <img
                                    src={cafeLogo}
                                    alt="Café Leyla"
                                    className="h-12 w-12 rounded-full bg-white object-contain p-1"
                                />

                                <div className="flex-1">
                                    <p className="about-serif text-xl font-semibold">
                                        Café Leyla
                                    </p>

                                    <p className="text-[11px] text-[#858377]">
                                        Google Maps&apos;te görüntüle
                                    </p>
                                </div>

                                <Icon
                                    name="arrow"
                                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                                />

                            </a>

                        </div>

                    </div>

                </div>
            </section>

            {/* =========================
          DECORATIVE SEPARATOR
      ========================== */}

            <div className="mx-auto flex max-w-[1240px] items-center gap-5 px-5 md:px-10">

                <span className="h-px flex-1 bg-[#ded9cd]" />

                <span className="about-serif text-sm italic text-[#a88b65]">
                    Bir fincandan daha fazlası.
                </span>

                <span className="h-px flex-1 bg-[#ded9cd]" />

            </div>

            {/* =========================
          OUR STORY
      ========================== */}

            <section className="px-5 py-16 md:px-10 md:py-24">

                <div className="mx-auto grid max-w-[1160px] items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">

                    {/* Asymmetric image composition */}

                    <Reveal direction="left">

                        <div className="relative pb-12 pr-8 md:pb-16 md:pr-16">

                            <div className="about-image group aspect-[4/4.3] overflow-hidden bg-[#e4dfd3]">

                                <img
                                    src={cafeInterior}
                                    alt="Café Leyla iç mekan atmosferi"
                                    loading="lazy"
                                    className="h-full w-full object-cover"
                                />

                            </div>

                            <div className="absolute -bottom-1 right-0 w-[43%] border-[5px] border-[#f7f5ef] bg-[#f7f5ef] md:border-[8px]">

                                <div className="about-image aspect-[4/5] overflow-hidden">
                                    <img
                                        src={cafeTable}
                                        alt="Café Leyla kahve ve masa sunumu"
                                        loading="lazy"
                                        className="h-full w-full object-cover"
                                    />
                                </div>

                            </div>

                            <div className="absolute bottom-1 left-0 flex items-center gap-3">

                                <span className="h-px w-8 bg-[#b8a58b]" />

                                <span className="text-[9px] tracking-[0.2em] text-[#a88b65]">
                                    THE LEYLA EXPERIENCE
                                </span>

                            </div>

                        </div>

                    </Reveal>

                    {/* Story content */}

                    <Reveal direction="right" delay={150}>

                        <SectionLabel>HİKAYEMİZ</SectionLabel>

                        <h2 className="about-serif text-[44px] leading-[1.05] tracking-[-0.035em] md:text-[60px]">
                            Küçük molalar.
                            <span className="block italic text-[#a88b65]">
                                Büyük mutluluklar.
                            </span>
                        </h2>

                        <p className="mt-6 text-sm leading-8 text-[#77776d] md:text-base">
                            Café Leyla, güzel kahvelerin, sıcacık
                            lezzetlerin ve samimi sohbetlerin
                            buluştuğu bir yer.
                        </p>

                        <p className="mt-4 text-sm leading-8 text-[#77776d] md:text-base">
                            Özenle hazırlanan her fincanın ve
                            paylaşılan her sofranın kendine ait
                            bir hikayesi olduğuna inanıyoruz.
                            Burada önemli olan yalnızca lezzet
                            değil, birlikte geçirilen güzel zaman.
                        </p>

                        <div className="mt-8">
                            <ActionLink to="/#menu">
                                Menümüzü Keşfedin
                            </ActionLink>
                        </div>

                    </Reveal>

                </div>
            </section>

            {/* =========================
          VALUES SECTION
      ========================== */}

            <section className="border-y border-[#e2ded2] bg-[#eeeee5] px-5 py-14 md:px-10 md:py-20">

                <div className="mx-auto max-w-[1160px]">

                    <Reveal className="mb-10 text-center">

                        <span className="text-[10px] font-semibold tracking-[0.25em] text-[#987b57]">
                            LEYLA RUHU
                        </span>

                        <h2 className="about-serif mt-4 text-[38px] leading-tight md:text-[52px]">
                            Farkımız, küçük detaylarda.
                        </h2>

                    </Reveal>

                    <div className="grid gap-5 md:grid-cols-3">

                        {values.map((value, index) => (
                            <Reveal
                                key={value.number}
                                delay={index * 130}
                                className="h-full"
                            >

                                <article className="about-value-card group relative h-full overflow-hidden border border-[#dadbce] bg-[#f7f5ef] p-7 md:p-8">

                                    <span className="absolute right-5 top-3 select-none font-serif text-[76px] italic leading-none text-[#233d32]/[0.045]">
                                        {value.number}
                                    </span>

                                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d7d9cc] bg-[#eeeee5] text-[#45604e] transition-all duration-500 group-hover:border-[#233d32] group-hover:bg-[#233d32] group-hover:text-white">

                                        <Icon
                                            name={value.icon}
                                            className="h-5 w-5"
                                        />

                                    </div>

                                    <h3 className="about-serif mt-7 text-[29px] font-medium leading-tight">
                                        {value.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-[#77776d]">
                                        {value.text}
                                    </p>

                                    <div className="mt-7 h-px w-8 bg-[#b8a58b] transition-all duration-500 group-hover:w-16" />

                                </article>

                            </Reveal>
                        ))}

                    </div>

                </div>
            </section>

            {/* =========================
          RESERVATION SECTION
      ========================== */}

            <section className="px-5 py-12 md:px-10 md:py-20">

                <Reveal className="mx-auto max-w-[1160px]">

                    <div className="group grid overflow-hidden bg-[#233d32] md:grid-cols-2">

                        {/* Image */}

                        <div className="about-image relative min-h-[260px] overflow-hidden md:min-h-[390px]">

                            <img
                                src={coffeeBar}
                                alt="Café Leyla kahve hazırlama alanı"
                                loading="lazy"
                                className="absolute inset-0 h-full w-full object-cover"
                            />

                            <div className="absolute inset-0 bg-[#233d32]/10" />

                        </div>

                        {/* Reservation content */}

                        <div className="relative flex flex-col justify-center overflow-hidden px-6 py-10 text-[#f7f5ef] sm:px-8 sm:py-12 md:px-12 lg:px-16">

                            <span
                                aria-hidden="true"
                                className="pointer-events-none absolute -bottom-28 -right-10 select-none font-serif text-[300px] italic leading-none text-white/[0.035]"
                            >
                                L
                            </span>

                            <span className="relative text-[10px] tracking-[0.3em] text-[#ccb28e]">
                                SİZİ BEKLİYORUZ
                            </span>

                            <h2 className="about-serif relative mt-5 text-[43px] leading-[1.05] md:text-[56px]">
                                Güzel bir an
                                <span className="block italic text-[#ccb28e]">
                                    sizi bekliyor.
                                </span>
                            </h2>

                            <p className="relative mt-5 max-w-[350px] text-sm leading-7 text-[#d0d8ce]">
                                Sevdiklerinizle paylaşacağınız keyifli
                                bir mola için yerinizi ayırtın.
                            </p>

                            <div className="relative mt-8">

                                <ActionLink
                                    to="/rezervasyon"
                                    light
                                >
                                    Masanızı Ayırtın
                                </ActionLink>

                            </div>

                        </div>

                    </div>

                </Reveal>
            </section>

        </div>
    );
}

export default AboutPage;
