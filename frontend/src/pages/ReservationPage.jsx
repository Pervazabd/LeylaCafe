
import { useState } from "react";
import { whatsappLink } from "../data/cafeInfo.js";

const areas = [
    {
        id: "salon",
        name: "Salon",
        tableCount: 15,
    },
    {
        id: "okey",
        name: "Okey Masası",
        tableCount: 10,
    },
];

const hours = Array.from({ length: 28 }, (_, index) => {
    const hour = 9 + Math.floor(index / 2);
    const minute = index % 2 === 0 ? "00" : "30";

    return `${String(hour).padStart(2, "0")}:${minute}`;
});

function getToday() {
    const now = new Date();

    return [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, "0"),
        String(now.getDate()).padStart(2, "0"),
    ].join("-");
}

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
            {name === "salon" && (
                <>
                    <rect x="5" y="6" width="14" height="12" rx="2" />
                    <path d="M8 3h8M8 21h8M2 9v6M22 9v6" />
                </>
            )}

            {name === "okey" && (
                <>
                    <rect x="3" y="5" width="7" height="14" rx="2" />
                    <rect x="14" y="5" width="7" height="14" rx="2" />
                    <path d="M6.5 10v4M17.5 10v4" />
                </>
            )}

            {name === "check" && (
                <path d="m5 12 4 4L19 6" />
            )}

            {name === "whatsapp" && (
                <>
                    <path d="M20.5 11.7a8.5 8.5 0 0 1-12.7 7.5L3 20.5l1.3-4.7A8.5 8.5 0 1 1 20.5 11.7Z" />
                    <path d="M9 8c-1 0-1.5 1-1 2.5 1 2.5 3 4.5 5.5 5.5 1.5.5 2.5 0 2.5-1l-2.5-1.5-1 1c-1.5-.7-2.3-1.5-3-3l1-1Z" />
                </>
            )}

            {name === "arrow" && (
                <path d="M7 17 17 7M7 7h10v10" />
            )}
        </svg>
    );
}

