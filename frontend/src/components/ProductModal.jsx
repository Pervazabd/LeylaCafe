
import { useEffect, useRef } from "react";
import { formatPrice } from "../data/product.js";

function ProductModal({ product, onClose }) {
    const dialogRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;

        if (!dialog) return;

        if (!dialog.open) {
            dialog.showModal();
        }

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousOverflow;

            if (dialog.open) {
                dialog.close();
            }
        };
    }, []);

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby="product-modal-title"
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}
            onClick={(event) => {
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}
            className="menu-modal fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-32px)] max-w-[850px] overflow-y-auto rounded-2xl border-0 bg-transparent p-0 text-[#35241c]"
        >
            <div className="relative grid overflow-hidden rounded-2xl bg-[#fffcf7] md:grid-cols-2">

                {/* Close button */}
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Kapat"
                    className="absolute right-4 top-4 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#e7ded1] bg-[#fffcf7]/95 text-[#65432e] transition-all duration-300 hover:rotate-90 hover:bg-[#65432e] hover:text-white"
                >
                    <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                    >
                        <path d="m6 6 12 12M18 6 6 18" />
                    </svg>
                </button>

                {/* Image */}
                <div className="relative min-h-[230px] overflow-hidden bg-[#e8ded1] md:min-h-[440px]">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="absolute inset-0 h-full w-full object-cover"
                    />
                </div>

                {/* Product details */}
                <div className="flex flex-col justify-center p-7 md:p-10">

                    <span className="mb-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#a87c50]">
                        {product.subcategory}
                    </span>

                    <h2
                        id="product-modal-title"
                        className="menu-serif text-4xl font-medium leading-tight md:text-5xl"
                    >
                        {product.name}
                    </h2>

                    <span className="my-5 block h-px w-14 bg-[#b58b60]" />

                    <p className="text-sm leading-7 text-[#827263]">
                        {product.description}
                    </p>

                    {product.allergens?.length > 0 && (
                        <div className="mt-5 text-xs leading-relaxed text-[#827263]">
                            <strong>Alerjenler: </strong>
                            {product.allergens.join(", ")}
                        </div>
                    )}

                    <div className="mt-7 border-t border-[#e8ded1] pt-6">

                        <span className="menu-serif text-4xl font-semibold text-[#a87c50]">
                            {formatPrice(product.price)}
                        </span>

                        <button
                            type="button"
                            onClick={onClose}
                            className="mt-6 flex w-full cursor-pointer items-center justify-center rounded-xl bg-[#65432e] px-5 py-4 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#35241c]"
                        >
                            Menüye Dön
                        </button>

                    </div>
                </div>
            </div>
        </dialog>
    );
}

export default ProductModal;
