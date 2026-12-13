import { Route, Routes } from "react-router-dom";
import "./App.css";

//Components
import ProductsPage from "./pages/ProductsPage";
import HomePage from "./pages/HomePage";
import ProductDetailsPage from "./pages/DetailsPage";
import CheckoutPage from "./pages/CheckoutPage";
import NotFoundPage from "./pages/NotFoundPage";
import Header from "./components/layout/Header";

//Context
import ProductsProvider from "./context/ProductContext";
import CartProvider from "./context/CartContext";

function App() {
    return (
        <CartProvider>
            <ProductsProvider>
                <Header />
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/products" element={<ProductsPage />} />
                    <Route
                        path="/products/:id"
                        element={<ProductDetailsPage />}
                    />
                    <Route path="/cart" element={<CheckoutPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                </Routes>
            </ProductsProvider>
        </CartProvider>
    );
}

export default App;
