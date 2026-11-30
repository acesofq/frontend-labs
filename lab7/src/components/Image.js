import React, { useState } from "react";

const IMAGE_SRC =
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Skyline_of_Sumy_%28cropped%29.jpg/1280px-Skyline_of_Sumy_%28cropped%29.jpg?utm_source=uk.wikipedia.org&utm_campaign=index&utm_content=thumbnail";

function Image() {
    const [images, setImages] = useState([{ id: 1, width: 600 }]);

    const handleAdd = () => {
        setImages((prev) => [...prev, { id: Date.now(), width: 600 }]);
    };

    const handleZoomIn = () => {
        setImages((prev) => {
            if (prev.length === 0) return prev;
            const updated = [...prev];
            const lastIndex = updated.length - 1;
            updated[lastIndex] = {
                ...updated[lastIndex],
                width: updated[lastIndex].width + 50
            };
            return updated;
        });
    };

    const handleZoomOut = () => {
        setImages((prev) => {
            if (prev.length === 0) return prev;
            const updated = [...prev];
            const lastIndex = updated.length - 1;
            if (updated[lastIndex].width <= 100) return prev;
            updated[lastIndex] = {
                ...updated[lastIndex],
                width: updated[lastIndex].width - 50
            };
            return updated;
        });
    };

    const handleRemove = () => {
        setImages((prev) => prev.slice(0, -1));
    };

    return (
        <div className="image-section">
            <div className="image-container">
                {images.map((item) => (
                    <a
                        key={item.id}
                        href="https://smr.gov.ua/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <img
                            src={IMAGE_SRC}
                            alt="Місто Суми"
                            style={{ width: `${item.width}px` }}
                        />
                    </a>
                ))}
            </div>

            <div className="controls">
                <button type="button" onClick={handleAdd}>
                    Додати
                </button>
                <button type="button" onClick={handleZoomIn}>
                    Збільшити
                </button>
                <button type="button" onClick={handleZoomOut}>
                    Зменшити
                </button>
                <button type="button" onClick={handleRemove}>
                    Видалити
                </button>
            </div>
        </div>
    );
}

export default Image;