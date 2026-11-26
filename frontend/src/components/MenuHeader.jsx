
function MenuHeader() {
    return (
        <section className="relative overflow-hidden px-5 pb-10 pt-14 text-center md:pb-14 md:pt-20">

            {/* Decorative background text */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
            >
                <span className="menu-serif select-none whitespace-nowrap text-[130px] italic text-[#65432e]/[0.025] md:text-[230px]">
                    Café Leyla
                </span>
            </div>

            <div className="relative z-10">

                <div className="menu-header-enter mb-5 flex items-center justify-center gap-4">
                    <span className="h-px w-8 bg-[#b58b60]" />

                    <span className="text-[10px] font-semibold tracking-[0.35em] text-[#a87c50]">
                        CAFÉ LEYLA
                    </span>

                    <span className="h-px w-8 bg-[#b58b60]" />
                </div>

                <h1
                    className="menu-serif menu-header-enter text-[48px] leading-[0.98] tracking-[-0.04em] text-[#35241c] md:text-[76px]"
                    style={{ animationDelay: "120ms" }}
                >
                    Lezzetle Buluşan
                    <span className="mt-1 block italic text-[#a87c50]">
                        Güzel Anlar.
                    </span>
                </h1>

                <p
                    className="menu-header-enter mx-auto mt-6 max-w-[480px] text-sm leading-relaxed text-[#827263] md:text-base"
                    style={{ animationDelay: "240ms" }}
                >
                    Özenle hazırlanan lezzetler, taze malzemeler
                    ve her damak tadına özel seçenekler.
                </p>

                <div
                    className="menu-header-enter mt-7 flex items-center justify-center gap-3"
                    style={{ animationDelay: "360ms" }}
                >
                    <span className="h-px w-16 bg-[#d5c3ae]" />
                    <span className="h-2 w-2 rotate-45 bg-[#b58b60]" />
                    <span className="h-px w-16 bg-[#d5c3ae]" />
                </div>

            </div>
        </section>
    );
}

export default MenuHeader;
