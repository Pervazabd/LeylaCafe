
import { useMemo, useState } from "react";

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

    const currentCategory = categories.find(
        (category) => category.id === activeCategory
    );

    // Change category
    const handleCategoryChange = (category) => {
        if (category === activeCategory) return;

        setActiveCategory(category);
        setActiveSubcategory("Tümü");
        setSearch("");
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
        <main className="min-h-screen bg-[#f5f2eb] text-[#35241c]">

            {/* Header */}
            <MenuHeader />

            {/* Sticky category navigation */}
            <MenuCategories
                activeCategory={activeCategory}
                activeSubcategory={activeSubcategory}
                search={search}
                onCategoryChange={handleCategoryChange}
                onSubcategoryChange={setActiveSubcategory}
                onSearchChange={setSearch}
            />

            {/* Menu content */}
            <section className="mx-auto max-w-[1320px] px-4 pb-20 pt-10 md:px-8 md:pt-14">

                {/* Section heading */}
                <div className="mb-8 flex items-end gap-4 md:mb-10">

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
                        className="mb-1 ml-auto shrink-0 text-xs text-[#9c8773]"
                    >
                        {filteredProducts.length} ürün
                    </span>

                </div>

                {/* Product grid */}
                {filteredProducts.length > 0 ? (
                    <div
                        key={`${activeCategory}-${activeSubcategory}`}
                        className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:gap-7"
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

        </main>
    );
}

export default MenuPage;
