
import { useMemo, useRef, useState } from "react";

import MenuHeader from "../components/MenuHeader.jsx";
import MenuCategories from "../components/MenuCategories.jsx";
import MenuCard from "../components/MenuCard.jsx";
import ProductModal from "../components/ProductModal.jsx";

import {
    categories,
    menuItems,
} from "../data/product.js";

import "../components/hero.css";

function MenuPage() {
    const [activeCategory, setActiveCategory] = useState("food");

    const [activeSubcategory, setActiveSubcategory] =
        useState("Tümü");

    const [search, setSearch] = useState("");

    const [selectedProduct, setSelectedProduct] =
        useState(null);

    const resultsRef = useRef(null);

    const currentCategory = categories.find(
        (category) => category.id === activeCategory
    );

    // Liste aşağıdayken filtre değişirse ürünlerin başına dön
    const scrollToResults = () => {
        const results = resultsRef.current;
        if (!results) return;

        const stickyBottom =
            parseFloat(
                getComputedStyle(document.documentElement)
                    .getPropertyValue("--header-h")
            ) +
            parseFloat(
                getComputedStyle(document.documentElement)
                    .getPropertyValue("--menu-bar-h")
            );

        if (results.getBoundingClientRect().top < stickyBottom) {
            results.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    // Change category
    const handleCategoryChange = (category) => {
        if (category === activeCategory) return;

        setActiveCategory(category);
        setActiveSubcategory("Tümü");
        setSearch("");
        scrollToResults();
    };

    const handleSubcategoryChange = (subcategory) => {
        setActiveSubcategory(subcategory);
        scrollToResults();
    };

    // Filter products
    const filteredProducts = useMemo(() => {
        const query = search.trim().toLocaleLowerCase("tr-TR");

        return menuItems.filter((product) => {
            const matchesCategory =
                product.category === activeCategory;

            const matchesSubcategory =
                activeSubcategory === "Tümü" ||
                product.subcategory === activeSubcategory;

            const searchableText = [
                product.name,
                product.description,
                product.subcategory,
            ]
                .join(" ")
                .toLocaleLowerCase("tr-TR");

            const matchesSearch =
                searchableText.includes(query);

            return (
                matchesCategory &&
                matchesSubcategory &&
                matchesSearch
            );
        });
    }, [activeCategory, activeSubcategory, search]);

    return (
        <div className="bg-[#f5f2eb] text-[#35241c]">

            {/* Header */}
            <MenuHeader />

            {/* Sticky category navigation */}
            <MenuCategories
                activeCategory={activeCategory}
                activeSubcategory={activeSubcategory}
                onCategoryChange={handleCategoryChange}
                onSubcategoryChange={handleSubcategoryChange}
            />

            {/* Menu content */}
            <section
                ref={resultsRef}
                className="menu-results mx-auto max-w-[1320px] px-4 pb-16 pt-8 md:px-8 md:pb-20 md:pt-12"
            >

                {/* Section heading */}
                <div className="mb-6 flex flex-wrap items-end gap-x-4 gap-y-4 md:mb-10">

                    <div>
                        <span className="mb-2 block text-[10px] font-semibold tracking-[0.25em] text-[#a87c50]">
                            MENÜ / {currentCategory.number}
                        </span>

                        <h2 className="menu-serif text-4xl font-medium md:text-5xl">
                            {activeSubcategory === "Tümü"
                                ? currentCategory.name
                                : activeSubcategory}
                        </h2>
                    </div>

                    <div className="mb-2 hidden h-px flex-1 bg-[#ded2c3] sm:block" />

                    <span
                        aria-live="polite"
                        className="mb-1 ml-auto shrink-0 text-xs text-[#9c8773] sm:ml-0"
                    >
                        {filteredProducts.length} ürün
                    </span>

                    {/* Search input */}
                    <div className="relative w-full sm:ml-auto sm:w-[260px]">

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
                            aria-label={`${currentCategory.name} içinde ara`}
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder={`${currentCategory.name} içinde ara...`}
                            enterKeyHint="search"
                            className="w-full rounded-xl border border-[#e0d5c7] bg-[#fffcf7] py-3 pl-11 pr-4 text-base text-[#35241c] outline-none transition-all placeholder:text-[#a38b76] focus:border-[#b58b60] focus:ring-2 focus:ring-[#b58b60]/10 sm:text-sm"
                        />
                    </div>

                </div>

                {/* Product grid */}
                {filteredProducts.length > 0 ? (
                    <div
                        key={`${activeCategory}-${activeSubcategory}`}
                        className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:gap-7"
                    >
                        {filteredProducts.map((product, index) => (
                            <MenuCard
                                key={product.id}
                                product={product}
                                index={index}
                                onSelect={setSelectedProduct}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="menu-empty-enter flex min-h-[340px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#d8c9b7] px-6 text-center">

                        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#ebe1d4] text-[#a87c50]">
                            <svg
                                width="27"
                                height="27"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.4"
                            >
                                <circle cx="10" cy="10" r="6" />
                                <path d="m15 15 6 6" />
                            </svg>
                        </div>

                        <h3 className="menu-serif text-3xl">
                            Ürün bulunamadı.
                        </h3>

                        <p className="mt-3 text-sm text-[#89796a]">
                            Farklı bir kelime veya kategori deneyin.
                        </p>

                        <button
                            type="button"
                            onClick={() => {
                                setSearch("");
                                setActiveSubcategory("Tümü");
                            }}
                            className="mt-6 cursor-pointer rounded-xl bg-[#65432e] px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#35241c]"
                        >
                            Filtreleri Temizle
                        </button>

                    </div>
                )}

                {/* Bottom decorative text */}
                <div className="mt-16 flex flex-col items-center justify-center gap-4">

                    <div className="flex items-center gap-4">
                        <span className="h-px w-16 bg-[#d8c9b7]" />
                        <span className="h-2 w-2 rotate-45 bg-[#b58b60]" />
                        <span className="h-px w-16 bg-[#d8c9b7]" />
                    </div>

                    <p className="menu-serif text-3xl italic text-[#a87c50]">
                        Afiyet olsun.
                    </p>

                    <span className="text-[9px] tracking-[0.3em] text-[#a38b76]">
                        CAFÉ LEYLA
                    </span>

                </div>
            </section>

            {/* Product modal */}
            {selectedProduct && (
                <ProductModal
                    product={selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                />
            )}

        </div>
    );
}

export default MenuPage;
