import { Route, Routes } from "react-router-dom";
import "./App.css";

//Components
import ProductsPage from "./pages/ProductsPage";
import HomePage from "./pages/HomePage";
import DetailsPage from "./pages/DetailsPage";
import CheckoutPage from "./pages/CheckoutPage";
import NotFoundPage from "./pages/NotFoundPage";
import Header from "./components/layout/Header";

//Context
import ProductsProvider from "./context/ProductContext";

function App() {
    return (
        <ProductsProvider>
            <Header />
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/products" element={<ProductsPage />} />
                <Route path="/products/:id" element={<DetailsPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </ProductsProvider>
    );
}

export default App;
