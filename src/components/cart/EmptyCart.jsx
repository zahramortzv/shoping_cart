import { Link } from "react-router-dom";

function EmptyCart() {
    return (
        <main className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#FDF4F5] text-[#B77D8B]">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="M6 7h12l1 14H5L6 7Z" />
                    <path d="M9 7a3 3 0 0 1 6 0" />
                </svg>
            </div>

            <h1 className="text-2xl font-medium text-[#292326]">
                Your cart is empty
            </h1>

            <p className="mt-2 text-sm text-[#766B70]">
                Looks like you haven't added anything to your cart yet.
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

export default EmptyCart;
