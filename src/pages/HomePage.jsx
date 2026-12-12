import { Link } from "react-router-dom";
import { useCategories, useProducts } from "../context/ProductContext";
import Hero from "../components/home/Hearo";
import CategorySection from "../components/home/CategorySection";
import FeaturedProducts from "../components/home/FeaturedProducts";
import PromoBanner from "../components/home/PromoBanner";
import Loader from "../components/common/Loader";
import { useLoading } from "../context/ProductContext";

function HomePage() {
    const products = useProducts();
    const categories = useCategories();
    const featuredProducts = products.slice(0, 4);
    const loading = useLoading();

    if (loading) {
        return <Loader />;
    }

    return (
        <main className="bg-white text-[#292326]">
            <Hero />
            <CategorySection categories={categories} />
            <FeaturedProducts products={featuredProducts} />
            <PromoBanner />
        </main>
    );
}

export default HomePage;
