import { Link } from "react-router-dom";

function Hero() {
    return (
        <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-16">
            <div className="relative grid min-h-[480px] overflow-hidden rounded-3xl bg-[#FDF4F5] md:grid-cols-2">
                <div className="flex flex-col justify-center px-8 py-14 sm:px-14 lg:px-20">
                    <span className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#B77D8B]">
                        Discover the NOVA collection
                    </span>

                    <h1 className="max-w-lg text-4xl font-light leading-tight sm:text-5xl lg:text-6xl">
                        Beauty in every
                        <span className="mt-2 block font-semibold">
                            little detail.
                        </span>
                    </h1>

                    <p className="mt-6 max-w-md text-sm leading-7 text-[#766B70] sm:text-base">
                        Discover thoughtfully selected essentials that bring
                        elegance and simplicity into your everyday life.
                    </p>

                    <Link
                        to="/products"
                        className="mt-9 inline-flex w-fit items-center gap-3 rounded-full bg-[#292326] px-8 py-4 text-sm font-medium text-white transition hover:bg-[#B77D8B]"
                    >
                        Explore Collection
                        <span aria-hidden="true">→</span>
                    </Link>
                </div>

                <div className="relative min-h-[300px] bg-[#F3E9EB] md:min-h-full">
                    <img
                        src="/images/hero-serum.png"
                        alt="NOVA beauty collection"
                        className="absolute inset-0 h-full w-full object-cover"
                    />
                </div>
            </div>
        </section>
    );
}

export default Hero;
