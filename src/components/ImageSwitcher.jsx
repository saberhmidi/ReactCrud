import { useState } from 'react';
import './Style.css'

export default function ImageSwitcher() {
  const images = [ "https://loremflickr.com/380/322/","https://loremflickr.com/380/325/","https://loremflickr.com/380/326/"];

  const [index, setIndex] = useState(0);

  const handleImageSwitcher = () => {
    setIndex((index + 1) % images.length);
  };

  return (
    <>
      <h3>Image Switcher :</h3>
      <img src={images[index]}/>
      <br/>
      <button onClick={handleImageSwitcher}>Change image</button>
    </>
  );
}
