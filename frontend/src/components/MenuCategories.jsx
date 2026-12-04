
import { useEffect, useRef } from "react";
import { categories } from "../data/product.js";

function CategoryIcon({ type }) {
    return (
        <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {type === "food" && (
                <>
                    <path d="M4 3v6a3 3 0 0 0 6 0V3" />
                    <path d="M7 3v18" />
                    <path d="M17 3c-3 3-4 6-4 10h5" />
                    <path d="M18 3v18" />
                </>
            )}

            {type === "drinks" && (
                <>
                    <path d="M3 9h14v5a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6Z" />
                    <path d="M17 10h2a3 3 0 0 1 0 6h-2" />
                    <path d="M6 3v3M10 3v3M14 3v3" />
                </>
            )}

            {type === "desserts" && (
                <>
                    <path d="M3 11 12 4l9 7v9H3Z" />
                    <path d="M3 11h18M3 15h18" />
                    <path d="M12 4V2" />
                </>
            )}
        </svg>
    );
}

function MenuCategories({
    activeCategory,
    activeSubcategory,
    onCategoryChange,
    onSubcategoryChange,
}) {
    const barRef = useRef(null);

    const activeIndex = categories.findIndex(
        (category) => category.id === activeCategory
    );

    const currentCategory = categories[activeIndex];

    // Çubuğun yüksekliğini CSS değişkenine yaz (ürünlere kaydırma için)
    useEffect(() => {
        const bar = barRef.current;
        if (!bar) return;

        const update = () =>
            document.documentElement.style.setProperty(
                "--menu-bar-h",
                `${bar.offsetHeight}px`
            );

        update();
        const observer = new ResizeObserver(update);
        observer.observe(bar);

        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={barRef}
            className="menu-sticky sticky z-30 border-y border-[#e8ded1] bg-[#f5f2eb]/95 backdrop-blur-xl"
        >

            <div className="mx-auto max-w-[1320px] px-4 py-3 md:px-8 md:py-4">

                {/* Main categories */}
                <div className="relative mx-auto grid max-w-[740px] grid-cols-3 rounded-2xl border border-[#e4d8ca] bg-[#ede6db] p-1 md:p-1.5">

                    {/* Animated active background */}
                    <div
                        className="menu-category-indicator pointer-events-none absolute bottom-1 left-1 top-1 rounded-xl bg-[#65432e] shadow-lg md:bottom-1.5 md:left-1.5 md:top-1.5"
                        style={{
                            width: "calc((100% - 8px) / 3)",
                            transform: `translateX(${activeIndex * 100}%)`,
                        }}
                    />

                    {categories.map((category) => (
                        <button
                            key={category.id}
                            type="button"
                            aria-pressed={activeCategory === category.id}
                            onClick={() => onCategoryChange(category.id)}
                            className={`relative z-10 flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-1.5 py-2 transition-colors duration-300 sm:gap-2.5 md:py-4 ${activeCategory === category.id
                                    ? "text-[#fff8ed]"
                                    : "text-[#795f4b] hover:text-[#35241c]"
                                }`}
                        >
                            <span className="hidden min-[380px]:block [&>svg]:h-5 [&>svg]:w-5 md:[&>svg]:h-6 md:[&>svg]:w-6">
                                <CategoryIcon type={category.id} />
                            </span>

                            <span className="text-xs font-semibold md:text-sm">
                                {category.name}
                            </span>
                        </button>
                    ))}
                </div>

                {/* Subcategories */}
                <div
                    key={activeCategory}
                    className="menu-subcategory-enter menu-hide-scrollbar -mx-4 mt-3 flex min-w-0 snap-x items-center gap-2 overflow-x-auto scroll-px-4 px-4 md:mx-0 md:mt-4 md:justify-center md:px-0"
                >
                    {currentCategory.subcategories.map((subcategory) => (
                        <button
                            key={subcategory}
                            type="button"
                            aria-pressed={activeSubcategory === subcategory}
                            onClick={() =>
                                onSubcategoryChange(subcategory)
                            }
                            className={`shrink-0 cursor-pointer snap-start whitespace-nowrap rounded-full border px-4 py-2 text-xs font-medium transition-all duration-300 md:py-2.5 ${activeSubcategory === subcategory
                                    ? "border-[#65432e] bg-[#65432e] text-white"
                                    : "border-[#dfd3c4] text-[#795f4b] hover:border-[#b58b60] hover:bg-[#ede3d6]"
                                }`}
                        >
                            {subcategory}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default MenuCategories;
