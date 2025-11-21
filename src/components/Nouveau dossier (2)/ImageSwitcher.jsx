// FirstApp/app/src/components/ImageSwitcher.jsx
import { useState } from "react";

export default function ImageSwitcher() {
    const image1 = "https://loremflickr.com/380/320/tunisia";
    const image2 = "https://loremflickr.com/380/320/greece";
    const image3 = "https://loremflickr.com/380/320/egypt";

    const images = [image1, image2, image3];

    
    const [currentIndex, setCurrentIndex] = useState(0);

    const handleClick = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    };


    return (
        <div>
            <img src={images[currentIndex]}  />
            <p>Image {currentIndex + 1} sur {images.length}</p>
            <button onClick={handleClick}>Changer l'image</button>
        </div>
    );
}