function ReservationPage() {
    const [area, setArea] = useState("salon");
    const [table, setTable] = useState(null);
    const [date, setDate] = useState(getToday);
    const [time, setTime] = useState("");
    const [fullName, setFullName] = useState("");
    const [error, setError] = useState("");

    const activeArea = areas.find(
        (item) => item.id === area
    );

    const activeIndex = areas.findIndex(
        (item) => item.id === area
    );

    const changeArea = (id) => {
        if (id === area) return;

        setArea(id);
        setTable(null);
        setError("");
    };

    const formatDate = (value) => {
        if (!value) return "";

        return new Date(
            `${value}T12:00:00`
        ).toLocaleDateString("tr-TR", {
            day: "numeric",
            month: "long",
            year: "numeric",
        });
    };

    const availableHours = hours.filter((hour) => {
        if (!date) return false;

        return new Date(`${date}T${hour}:00`) > new Date();
    });

    const handleSubmit = (event) => {
        event.preventDefault();
        setError("");

        if (!date || !time) {
            setError("Lütfen tarih ve saat seçiniz.");
            return;
        }

        if (!table) {
            setError("Lütfen bir masa seçiniz.");
            return;
        }

        if (!fullName.trim()) {
            setError("Lütfen adınızı ve soyadınızı giriniz.");
            return;
        }

        if (new Date(`${date}T${time}:00`) <= new Date()) {
            setError("Lütfen ileri bir tarih ve saat seçiniz.");
            return;
        }

        const message = [
            "Merhaba Café Leyla,",
            "",
            "Rezervasyon yapmak istiyorum.",
            "",
            `Ad Soyad: ${fullName.trim()}`,
            `Alan: ${activeArea.name}`,
            `Masa No: ${String(table).padStart(2, "0")}`,
            `Tarih: ${formatDate(date)}`,
            `Saat: ${time}`,
            "",
            "Rezervasyonumu onaylayabilir misiniz?",
        ].join("\n");

        window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
    };

    const inputClass = `
    w-full min-w-0 rounded-lg
    border border-[#e0dbcf]
    bg-[#faf8f3] px-4 py-3
    text-base text-[#233d32] sm:text-sm
    outline-none transition-all duration-300
    focus:border-[#a88b65]
    focus:bg-white
    focus:ring-2 focus:ring-[#a88b65]/10
  `;

    return (
        <section className="cl-reservation min-h-[calc(100svh-var(--header-h,88px))] bg-[#f7f5ef] text-[#233d32]">

            {/* Animations */}

            <style>{`
        .cl-reservation {
          --cl-ease: cubic-bezier(0.22, 1, 0.36, 1);
        }

        .cl-reservation-serif {
          font-family: "Cormorant Garamond", Georgia, serif;
        }

        .cl-reservation-enter {
          animation: clReservationEnter
            750ms var(--cl-ease) both;
        }

        @keyframes clReservationEnter {
          from {
            opacity: 0;
            transform: translateY(20px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .cl-table-enter {
          animation: clTableEnter
            450ms var(--cl-ease) both;
        }

        @keyframes clTableEnter {
          from {
            opacity: 0;
            transform: translateY(10px) scale(0.92);
          }

          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .cl-area-indicator {
          transition: transform 500ms var(--cl-ease);
        }

        .cl-reservation-button {
          position: relative;
          overflow: hidden;
        }

        .cl-reservation-button::before {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
            115deg,
            transparent 20%,
            rgba(255,255,255,0.16) 50%,
            transparent 80%
          );
          transform: translateX(-120%);
          transition: transform 800ms var(--cl-ease);
          pointer-events: none;
        }

        .cl-reservation-button:hover::before {
          transform: translateX(120%);
        }

        @media (prefers-reduced-motion: reduce) {
          .cl-reservation *,
          .cl-reservation *::before,
          .cl-reservation *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

            <div className="mx-auto max-w-[620px] px-4 py-8 md:px-6 md:py-12">

                {/* Minimal Header */}

                <header className="cl-reservation-enter mb-7 text-center">

                    <div className="flex items-center justify-center gap-3">

                        <span className="h-px w-6 bg-[#b8a58b]" />

                        <span className="text-[10px] font-semibold tracking-[0.28em] text-[#a88b65]">
                            CAFÉ LEYLA
                        </span>

                        <span className="h-px w-6 bg-[#b8a58b]" />

                    </div>

                    <h1 className="cl-reservation-serif mt-3 text-[38px] leading-tight tracking-tight md:text-[48px]">

                        Masanızı{" "}

                        <span className="italic text-[#a88b65]">
                            Ayırtın.
                        </span>

                    </h1>

                </header>

                {/* Reservation Form */}

                <form
                    onSubmit={handleSubmit}
                    className="cl-reservation-enter rounded-2xl border border-[#e1dcd0] bg-[#fffdf8] p-4 shadow-[0_8px_35px_rgba(35,61,50,0.04)] sm:p-6 md:p-7"
                    style={{ animationDelay: "120ms" }}
                >

                    {/* Area Selection */}

                    <div className="relative grid grid-cols-2 rounded-xl border border-[#e2ded2] bg-[#eeece3] p-1">

                        {/* Sliding Active Background */}

                        <div
                            className="cl-area-indicator pointer-events-none absolute bottom-1 left-1 top-1 rounded-lg bg-[#233d32]"
                            style={{
                                width: "calc((100% - 8px) / 2)",
                                transform: `translateX(${activeIndex * 100}%)`,
                            }}
                        />

                        {areas.map((item) => {
                            const selected = area === item.id;

                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    aria-pressed={selected}
                                    onClick={() => changeArea(item.id)}
                                    className={`
                    relative z-10 flex cursor-pointer
                    flex-col items-center justify-center
                    gap-1.5 rounded-lg px-2 py-3.5
                    transition-colors duration-300
                    ${selected
                                            ? "text-white"
                                            : "text-[#45604e] hover:text-[#233d32]"
                                        }
                  `}
                                >

                                    <div className="flex items-center gap-2">

                                        <Icon
                                            name={item.id}
                                            className="h-5 w-5"
                                        />

                                        <span className="text-xs font-semibold sm:text-sm">
                                            {item.name}
                                        </span>

                                    </div>

                                    <span
                                        className={`text-[10px] ${selected
                                                ? "text-white/65"
                                                : "text-[#8a877b]"
                                            }`}
                                    >
                                        {item.tableCount} masa
                                    </span>

                                </button>
                            );
                        })}

                    </div>

                    {/* Date & Time */}

                    <div className="mt-5 grid grid-cols-2 gap-3">

                        <div className="min-w-0">

                            <label
                                htmlFor="reservation-date"
                                className="mb-2 block text-xs font-medium"
                            >
                                Tarih
                            </label>

                            <input
                                id="reservation-date"
                                type="date"
                                min={getToday()}
                                value={date}
                                onChange={(event) => {
                                    setDate(event.target.value);
                                    setTime("");
                                    setError("");
                                }}
                                required
                                className={inputClass}
                            />

                        </div>

                        <div className="min-w-0">

                            <label
                                htmlFor="reservation-time"
                                className="mb-2 block text-xs font-medium"
                            >
                                Saat
                            </label>

                            <select
                                id="reservation-time"
                                value={time}
                                onChange={(event) => {
                                    setTime(event.target.value);
                                    setError("");
                                }}
                                required
                                className={`${inputClass} cursor-pointer`}
                            >

                                <option value="" disabled>
                                    Saat seçiniz
                                </option>

                                {availableHours.map((hour) => (
                                    <option key={hour} value={hour}>
                                        {hour}
                                    </option>
                                ))}

                            </select>

                        </div>

                    </div>

                    {availableHours.length === 0 && date && (
                        <p className="mt-2 text-xs text-[#a88b65]">
                            Bu tarih için rezervasyon saati kalmadı.
                            Lütfen başka bir tarih seçiniz.
                        </p>
                    )}

                    {/* Divider */}

                    <div className="my-5 h-px bg-[#e8e3d9]" />

                    {/* Compact Table Selection */}

                    <div className="mb-3 flex items-center justify-between">

                        <h2 className="text-sm font-semibold">
                            Masa Seçimi
                        </h2>

                        <span className="text-[11px] text-[#a88b65]">
                            {activeArea.tableCount} masa
                        </span>

                    </div>

                    {/* Table Grid */}

                    <div
                        key={area}
                        className="grid grid-cols-5 gap-2 sm:gap-2.5"
                    >

                        {Array.from(
                            { length: activeArea.tableCount },
                            (_, index) => {
                                const number = index + 1;
                                const selected = table === number;

                                return (
                                    <div
                                        key={number}
                                        className="cl-table-enter"
                                        style={{
                                            animationDelay: `${index * 30}ms`,
                                        }}
                                    >

                                        <button
                                            type="button"
                                            aria-label={`${activeArea.name} Masa ${number}`}
                                            aria-pressed={selected}
                                            onClick={() => {
                                                setTable(number);
                                                setError("");
                                            }}
                                            className={`
                        group relative flex w-full
                        cursor-pointer flex-col
                        items-center justify-center
                        gap-0.5 rounded-lg border
                        py-2.5 transition-all duration-300
                        sm:py-3
                        ${selected
                                                    ? "border-[#233d32] bg-[#233d32] text-white shadow-sm"
                                                    : "border-[#e2ded2] bg-[#f5f3ec] text-[#233d32] hover:-translate-y-0.5 hover:border-[#a88b65] hover:bg-[#eeece3]"
                                                }
                      `}
                                        >

                                            {selected && (
                                                <Icon
                                                    name="check"
                                                    className="absolute right-1.5 top-1.5 h-3 w-3"
                                                />
                                            )}

                                            <span
                                                className={`text-[9px] ${selected
                                                        ? "text-white/65"
                                                        : "text-[#989183]"
                                                    }`}
                                            >
                                                Masa
                                            </span>

                                            <span className="cl-reservation-serif text-[25px] font-semibold leading-none sm:text-[28px]">
                                                {String(number).padStart(2, "0")}
                                            </span>

                                        </button>

                                    </div>
                                );
                            }
                        )}

                    </div>

                    {/* Legend */}

                    <div className="mt-3 flex flex-wrap items-center gap-4">

                        <div className="flex items-center gap-1.5">

                            <span className="h-2.5 w-2.5 rounded-sm border border-[#ddd6c8] bg-[#f5f3ec]" />

                            <span className="text-[10px] text-[#8a877b]">
                                Seçilebilir
                            </span>

                        </div>

                        <div className="flex items-center gap-1.5">

                            <span className="h-2.5 w-2.5 rounded-sm bg-[#233d32]" />

                            <span className="text-[10px] text-[#8a877b]">
                                Seçilen masa
                            </span>

                        </div>

                    </div>

                    <div className="my-5 h-px bg-[#e8e3d9]" />

                    {/* Customer Name */}

                    <div>

                        <label
                            htmlFor="reservation-name"
                            className="mb-2 block text-xs font-medium"
                        >
                            Adınız Soyadınız
                        </label>

                        <input
                            id="reservation-name"
                            type="text"
                            value={fullName}
                            onChange={(event) => {
                                setFullName(event.target.value);
                                setError("");
                            }}
                            placeholder="Adınız Soyadınız"
                            autoComplete="name"
                            maxLength={100}
                            required
                            className={`${inputClass} placeholder:text-[#a39d91]`}
                        />

                    </div>

                    {/* Compact Summary */}

                    {table !== null && (
                        <div className="cl-reservation-enter mt-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#e0e1d4] bg-[#eeeee5] px-4 py-3">

                            <div>

                                <span className="block text-[9px] font-medium uppercase tracking-widest text-[#8a877b]">
                                    Seçiminiz
                                </span>

                                <p className="mt-1 text-sm font-semibold">
                                    {activeArea.name} — Masa{" "}
                                    {String(table).padStart(2, "0")}
                                </p>

                            </div>

                            {time && (
                                <span className="rounded-md bg-[#fffdf8] px-3 py-2 text-sm font-semibold">
                                    {time}
                                </span>
                            )}

                        </div>
                    )}

                    {/* Error Message */}

                    {error && (
                        <p
                            role="alert"
                            className="mt-4 rounded-lg bg-red-50 p-3 text-xs text-red-700"
                        >
                            {error}
                        </p>
                    )}

                    {/* WhatsApp Button */}

                    <button
                        type="submit"
                        className="
              cl-reservation-button group
              relative mt-5 flex w-full
              cursor-pointer items-center
              justify-center gap-2.5
              rounded-lg bg-[#233d32]
              px-4 py-4 text-xs font-semibold
              text-white transition-all duration-300
              hover:bg-[#356449]
              active:scale-[0.985]
              sm:text-sm
            "
                    >

                        <Icon
                            name="whatsapp"
                            className="relative z-10 h-5 w-5"
                        />

                        <span className="relative z-10">
                            WhatsApp ile Rezervasyon Yap
                        </span>

                        <Icon
                            name="arrow"
                            className="relative z-10 ml-auto h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />

                    </button>

                    <p className="mt-3 text-center text-[10px] leading-relaxed text-[#8a877b]">
                        Rezervasyonunuz işletme onayı ile kesinleşir.
                    </p>

                </form>

            </div>

        </section>
    );
}

export default ReservationPage;
