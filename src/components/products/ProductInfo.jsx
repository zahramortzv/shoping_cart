import { useCart } from "../../context/CartContext";

function ProductInfo({ product }) {
    const { dispatch } = useCart();

    const discountedPrice =
        product.price * (1 - product.discountPercentage / 100);

    const addToCart = () => {
        dispatch({
            type: "ADD_TO_CART",
            payload: product,
        });
    };

    return (
        <div className="flex flex-col justify-center">
            {/* Category */}
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B77D8B]">
                {product.category}
            </p>

            {/* Title */}
            <h1 className="mt-4 text-3xl font-medium leading-tight text-[#292326] sm:text-4xl">
                {product.title}
            </h1>

            {/* Brand */}
            {product.brand && (
                <p className="mt-3 text-sm text-[#A18E94]">
                    By {product.brand}
                </p>
            )}

            {/* Rating */}
            <div className="mt-5 flex items-center gap-2">
                <span className="text-[#B77D8B]">★</span>
                <span className="text-sm font-medium text-[#292326]">
                    {product.rating}
                </span>
                <span className="text-sm text-[#A18E94]">Product rating</span>
            </div>

            {/* Price */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
                <span className="text-2xl font-semibold text-[#292326]">
                    ${discountedPrice.toFixed(2)}
                </span>

                {product.discountPercentage > 0 && (
                    <>
                        <span className="text-base text-[#A18E94] line-through">
                            ${product.price.toFixed(2)}
                        </span>

                        <span className="rounded-full bg-[#F6DDE3] px-3 py-1 text-xs font-medium text-[#8D5968]">
                            {Math.round(product.discountPercentage)}% OFF
                        </span>
                    </>
                )}
            </div>

            {/* Description */}
            <div className="mt-8 border-t border-[#EDE5E6] pt-6">
                <h2 className="text-sm font-semibold text-[#292326]">
                    Product Description
                </h2>

                <p className="mt-3 text-sm leading-7 text-[#766B70]">
                    {product.description}
                </p>
            </div>

            {/* Availability */}
            <div className="mt-6 flex items-center gap-2">
                <span
                    className={`h-2 w-2 rounded-full ${
                        product.stock > 0 ? "bg-green-500" : "bg-red-500"
                    }`}
                />

                <span className="text-sm text-[#766B70]">
                    {product.stock > 0
                        ? `${product.stock} items available`
                        : "Out of stock"}
                </span>
            </div>

            {/* Add to Cart */}
            <button
                type="button"
                onClick={addToCart}
                disabled={product.stock <= 0}
                className="mt-8 w-full rounded-lg bg-[#292326] px-6 py-4 text-sm font-medium text-white transition hover:bg-[#B77D8B] disabled:cursor-not-allowed disabled:opacity-50"
            >
                {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
            </button>

            {/* Additional Information */}
            <div className="mt-6 flex flex-col gap-3 border-t border-[#EDE5E6] pt-6 text-xs text-[#A18E94]">
                <p>✓ Secure shopping experience</p>
                <p>✓ Carefully selected products</p>
                <p>✓ Premium NOVA collection</p>
            </div>
        </div>
    );
}

export default ProductInfo;
