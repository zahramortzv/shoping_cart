import { Link, useParams } from "react-router-dom";
import { useProducts, useLoading } from "../context/ProductContext";

import Loader from "../components/common/Loader";
import ProductGallery from "../components/products/ProductGallery";
import ProductInfo from "../components/products/ProductInfo";
import RelatedProducts from "../components/products/RelatedProducts";

function ProductDetailsPage() {
    const { id } = useParams();

    const products = useProducts();
    const loading = useLoading();

    if (loading) {
        return <Loader />;
    }

    const product = products.find((item) => item.id === Number(id));

    if (!product) {
        return (
            <main className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
                <h1 className="text-2xl font-medium text-[#292326]">
                    Product Not Found
                </h1>

                <p className="mt-3 text-sm text-[#766B70]">
                    Sorry, we couldn't find the product you're looking for.
                </p>

                <Link
                    to="/products"
                    className="mt-7 rounded-lg bg-[#292326] px-8 py-3 text-sm font-medium text-white transition hover:bg-[#B77D8B]"
                >
                    Explore Products
                </Link>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-white">
            {/* Breadcrumb */}
            <div className="mx-auto max-w-7xl px-5 pt-8 sm:px-8">
                <nav className="flex items-center gap-2 text-xs text-[#A18E94]">
                    <Link to="/" className="hover:text-[#B77D8B]">
                        Home
                    </Link>

                    <span>/</span>

                    <Link to="/products" className="hover:text-[#B77D8B]">
                        Shop
                    </Link>

                    <span>/</span>

                    <span className="capitalize text-[#292326]">
                        {product.title}
                    </span>
                </nav>
            </div>

            {/* Product Details */}
            <section className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-10 md:grid-cols-2 md:gap-16 sm:px-8">
                <ProductGallery
                    images={
                        product.images?.length
                            ? product.images
                            : [product.thumbnail]
                    }
                    title={product.title}
                />

                <ProductInfo product={product} />
            </section>

            {/* Related Products */}
            <RelatedProducts products={products} currentProduct={product} />
        </main>
    );
}

export default ProductDetailsPage;
