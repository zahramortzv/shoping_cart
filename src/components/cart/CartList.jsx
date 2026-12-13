import { Link } from "react-router-dom";
import CartItem from "./CartItem";

function CartList({ cart }) {
    return (
        <section className="space-y-5">
            {cart.map((product) => (
                <CartItem key={product.id} product={product} />
            ))}

            <Link
                to="/products"
                className="inline-block pt-3 text-sm font-medium text-[#B77D8B] hover:underline"
            >
                ← Continue Shopping
            </Link>
        </section>
    );
}

export default CartList;
