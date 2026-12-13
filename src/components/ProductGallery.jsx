import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function ProductGallery({ images, title }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const showPrevious = () => {
    setActiveIndex(activeIndex === 0 ? images.length - 1 : activeIndex - 1);
  };

  const showNext = () => {
    setActiveIndex(activeIndex === images.length - 1 ? 0 : activeIndex + 1);
  };

  return (
    <div className="flex flex-col gap-5 w-full md:w-[506px]">
      <div className="relative w-full h-[450px] overflow-hidden rounded">
        <img src={images[activeIndex]} alt={title} className="w-full h-full object-cover" />

        <button
          onClick={showPrevious}
          aria-label="Önceki görsel"
          className="absolute left-4 top-1/2 -translate-y-1/2 text-white drop-shadow-lg"
        >
          <ChevronLeft size={48} />
        </button>
        <button
          onClick={showNext}
          aria-label="Sonraki görsel"
          className="absolute right-4 top-1/2 -translate-y-1/2 text-white drop-shadow-lg"
        >
          <ChevronRight size={48} />
        </button>
      </div>

      <div className="flex gap-5">
        {images.map((image, index) => (
          <button
            key={image}
            onClick={() => setActiveIndex(index)}
            className={`w-[100px] h-[75px] overflow-hidden ${index === activeIndex ? '' : 'opacity-50'}`}
          >
            <img src={image} alt={`${title} ${index + 1}`} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}