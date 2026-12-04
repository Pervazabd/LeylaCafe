import { Link } from "react-router-dom";
import { cafeInfo, whatsappLink } from "../data/cafeInfo.js";
import "../components/hero.css";

function Icon({ name, className = "h-5 w-5" }) {
    return (
        <svg
            className={className}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {name === "phone" && (
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3.1 5.2 2 2 0 0 1 5.1 3h3a2 2 0 0 1 2 1.7l.7 3a2 2 0 0 1-.6 2l-1.3 1.3a16 16 0 0 0 4.9 4.9l1.3-1.3a2 2 0 0 1 2-.6l3 .7a2 2 0 0 1 1.9 2.2Z" />
            )}
            {name === "whatsapp" && (
                <>
                    <path d="M20.5 11.7a8.5 8.5 0 0 1-12.7 7.5L3 20.5l1.3-4.7A8.5 8.5 0 1 1 20.5 11.7Z" />
                    <path d="M9 8c-1 0-1.5 1-1 2.5 1 2.5 3 4.5 5.5 5.5 1.5.5 2.5 0 2.5-1l-2.5-1.5-1 1c-1.5-.7-2.3-1.5-3-3l1-1Z" />
                </>
            )}
            {name === "instagram" && (
                <>
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <path d="M17.5 6.5h.01" />
                </>
            )}
            {name === "location" && (
                <>
                    <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
                    <circle cx="12" cy="10" r="2.5" />
                </>
            )}
            {name === "clock" && (
                <>
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                </>
            )}
            {name === "calendar" && (
                <>
                    <rect x="3" y="5" width="18" height="16" rx="2" />
                    <path d="M16 3v4M8 3v4M3 10h18" />
                </>
            )}
            {name === "arrow" && <path d="M7 17 17 7M7 7h10v10" />}
        </svg>
    );
}

const channels = [
    {
        icon: "phone",
        label: "Telefon",
        value: cafeInfo.phone,
        href: cafeInfo.phoneLink,
        action: "Hemen Ara",
    },
    {
        icon: "whatsapp",
        label: "WhatsApp",
        value: "Mesaj gönderin",
        href: whatsappLink("Merhaba Café Leyla,"),
        action: "Yazışmaya Başla",
        external: true,
    },
    {
        icon: "instagram",
        label: "Instagram",
        value: cafeInfo.instagramHandle,
        href: cafeInfo.instagram,
        action: "Takip Et",
        external: true,
    },
    {
        icon: "location",
        label: "Adres",
        value: cafeInfo.address,
        href: cafeInfo.mapsUrl,
        action: "Yol Tarifi Al",
        external: true,
    },
];

function ContactPage() {
    return (
        <div className="about-page bg-[#f7f5ef] text-[#233d32]">
            <section className="px-5 pb-10 pt-10 md:px-10 md:pb-14 md:pt-16">
                <div className="mx-auto max-w-[1160px]">
                    <div className="about-opening mb-5 flex items-center gap-3">
                        <span className="h-px w-7 bg-[#a88b65]" />
                        <span className="text-[10px] font-semibold tracking-[0.24em] text-[#987b57]">
                            İLETİŞİM
                        </span>
                    </div>

                    <h1 className="about-serif about-opening about-delay-1 text-[44px] font-normal leading-[1.02] tracking-[-0.04em] sm:text-[60px] lg:text-[72px]">
                        Bize her zaman
                        <span className="block italic text-[#a88b65]">
                            ulaşabilirsiniz.
                        </span>
                    </h1>

                    <p className="about-opening about-delay-2 mt-5 max-w-[440px] text-sm leading-7 text-[#77776d] md:text-base">
                        Sorularınız, özel günleriniz veya rezervasyon
                        talepleriniz için bizi arayın ya da WhatsApp&apos;tan
                        yazın.
                    </p>

                    {/* Contact channels */}
                    <div className="about-opening about-delay-3 mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
                        {channels.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                target={item.external ? "_blank" : undefined}
                                rel={item.external ? "noopener noreferrer" : undefined}
                                className="about-value-card group flex items-center gap-4 rounded-xl border border-[#dadbce] bg-[#fffdf8] p-4 sm:flex-col sm:items-start sm:p-6"
                            >
                                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#d7d9cc] bg-[#eeeee5] text-[#45604e] transition-colors duration-500 group-hover:border-[#233d32] group-hover:bg-[#233d32] group-hover:text-white">
                                    <Icon name={item.icon} />
                                </span>

                                <span className="min-w-0 flex-1">
                                    <span className="block text-[10px] font-semibold tracking-[0.2em] text-[#987b57]">
                                        {item.label.toLocaleUpperCase("tr-TR")}
                                    </span>
                                    <span className="mt-1 block truncate text-sm font-semibold sm:text-base">
                                        {item.value}
                                    </span>
                                    <span className="mt-3 hidden items-center gap-2 text-xs font-medium text-[#77776d] sm:inline-flex">
                                        {item.action}
                                        <Icon
                                            name="arrow"
                                            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                        />
                                    </span>
                                </span>

                                <Icon
                                    name="arrow"
                                    className="h-4 w-4 shrink-0 text-[#a88b65] sm:hidden"
                                />
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            {/* Map + hours */}
            <section className="px-5 pb-14 md:px-10 md:pb-20">
                <div className="about-map-opening mx-auto grid max-w-[1160px] overflow-hidden rounded-xl border border-[#ded9ce] bg-[#fffdf8] lg:grid-cols-[1fr_360px]">
                    <div className="relative h-[300px] bg-[#e8e5dc] sm:h-[380px] lg:h-auto lg:min-h-[420px]">
                        <iframe
                            title="Café Leyla Google Maps konumu"
                            src={cafeInfo.mapsEmbed}
                            className="absolute inset-0 h-full w-full border-0"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            allowFullScreen
                        />
                    </div>

                    <div className="flex flex-col justify-center gap-6 p-6 sm:p-8">
                        <div className="flex items-start gap-4">
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#eeeee5] text-[#45604e]">
                                <Icon name="clock" />
                            </span>
                            <div>
                                <p className="text-[10px] font-semibold tracking-[0.2em] text-[#987b57]">
                                    ÇALIŞMA SAATLERİ
                                </p>
                                <p className="mt-1 text-sm text-[#77776d]">
                                    {cafeInfo.days}
                                </p>
                                <p className="about-serif mt-1 text-3xl">
                                    {cafeInfo.workingHours}
                                </p>
                            </div>
                        </div>

                        <div className="h-px bg-[#e8e3d9]" />

                        <div>
                            <p className="about-serif text-2xl leading-snug">
                                Güzel bir mola için
                                <span className="italic text-[#a88b65]">
                                    {" "}masanız hazır.
                                </span>
                            </p>

                            <div className="mt-5 flex flex-col gap-3 sm:flex-row lg:flex-col">
                                <Link
                                    to="/rezervasyon"
                                    className="flex flex-1 items-center justify-center gap-2.5 rounded-lg bg-[#233d32] px-5 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#356449] active:scale-[0.98]"
                                >
                                    <Icon name="calendar" className="h-[18px] w-[18px]" />
                                    Rezervasyon Yap
                                </Link>
                                <a
                                    href={cafeInfo.mapsUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex flex-1 items-center justify-center gap-2.5 rounded-lg border border-[#d8cebc] px-5 py-3.5 text-sm font-semibold transition-all duration-300 hover:border-[#233d32] hover:bg-[#eeeee5] active:scale-[0.98]"
                                >
                                    <Icon name="location" className="h-[18px] w-[18px]" />
                                    Yol Tarifi Al
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default ContactPage;
