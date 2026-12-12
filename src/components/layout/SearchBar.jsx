import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SearchBar({ onSearch }) {
    const [query, setQuery] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (event) => {
        event.preventDefault();

        const searchQuery = query.trim();

        if (!searchQuery) return;

        navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
        onSearch();
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="mx-auto flex max-w-7xl items-center gap-3 px-5 pb-5 sm:px-8"
        >
            <input
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search products, brands..."
                className="w-full border-b border-[#EDE5E6] bg-transparent py-3 text-sm outline-none placeholder:text-[#A18E94] focus:border-[#B77D8B]"
                autoFocus
            />

            <button
                type="submit"
                aria-label="Submit search"
                className="text-[#292326] transition hover:text-[#B77D8B]"
            >
                Search
            </button>
        </form>
    );
}

export default SearchBar;
