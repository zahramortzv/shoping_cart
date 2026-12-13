import { Link } from "react-router-dom";

function CartSummary({ totalItems, totalPrice }) {
    return (
        <aside className="h-fit rounded-xl bg-[#FDF4F5] p-6">
            <h2 className="text-lg font-medium text-[#292326]">
                Order Summary
            </h2>

            <div className="mt-6 space-y-4">
                <div className="flex justify-between text-sm text-[#766B70]">
                    <span>Subtotal ({totalItems} items)</span>
                    <span>${totalPrice.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-sm text-[#766B70]">
                    <span>Shipping</span>
                    <span>Free</span>
                </div>

                <div className="border-t border-[#EDE5E6] pt-4">
                    <div className="flex justify-between text-base font-semibold text-[#292326]">
                        <span>Total</span>
                        <span>${totalPrice.toFixed(2)}</span>
                    </div>
                </div>
            </div>

            <Link
                to="/checkout"
                className="mt-7 block w-full rounded-lg bg-[#292326] px-5 py-3.5 text-center text-sm font-medium text-white transition hover:bg-[#B77D8B]"
            >
                Proceed to Checkout
            </Link>

            <p className="mt-4 text-center text-xs text-[#A18E94]">
                Shipping calculated at checkout.
            </p>
        </aside>
    );
}

export default CartSummary;
