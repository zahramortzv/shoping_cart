import { Link, useSearchParams } from "react-router-dom";
import { useProducts, useLoading } from "../context/ProductContext";
import Loader from "../components/common/Loader";
import ShopProductCard from "../components/products/ShopProductCard";

function ProductsPage() {
    const products = useProducts();
    const loading = useLoading();
    const [searchParams] = useSearchParams();

    const searchQuery = searchParams.get("search")?.trim().toLowerCase() || "";

    const categoryQuery =
        searchParams.get("category")?.trim().toLowerCase() || "";

    const filteredProducts = products.filter((product) => {
        const matchesSearch =
            !searchQuery ||
            product.title.toLowerCase().includes(searchQuery) ||
            product.category.toLowerCase().includes(searchQuery) ||
            product.brand?.toLowerCase().includes(searchQuery);

        const matchesCategory =
            !categoryQuery || product.category.toLowerCase() === categoryQuery;

        return matchesSearch && matchesCategory;
    });


    if (loading) {
        return <Loader />;
    }

    const pageTitle = searchQuery
        ? "Search Results"
        : categoryQuery
          ? categoryQuery.charAt(0).toUpperCase() + categoryQuery.slice(1)
          : "All Products";

    return (
        <main className="mx-auto min-h-screen max-w-7xl px-5 py-10 sm:px-8">
            {/* Page Heading */}
            <div className="mb-8">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B77D8B]">
                    NOVA Collection
                </p>

                <h1 className="mt-2 text-3xl font-medium text-[#292326]">
                    {pageTitle}
                </h1>

                {searchQuery && (
                    <p className="mt-2 text-sm text-[#766B70]">
                        Results for "{searchQuery}"
                    </p>
                )}

                <p className="mt-2 text-xs text-[#A18E94]">
                    {filteredProducts.length} products
                </p>

                {(searchQuery || categoryQuery) && (
                    <Link
                        to="/products"
                        className="mt-3 inline-block text-sm text-[#B77D8B] hover:underline"
                    >
                        Clear filters
                    </Link>
                )}
            </div>

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4 xl:grid-cols-5">
                    {filteredProducts.map((product) => (
                        <ShopProductCard
                            key={product.id}
                            product={product}
                        />
                    ))}
                </div>
            ) : (
                <div className="py-20 text-center">
                    <h2 className="text-xl font-medium text-[#292326]">
                        No products found
                    </h2>

                    <p className="mt-2 text-sm text-[#766B70]">
                        Try another category or search keyword.
                    </p>

                    <Link
                        to="/products"
                        className="mt-5 inline-block text-sm font-medium text-[#B77D8B] hover:underline"
                    >
                        View all products
                    </Link>
                </div>
            )}
        </main>
    );
}

export default ProductsPage;
