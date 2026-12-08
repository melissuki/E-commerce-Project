import { Link } from 'react-router-dom';
import menImg from '../assets/editors-pick/men.jpg';
import womenImg from '../assets/editors-pick/women.jpg';
import accessoriesImg from '../assets/editors-pick/accessories.jpg';
import kidsImg from '../assets/editors-pick/kids.jpg';

function CategoryCard({ image, label, className }) {
  return (
    <Link to="/shop" className={`relative flex overflow-hidden ${className}`}>
      <img
        src={image}
        alt={label}
        className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
      />
      <span className="absolute bottom-6 left-6 bg-white text-dark text-base font-bold px-6 py-3">
        {label}
      </span>
    </Link>
  );
}

export default function EditorsPick() {
  return (
    <section className="flex justify-center bg-light">
      <div className="flex flex-col items-center gap-12 w-full max-w-5xl px-10 py-20">
        <div className="flex flex-col items-center gap-3 text-center">
          <h3 className="text-2xl font-bold text-dark">EDITOR&apos;S PICK</h3>
          <p className="text-sm text-muted">Problems trying to resolve the conflict between</p>
        </div>

        <div className="flex flex-col md:flex-row gap-8 w-full">
          <CategoryCard image={menImg} label="MEN" className="h-[500px] md:flex-[2]" />
          <CategoryCard image={womenImg} label="WOMEN" className="h-[500px] md:flex-1" />

          <div className="flex flex-col gap-8 md:flex-1 md:h-[500px]">
            <CategoryCard image={accessoriesImg} label="ACCESSORIES" className="h-[242px] md:h-auto md:flex-1" />
            <CategoryCard image={kidsImg} label="KIDS" className="h-[242px] md:h-auto md:flex-1" />
          </div>
        </div>
      </div>
    </section>
  );
}