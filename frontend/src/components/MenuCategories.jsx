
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
    search,
    onCategoryChange,
    onSubcategoryChange,
    onSearchChange,
}) {
    const activeIndex = categories.findIndex(
        (category) => category.id === activeCategory
    );

    const currentCategory = categories[activeIndex];

    return (
        <div className="menu-sticky sticky z-30 border-y border-[#e8ded1] bg-[#f5f2eb]/95 backdrop-blur-xl">

            <div className="mx-auto max-w-[1320px] px-4 py-4 md:px-8">

                {/* Main categories */}
                <div className="relative mx-auto grid max-w-[740px] grid-cols-3 rounded-2xl border border-[#e4d8ca] bg-[#ede6db] p-1.5">

                    {/* Animated active background */}
                    <div
                        className="menu-category-indicator pointer-events-none absolute bottom-1.5 left-1.5 top-1.5 rounded-xl bg-[#65432e] shadow-lg"
                        style={{
                            width: "calc((100% - 12px) / 3)",
                            transform: `translateX(${activeIndex * 100}%)`,
                        }}
                    />

                    {categories.map((category) => (
                        <button
                            key={category.id}
                            type="button"
                            aria-pressed={activeCategory === category.id}
                            onClick={() => onCategoryChange(category.id)}
                            className={`relative z-10 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl px-2 py-3 transition-colors duration-300 md:flex-row md:gap-3 md:py-4 ${activeCategory === category.id
                                    ? "text-[#fff8ed]"
                                    : "text-[#795f4b] hover:text-[#35241c]"
                                }`}
                        >
                            <CategoryIcon type={category.id} />

                            <span className="text-[11px] font-semibold md:text-sm">
                                {category.name}
                            </span>
                        </button>
                    ))}
                </div>

                {/* Subcategories and Search */}
                <div className="mt-5 flex flex-col items-stretch justify-between gap-4 lg:flex-row lg:items-center">

                    <div
                        key={activeCategory}
                        className="menu-subcategory-enter menu-hide-scrollbar flex min-w-0 items-center gap-2 overflow-x-auto pb-1"
                    >
                        {currentCategory.subcategories.map((subcategory) => (
                            <button
                                key={subcategory}
                                type="button"
                                aria-pressed={activeSubcategory === subcategory}
                                onClick={() =>
                                    onSubcategoryChange(subcategory)
                                }
                                className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-4 py-2.5 text-xs font-medium transition-all duration-300 ${activeSubcategory === subcategory
                                        ? "border-[#65432e] bg-[#65432e] text-white"
                                        : "border-[#dfd3c4] text-[#795f4b] hover:border-[#b58b60] hover:bg-[#ede3d6]"
                                    }`}
                            >
                                {subcategory}
                            </button>
                        ))}
                    </div>

                    {/* Search input */}
                    <div className="relative w-full shrink-0 lg:w-[240px]">

                        <svg
                            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#a38b76]"
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            aria-hidden="true"
                        >
                            <circle cx="11" cy="11" r="7" />
                            <path d="m16 16 5 5" />
                        </svg>

                        <input
                            type="search"
                            aria-label="Menüde ara"
                            value={search}
                            onChange={(event) =>
                                onSearchChange(event.target.value)
                            }
                            placeholder="Menüde ara..."
                            className="w-full rounded-xl border border-[#e0d5c7] bg-[#fffcf7] py-3 pl-11 pr-4 text-sm text-[#35241c] outline-none transition-all placeholder:text-[#a38b76] focus:border-[#b58b60] focus:ring-2 focus:ring-[#b58b60]/10"
                        />
                    </div>

                </div>
            </div>
        </div>
    );
}

export default MenuCategories;
