import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

function ShopProductCard({ product }) {
    const { dispatch } = useCart();

    const clickHandler = () => {
        dispatch({
            type: "ADD_TO_CART",
            payload: product,
        });
    };
    return (
        <article className="group min-w-0">
            {/* Product Image */}
            <Link to={`/products/${product.id}`}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#FDF4F5]">
                    <img
                        src={product.thumbnail}
                        alt={product.title}
                        loading="lazy"
                        className="h-full w-full object-contain p-4 transition duration-500 group-hover:scale-105"
                    />
                </div>
            </Link>

            {/* Product Information */}
            <div className="pt-3">
                <p className="text-xs capitalize text-[#A18E94]">
                    {product.category}
                </p>

                <Link to={`/products/${product.id}`}>
                    <h3 className="mt-1 line-clamp-2 min-h-10 text-sm font-medium text-[#292326] hover:text-[#B77D8B]">
                        {product.title}
                    </h3>
                </Link>

                <p className="mt-2 text-sm font-semibold text-[#292326]">
                    ${product.price.toFixed(2)}
                </p>
            </div>

            {/* Cart Actions */}
            <div className="mt-3">
                <button
                    onClick={clickHandler}
                    type="button"
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#292326] px-3 py-3 text-sm font-medium text-white transition hover:bg-[#B77D8B]"
                >
                    Add to Cart
                </button>
            </div>
        </article>
    );
}

export default ShopProductCard;
