import { Link } from 'react-router-dom';

export default function ProductCard({ product, imageHeight = 'h-[427px]' }) {
  const { id, image, title, department, oldPrice, price, colors } = product;

  return (
    <Link to={`/product/${id}`} className="flex flex-col w-full max-w-[348px] md:w-[239px] bg-white group">
      <div className={`w-full ${imageHeight} overflow-hidden`}>
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-col items-center gap-2.5 px-6 pt-6 pb-9 text-center">
        <h5 className="text-base font-bold text-dark">{title}</h5>
        <p className="text-sm font-bold text-muted">{department}</p>

        <div className="flex gap-1.5 px-1 py-1 text-base font-bold">
          {oldPrice && <span className="text-soft">${oldPrice.toFixed(2)}</span>}
          <span className="text-secondary">${price.toFixed(2)}</span>
        </div>

        {colors && (
          <div className="flex gap-1.5">
            {colors.map((color) => (
              <span key={color} className={`w-4 h-4 rounded-full ${color}`}></span>
            ))}

        </div>
        )}
      </div>
    </Link>
  );
}