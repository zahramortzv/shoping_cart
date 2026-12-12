import { Link } from "react-router-dom";
import ProductCard from "../products/ProductCard";

function FeaturedProducts({ products }) {
    const productImages = [
        "/images/serum.png",
        "/images/perfume.png",
        "/images/gold-watch.png",
        "/images/beauty-cream.png",
    ];

    return (
        <section className="bg-[#FDF8F8] py-16">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
                <div className="mb-10 flex items-end justify-between">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B77D8B]">
                            Handpicked for you
                        </p>

                        <h2 className="mt-2 text-3xl font-medium">
                            Featured products
                        </h2>
                    </div>

                    <Link
                        to="/products"
                        className="text-sm font-medium text-[#8F6873] transition hover:text-[#292326]"
                    >
                        View all →
                    </Link>
                </div>

                <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
                    {products.map((product, index) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            image={productImages[index]}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default FeaturedProducts;
