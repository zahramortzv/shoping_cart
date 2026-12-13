import { useState } from "react";

function ProductGallery({ images, title }) {
    const [activeImage, setActiveImage] = useState(images[0]);

    return (
        <div className="flex flex-col gap-4">
            {/* Main Image */}
            <div className="aspect-square overflow-hidden rounded-2xl bg-[#FDF4F5]">
                <img
                    src={activeImage}
                    alt={title}
                    className="h-full w-full object-contain p-8"
                />
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
                <div className="flex flex-wrap gap-3">
                    {images.map((image, index) => (
                        <button
                            key={`${image}-${index}`}
                            type="button"
                            onClick={() => setActiveImage(image)}
                            className={`h-20 w-20 overflow-hidden rounded-lg border transition ${
                                activeImage === image
                                    ? "border-[#B77D8B]"
                                    : "border-[#EDE5E6]"
                            }`}
                            aria-label={`View image ${index + 1}`}
                        >
                            <img
                                src={image}
                                alt={`${title} ${index + 1}`}
                                className="h-full w-full object-contain p-2"
                            />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

export default ProductGallery;
