import ProductCard from "./ProductCard";

function RelatedProducts({ products, currentProduct }) {
    const relatedProducts = products
        .filter(
            (product) =>
                product.category === currentProduct.category &&
                product.id !== currentProduct.id,
        )
        .slice(0, 4);

    if (relatedProducts.length === 0) return null;

    return (
        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
            <div className="mb-9">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B77D8B]">
                    You May Also Like
                </p>

                <h2 className="mt-2 text-3xl font-medium text-[#292326]">
                    Related Products
                </h2>
            </div>

            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
                {relatedProducts.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        image={product.thumbnail}
                    />
                ))}
            </div>
        </section>
    );
}

export default RelatedProducts;
