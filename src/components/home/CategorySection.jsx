import { Link } from "react-router-dom";

function CategorySection({ categories }) {
    const categoryImages = {
        beauty: "/images/makeup-brushes.png",
        fragrances: "/images/perfume.png",
        "mens-watches": "/images/gold-watch.png",
        "womens-bags": "/images/handbag.png",
        "womens-jewellery": "/images/necklace.png",
        sunglasses: "/images/sunglasses.png",
        "skin-care": "/images/skincare-set.png",
    };

    const visibleCategories = categories.filter(
        (category) => categoryImages[category.slug],
    );

    return (
        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
            <div className="mb-9 flex items-end justify-between">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B77D8B]">
                        Explore
                    </p>

                    <h2 className="mt-2 text-3xl font-medium">
                        Shop by category
                    </h2>
                </div>

                <Link
                    to="/products"
                    className="hidden text-sm font-medium text-[#8F6873] transition hover:text-[#292326] sm:block"
                >
                    View all →
                </Link>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {visibleCategories.map((category) => (
                    <Link
                        key={category.slug}
                        to={`/products?category=${category.slug}`}
                        className="group relative h-72 overflow-hidden rounded-2xl bg-[#FDF4F5]"
                    >
                        <img
                            src={categoryImages[category.slug]}
                            alt={category.name}
                            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                        <div className="absolute bottom-6 left-6 text-white">
                            <h3 className="text-2xl font-medium">
                                {category.name}
                            </h3>

                            <span className="mt-2 inline-block text-sm">
                                Discover more →
                            </span>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}

export default CategorySection;
