import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/config";

const ProductContext = createContext();

function ProductsProvider({ children }) {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [productsResponse, categoriesResponse] =
                    await Promise.all([
                        api.get("/products?limit=0"),
                        api.get("/products/categories"),
                    ]);

                setProducts(productsResponse.products);
                setCategories(categoriesResponse);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    return (
        <ProductContext.Provider value={{ products, categories, loading }}>
            {children}
        </ProductContext.Provider>
    );
}

const useProducts = () => {
    const { products } = useContext(ProductContext);
    return products;
};

const useCategories = () => {
    const { categories } = useContext(ProductContext);
    return categories;
};

const useLoading = () => {
    const { loading } = useContext(ProductContext);
    return loading;
};

export default ProductsProvider;
export { useProducts, useCategories, useLoading };
