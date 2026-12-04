
import { Link } from "react-router-dom";
import { cafeInfo } from "../data/cafeInfo.js";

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
            {name === "instagram" && (
                <>
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <path d="M17.5 6.5h.01" />
                </>
            )}

            {name === "phone" && (
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3.1 5.2 2 2 0 0 1 5.1 3h3a2 2 0 0 1 2 1.7l.7 3a2 2 0 0 1-.6 2l-1.3 1.3a16 16 0 0 0 4.9 4.9l1.3-1.3a2 2 0 0 1 2-.6l3 .7a2 2 0 0 1 1.9 2.2Z" />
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

            {name === "arrow" && (
                <path d="M7 17 17 7M7 7h10v10" />
            )}

            {name === "heart" && (
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
            )}
        </svg>
    );
}

function SocialLink({ href, icon, label }) {
    const className = `
    group flex h-11 w-11 items-center justify-center
    rounded-full border border-[#ffffff20]
    text-[#d1ae85]
    transition-all duration-500 ease-out
    hover:-translate-y-1 hover:border-[#d1ae85]
    hover:bg-[#d1ae85] hover:text-[#30231c]
    motion-reduce:transition-none
    motion-reduce:hover:translate-y-0
  `;

    if (!href) {
        return (
            <span className={className} aria-label={label}>
                <Icon name={icon} />
            </span>
        );
    }

    const external = href.startsWith("https://");

    return (
        <a
            href={href}
            aria-label={label}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className={className}
        >
            <Icon name={icon} />
        </a>
    );
}

