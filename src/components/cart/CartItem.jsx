import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

function CartItem({ product }) {
    const { dispatch } = useCart();

    const decreaseQuantity = () => {
        dispatch({
            type: "DECREASE_QUANTITY",
            payload: product.id,
        });
    };

    const increaseQuantity = () => {
        dispatch({
            type: "INCREASE_QUANTITY",
            payload: product.id,
        });
    };

    const removeProduct = () => {
        dispatch({
            type: "REMOVE_FROM_CART",
            payload: product.id,
        });
    };

    return (
        <article className="flex gap-4 border-b border-[#EDE5E6] pb-5 sm:gap-6">
            {/* Product Image */}
            <Link
                to={`/products/${product.id}`}
                className="h-28 w-24 shrink-0 overflow-hidden rounded-lg bg-[#FDF4F5] sm:h-36 sm:w-32"
            >
                <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="h-full w-full object-contain p-2"
                />
            </Link>

            {/* Product Details */}
            <div className="flex min-w-0 flex-1 flex-col justify-between">
                <div>
                    <p className="text-xs capitalize text-[#A18E94]">
                        {product.category}
                    </p>

                    <Link
                        to={`/products/${product.id}`}
                        className="mt-1 inline-block text-sm font-medium text-[#292326] hover:text-[#B77D8B] sm:text-base"
                    >
                        {product.title}
                    </Link>

                    <p className="mt-2 text-sm font-semibold text-[#292326]">
                        ${product.price.toFixed(2)}
                    </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3 rounded-lg border border-[#EDE5E6] px-3 py-2">
                        <button
                            type="button"
                            onClick={decreaseQuantity}
                            aria-label="Decrease quantity"
                            className="text-[#766B70] transition hover:text-[#B77D8B]"
                        >
                            −
                        </button>

                        <span className="min-w-4 text-center text-sm">
                            {product.quantity}
                        </span>

                        <button
                            type="button"
                            onClick={increaseQuantity}
                            aria-label="Increase quantity"
                            className="text-[#766B70] transition hover:text-[#B77D8B]"
                        >
                            +
                        </button>
                    </div>

                    {/* Remove Button */}
                    <button
                        type="button"
                        onClick={removeProduct}
                        className="text-xs text-[#A18E94] transition hover:text-red-500"
                    >
                        Remove
                    </button>
                </div>
            </div>

            {/* Item Total */}
            <div className="hidden text-right sm:block">
                <p className="text-sm font-semibold text-[#292326]">
                    ${(product.price * product.quantity).toFixed(2)}
                </p>
            </div>
        </article>
    );
}

export default CartItem;
