import { Link } from "react-router-dom";

function PromoBanner() {
    return (
        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
            <div className="flex flex-col items-center justify-between gap-8 rounded-3xl bg-[#F6DDE3] px-8 py-14 text-center sm:px-14 lg:flex-row lg:text-left">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#986B77]">
                        A little something special
                    </p>

                    <h2 className="mt-3 text-3xl font-medium sm:text-4xl">
                        Find your everyday essentials.
                    </h2>

                    <p className="mt-4 text-sm text-[#76636A]">
                        Simple choices. Timeless beauty. Just for you.
                    </p>
                </div>

                <Link
                    to="/products"
                    className="shrink-0 rounded-full bg-[#292326] px-9 py-4 text-sm font-medium text-white transition hover:bg-[#B77D8B]"
                >
                    Shop Now →
                </Link>
            </div>
        </section>
    );
}

export default PromoBanner;
