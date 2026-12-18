import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import vitaClassic from '../assets/banners/vita-classic.png';

const slides = [
  { id: 1, title: 'Vita Classic Product', price: 16.48 },
  { id: 2, title: 'Vita Sport Product', price: 24.99 },
];

export default function ProductSlider() {
  return (
    <section className="w-full bg-secondary">
      <Swiper
        modules={[Navigation, Pagination]}
        navigation
        pagination={{ clickable: true }}
        loop
        style={{
          '--swiper-navigation-color': '#ffffff',
          '--swiper-pagination-color': '#ffffff',
        }}
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="flex flex-col md:flex-row md:justify-between items-center gap-10 w-full max-w-6xl mx-auto px-10 md:px-20 pt-28 md:pt-24 text-white">
              <div className="flex flex-col items-center md:items-start gap-8 text-center md:text-left md:pb-24">
                <h5 className="text-xl">SUMMER 2020</h5>
                <h2 className="text-4xl md:text-6xl font-bold max-w-md">{slide.title}</h2>
                <p className="text-sm max-w-xs">
                  Alışverişin en doğru adresi...
                </p>
                <div className="flex flex-col md:flex-row items-center gap-8">
                  <span className="text-2xl font-bold">${slide.price.toFixed(2)}</span>
                  <Link
                    to="/shop"
                    className="bg-success hover:bg-white hover:text-secondary transition-colors duration-300 text-sm font-bold px-10 py-4 rounded"
                  >
                    ADD TO CART
                  </Link>
                </div>
              </div>

              <img src={vitaClassic} alt={slide.title} className="w-full max-w-[443px] self-end" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}