import { Link } from "react-router-dom";

function ProductCard({ product, image }) {
    return (
        <article className="group">
            <Link
                to={`/products/${product.id}`}
                className="relative block aspect-[3/4] overflow-hidden rounded-xl bg-[#F3E9EB]"
            >
                <img
                    src={image}
                    alt={product.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
            </Link>

            <div className="pt-4">
                <p className="text-xs capitalize text-[#A18E94]">
                    {product.category}
                </p>

                <h3 className="mt-1 text-sm font-medium sm:text-base">
                    {product.title}
                </h3>

                <p className="mt-2 text-sm font-semibold">
                    ${product.price.toFixed(2)}
                </p>
            </div>
        </article>
    );
}

export default ProductCard;
