import { useCart } from "../context/CartContext";
import EmptyCart from "../components/cart/EmptyCart";
import CartList from "../components/cart/CartList";
import CartSummary from "../components/cart/CartSummary";
import { getTotalItems, getTotalPrice } from "../utils/cartUtils";

function CheckoutPage() {
    const { state } = useCart();
    const { cart } = state;

    const totalItems = getTotalItems(cart);
    const totalPrice = getTotalPrice(cart);

    if (cart.length === 0) {
        return <EmptyCart />;
    }

    return (
        <main className="mx-auto min-h-screen max-w-7xl px-5 py-12 sm:px-8">
            {/* Page Heading */}
            <div className="mb-10">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B77D8B]">
                    NOVA Collection
                </p>

                <h1 className="mt-2 text-3xl font-medium text-[#292326]">
                    Shopping Cart
                </h1>

                <p className="mt-2 text-sm text-[#766B70]">
                    {totalItems} items in your cart
                </p>
            </div>

            {/* Cart Content */}
            <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
                <CartList cart={cart} />

                <CartSummary totalItems={totalItems} totalPrice={totalPrice} />
            </div>
        </main>
    );
}

export default CheckoutPage;
