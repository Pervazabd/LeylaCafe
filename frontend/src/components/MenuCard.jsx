
import { formatPrice } from "../data/product.js";

function MenuCard({ product, index, onSelect }) {
    return (
        <article
            className="menu-card-enter h-full"
            style={{
                "--card-delay": `${Math.min(index, 8) * 90}ms`,
            }}
        >
            <button
                type="button"
                onClick={() => onSelect(product)}
                className="menu-product-card group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#e7ded1] bg-[#fffcf7] text-left outline-none focus-visible:ring-2 focus-visible:ring-[#b58b60]"
            >

                {/* Product image */}
                <div className="relative aspect-[16/10] w-full sm:aspect-[4/3] overflow-hidden bg-[#e8ded1]">

                    <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.08]"
                    />

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                    {product.featured && (
                        <span className="absolute left-3 top-3 rounded-full border border-white/30 bg-[#fffcf7]/95 px-3 py-1.5 text-[9px] font-semibold tracking-[0.14em] text-[#795f4b] backdrop-blur-md">
                            ÖNE ÇIKAN
                        </span>
                    )}

                    {/* Hover arrow */}
                    <div className="absolute bottom-4 right-4 hidden h-11 w-11 translate-y-4 items-center justify-center rounded-full bg-[#fffcf7] text-[#65432e] opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 md:flex">
                        <ArrowIcon />
                    </div>

                </div>

                {/* Product information */}
                <div className="flex flex-1 flex-col p-4 md:p-6">

                    <span className="mb-2 text-[9px] font-semibold uppercase tracking-[0.19em] text-[#a87c50] md:text-[10px]">
                        {product.subcategory}
                    </span>

                    <div className="flex flex-wrap items-start justify-between gap-2">

                        <h3 className="menu-serif text-[24px] font-semibold leading-tight text-[#35241c] transition-colors duration-300 group-hover:text-[#a87c50] md:text-[28px]">
                            {product.name}
                        </h3>

                        <span className="shrink-0 pt-1 text-sm font-semibold text-[#a87c50] md:text-lg">
                            {formatPrice(product.price)}
                        </span>

                    </div>

                    <p className="mt-3 flex-1 text-xs leading-relaxed text-[#89796a] md:text-sm">
                        {product.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-[#eae1d5] pt-4">

                        <span className="text-[10px] font-medium tracking-wide text-[#795f4b] md:text-xs">
                            Detayları İncele
                        </span>

                        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#dfd2c1] text-[#795f4b] transition-all duration-300 group-hover:rotate-12 group-hover:border-[#65432e] group-hover:bg-[#65432e] group-hover:text-white md:h-10 md:w-10">
                            <ArrowIcon />
                        </span>

                    </div>

                </div>
            </button>
        </article>
    );
}

function ArrowIcon() {
    return (
        <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d="M7 17 17 7M7 7h10v10" />
        </svg>
    );
}

export default MenuCard;