function Footer() {
    const year = new Date().getFullYear();

    const links = [
        { name: "Ana Sayfa", path: "/" },
        { name: "Menümüz", path: "/#menu" },
        { name: "Hakkımızda", path: "/hakkimizda" },
        { name: "Rezervasyon", path: "/rezervasyon" },
        { name: "İletişim", path: "/iletisim" },
    ];

    return (
        <footer className="relative isolate overflow-hidden bg-[#30231c] text-[#e5d5c5]">

            {/* Top decorative gold line */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#b58b60] to-transparent" />

            {/* Decorative background */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -right-12 select-none font-serif text-[320px] italic leading-none text-white/[0.025]"
            >
                L
            </div>

            <div className="relative mx-auto max-w-[1320px] px-6 md:px-10">

                {/* Main footer */}
                <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1.1fr_1fr] lg:gap-12 lg:py-16">

                    {/* Brand */}
                    <div className="col-span-2 sm:col-span-1">
                        <Link
                            to="/"
                            className="inline-block transition-opacity duration-300 hover:opacity-75"
                        >
                            <h2
                                className="text-[42px] italic leading-none tracking-tight text-[#f5e6d3]"
                                style={{
                                    fontFamily: '"Cormorant Garamond", Georgia, serif',
                                }}
                            >
                                Café Leyla
                            </h2>

                            <div className="mt-3 flex items-center gap-2">
                                <span className="h-px w-5 bg-[#b58b60]" />

                                <span className="text-[9px] tracking-[0.3em] text-[#b58b60]">
                                    COFFEE & MORE
                                </span>
                            </div>
                        </Link>

                        <p className="mt-5 max-w-[270px] text-sm font-light leading-7 text-[#bca99a]">
                            Güzel kahveler, eşsiz lezzetler ve
                            unutulmaz anlar. Her ziyaretinizde
                            yeni bir hikaye.
                        </p>

                        {/* Social media icons */}
                        <div className="mt-6 flex items-center gap-3">
                            <SocialLink
                                href={cafeInfo.instagram}
                                icon="instagram"
                                label="Instagram"
                            />

                            <SocialLink
                                href={cafeInfo.phoneLink}
                                icon="phone"
                                label="Telefon"
                            />

                            <SocialLink
                                href={cafeInfo.mapsUrl}
                                icon="location"
                                label="Konum"
                            />
                        </div>
                    </div>

                    {/* Navigation links */}
                    <div>
                        <h3 className="mb-6 text-[11px] font-semibold tracking-[0.23em] text-[#d1ae85]">
                            KEŞFET
                        </h3>

                        <nav aria-label="Alt menü">
                            <ul className="flex flex-col gap-4">
                                {links.map((link) => (
                                    <li key={link.path}>
                                        <Link
                                            to={link.path}
                                            className="group inline-flex items-center gap-2 text-sm text-[#bca99a] transition-colors duration-300 hover:text-[#f5e6d3]"
                                        >
                                            <span className="h-px w-0 bg-[#d1ae85] transition-all duration-300 group-hover:w-4 motion-reduce:transition-none" />

                                            {link.name}

                                            <Icon
                                                name="arrow"
                                                className="h-3 w-3 -translate-x-2 text-[#d1ae85] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 motion-reduce:transition-none"
                                            />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </div>

                    {/* Contact details */}
                    <div className="min-w-0">
                        <h3 className="mb-6 text-[11px] font-semibold tracking-[0.23em] text-[#d1ae85]">
                            İLETİŞİM
                        </h3>

                        <div className="flex flex-col gap-5">

                            <div className="flex items-center gap-3">
                                <Icon
                                    name="phone"
                                    className="h-[18px] w-[18px] shrink-0 text-[#b58b60]"
                                />

                                {cafeInfo.phoneLink ? (
                                    <a
                                        href={cafeInfo.phoneLink}
                                        className="break-words text-sm text-[#bca99a] transition-colors hover:text-[#f5e6d3]"
                                    >
                                        {cafeInfo.phone}
                                    </a>
                                ) : (
                                    <span className="text-sm text-[#bca99a]">
                                        {cafeInfo.phone}
                                    </span>
                                )}
                            </div>

                            <div className="flex items-center gap-3">
                                <Icon
                                    name="instagram"
                                    className="h-[18px] w-[18px] shrink-0 text-[#b58b60]"
                                />

                                {cafeInfo.instagram ? (
                                    <a
                                        href={cafeInfo.instagram}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-sm text-[#bca99a] transition-colors hover:text-[#f5e6d3]"
                                    >
                                        {cafeInfo.instagramHandle}
                                    </a>
                                ) : (
                                    <span className="text-sm text-[#bca99a]">
                                        Instagram
                                    </span>
                                )}
                            </div>

                            <div className="flex items-start gap-3">
                                <Icon
                                    name="location"
                                    className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#b58b60]"
                                />

                                {cafeInfo.mapsUrl ? (
                                    <a
                                        href={cafeInfo.mapsUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-sm leading-6 text-[#bca99a] transition-colors hover:text-[#f5e6d3]"
                                    >
                                        {cafeInfo.address}
                                    </a>
                                ) : (
                                    <span className="text-sm leading-6 text-[#bca99a]">
                                        {cafeInfo.address}
                                    </span>
                                )}
                            </div>

                        </div>
                    </div>

                    {/* Working hours */}
                    <div className="col-span-2 sm:col-span-1">
                        <h3 className="mb-6 text-[11px] font-semibold tracking-[0.23em] text-[#d1ae85]">
                            ÇALIŞMA SAATLERİ
                        </h3>

                        <div className="flex items-start gap-3">
                            <Icon
                                name="clock"
                                className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#b58b60]"
                            />

                            <div>
                                <p className="text-sm text-[#bca99a]">
                                    {cafeInfo.days}
                                </p>

                                <p className="mt-2 text-lg font-light tracking-wide text-[#f5e6d3]">
                                    {cafeInfo.workingHours}
                                </p>
                            </div>
                        </div>

                        {/* Reservation link */}
                        <Link
                            to="/rezervasyon"
                            className="group mt-6 inline-flex items-center gap-4 border-b border-[#b58b60]/40 pb-2.5 text-xs font-medium tracking-wide text-[#d1ae85] transition-colors duration-300 hover:border-[#f5e6d3] hover:text-[#f5e6d3]"
                        >
                            Masanızı Ayırtın

                            <Icon
                                name="arrow"
                                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 motion-reduce:transition-none"
                            />
                        </Link>
                    </div>

                </div>

                {/* Decorative divider */}
                <div className="relative h-px w-full bg-[#ffffff12]">
                    <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#b58b60]" />
                </div>

                {/* Bottom footer */}
                <div className="flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">

                    <p className="text-[11px] tracking-wide text-[#a18e7e]">
                        © {year} Café Leyla. Tüm hakları saklıdır.
                    </p>

                    <button
                        type="button"
                        onClick={() =>
                            window.scrollTo({ top: 0, behavior: "smooth" })
                        }
                        className="group flex cursor-pointer items-center gap-2 text-[11px] tracking-wide text-[#a18e7e] transition-colors hover:text-[#f5e6d3]"
                    >
                        Yukarı çık
                        <Icon
                            name="arrow"
                            className="h-3.5 w-3.5 -rotate-45 text-[#b58b60] transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                        />
                    </button>

                </div>
            </div>
        </footer>
    );
}

export default Footer;
