import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import SearchBar from "./SearchBar";
import { useCart } from "../../context/CartContext";

function Header() {
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const { state } = useCart();

    const totalItems = state.cart.reduce(
        (total, product) => total + product.quantity,
        0,
    );

    return (
        <header className="sticky top-0 z-50 border-b border-[#EDE5E6] bg-white/95 backdrop-blur">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
                {/* Logo */}
                <Link
                    to="/"
                    className="text-2xl font-semibold tracking-[0.2em] text-[#292326]"
                >
                    NOVA
                </Link>

                {/* Navigation */}
                <nav className="hidden items-center gap-8 md:flex">
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            `text-sm transition ${
                                isActive
                                    ? "font-semibold text-[#B77D8B]"
                                    : "text-[#766B70] hover:text-[#292326]"
                            }`
                        }
                    >
                        Home
                    </NavLink>

                    <NavLink
                        to="/products"
                        className={({ isActive }) =>
                            `text-sm transition ${
                                isActive
                                    ? "font-semibold text-[#B77D8B]"
                                    : "text-[#766B70] hover:text-[#292326]"
                            }`
                        }
                    >
                        Shop
                    </NavLink>
                </nav>

                {/* Actions */}
                <div className="flex items-center gap-5">
                    <button
                        type="button"
                        aria-label="Search"
                        onClick={() => setIsSearchOpen((prev) => !prev)}
                        className="text-[#292326] transition hover:text-[#B77D8B]"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="21"
                            height="21"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <circle cx="11" cy="11" r="8" />
                            <path d="m21 21-4.35-4.35" />
                        </svg>
                    </button>

                    <Link
                        to="/cart"
                        aria-label={`Shopping cart with ${totalItems} items`}
                        className="relative flex items-center justify-center"
                    >
                        {/* Cart Icon */}
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="22"
                            height="22"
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

                        {/* Cart Counter */}
                        {totalItems > 0 && (
                            <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#B77D8B] px-1 text-[10px] font-medium text-white">
                                {totalItems}
                            </span>
                        )}
                    </Link>
                </div>
            </div>
            {isSearchOpen && (
                <SearchBar onSearch={() => setIsSearchOpen(false)} />
            )}
        </header>
    );
}

export default Header;
