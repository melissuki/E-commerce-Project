import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import slider1 from '../assets/hero/slider-1.jpg';


const slides = [
  {
    id: 1,
    image: slider1,
    season: 'SUMMER 2020',
    title: 'NEW COLLECTION',
    text: 'We know how large objects will act, but things on a small scale.',
  },
  {
    id: 2,
    image: slider1,
    season: 'WINTER 2020',
    title: 'BIG SALE',
    text: 'Problems trying to resolve the conflict between the two major realms.',
  },
];

export default function HeroSlider(){
  return (
    
    <section className="w-full">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 6000 }}
        loop
        style={{
          '--swiper-navigation-color': '#ffffff',
          '--swiper-pagination-color': '#ffffff',
        }}
      >

        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative flex items-center w-full h-[640px] md:h-[716px] overflow-hidden">
              <img
                src={slide.image}
                alt={slide.title}
                className="absolute inset-0 w-full h-full object-cover object-[70%_center]"
              />

              <div className="relative flex flex-col items-center md:items-start gap-8 w-full max-w-6xl mx-auto px-10 md:px-20 text-center md:text-left text-white">
                <h5 className="text-base font-bold">{slide.season}</h5>
                <h1 className="text-4xl md:text-6xl font-bold max-w-md">{slide.title}</h1>
                <p className="text-xl max-w-sm">{slide.text}</p>
                <Link
                  to="/shop"
                  className='bg-success hover:bg-secondary transition-colors duration-300 text-white text-2xl font-bold px-10 py-4 rounded'
                >
                SHOP NOW
                </Link>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      </section>
  );
}
