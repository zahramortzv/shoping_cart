import { createContext, useContext, useEffect, useReducer } from "react";
import cartReducer, { initialState } from "../components/reducers/CartReducer";

const CartContext = createContext(null);

function CartProvider({ children }) {
    const [state, dispatch] = useReducer(
        cartReducer,
        initialState,
        (initial) => {
            try {
                const savedCart = localStorage.getItem("nova-cart");

                return savedCart
                    ? { ...initial, cart: JSON.parse(savedCart) }
                    : initial;
            } catch {
                return initial;
            }
        },
    );

    useEffect(() => {
        localStorage.setItem("nova-cart", JSON.stringify(state.cart));
    }, [state.cart]);

    return (
        <CartContext.Provider value={{ state, dispatch }}>
            {children}
        </CartContext.Provider>
    );
}

function useCart() {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error("useCart must be used within CartProvider");
    }

    return context;
}

export default CartProvider;
export { useCart };
