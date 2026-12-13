import { Link, useParams } from 'react-router-dom';
import { ChevronRight, Star, Heart, ShoppingCart, Eye } from 'lucide-react';
import { allProducts } from '../data/products';
import ProductGallery from '../components/ProductGallery';
import ProductTabs from '../components/ProductTabs';
import RelatedProducts from '../components/RelatedProducts';
import Clients from '../components/Clients';

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = allProducts.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <div className="flex flex-col items-center gap-6 py-32">
        <h2 className="text-2xl font-bold text-dark"> Ürün bulunamadı </h2>
        <Link to="/shop" className="text-primary font-bold">
          Shop sayfasına dön
        </Link>
      </div>
    );
  }

  const galleryImages = [product.image, allProducts[0].image, allProducts[9].image];

  return (
    <div className="flex flex-col">
      <section className="flex justify-center bg-light">
        <div className="flex flex-col w-full max-w-6xl px-10 pb-12">
          
          <nav className="flex justify-center md:justify-start items-center gap-4 py-6 text-sm font-bold">
            <Link to="/" className="text-dark hover:text-primary">
              Home
            </Link>
            <ChevronRight size={16} className="text-soft" />
            <Link to="/shop" className="text-soft hover:text-primary">
              Shop
            </Link>
          </nav>

          <div className="flex flex-col md:flex-row gap-8 md:gap-14">
            <ProductGallery images={galleryImages} title={product.title} />

            
            <div className="flex flex-col gap-4 md:flex-1 pt-3">
              <h4 className="text-xl text-dark">{product.title}</h4>

              <div className="flex items-center gap-2">
                <div className="flex gap-1 text-[#F3CD03]">
                  {[1, 2, 3, 4, 5].map((starNumber) => (
                    <Star key={starNumber} size={22} fill={starNumber <= 4 ? 'currentColor' : 'none'} />
                  ))}
                </div>
                <span className="text-sm font-bold text-muted">10 Reviews</span>
              </div>

              <h3 className="text-2xl font-bold text-dark">${product.price.toFixed(2)}</h3>

              <p className="text-sm font-bold text-muted">
                Availability : <span className="text-primary">In Stock</span>
              </p>

              <p className="text-sm text-muted max-w-md pt-6">
                Met minim Mollie non desert Alamo est sit cliquey dolor do met sent. RELIT official consequent door
                ENIM RELIT Mollie. Excitation venial consequent sent nostrum met.
              </p>

              <hr className="border-soft my-4 max-w-md" />

              <div className="flex gap-2.5">
                {product.colors.map((color) => (
                  <span key={color} className={`w-[30px] h-[30px] rounded-full ${color}`}></span>
                ))}
              </div>

              <div className="flex items-center gap-2.5 pt-12">
                <button className="bg-primary text-white text-sm font-bold px-5 py-2.5 rounded">Select Options</button>
                {[Heart, ShoppingCart, Eye].map((Icon, index) => (
                  <button
                    key={index}
                    className="flex items-center justify-center w-10 h-10 bg-white border border-[#E8E8E8] rounded-full text-dark"
                  >
                    <Icon size={20} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProductTabs />
      <RelatedProducts />
      <Clients />
    </div>
  );
}