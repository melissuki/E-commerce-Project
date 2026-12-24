import { useSelector } from 'react-redux';
import { LoaderCircle } from 'lucide-react';
import ProductCard from './ProductCard';
import Pagination from './Pagination';


const toCardProduct = (product) => ({
  id: product.id,
  image: product.images?.[0]?.url,
  title: product.name,
  department: product.description,
  price: product.price,
});

export default function ShopProducts({ page, onPageChange }) {
  const { productList, fetchState, total, limit } = useSelector((state) => state.product);


  return (
    <section className="flex justify-center bg-white">
      <div className="flex flex-col items-center gap-12 w-full max-w-6xl px-10 py-12">
        {fetchState === 'FETCHING' && (
          <div className='flex flex-col items-center gap-4 py-20 text-muted'>
            <LoaderCircle size={48} className='animate-spin text-primary'/>
            <p className='text-sm font-bold'>Ürünler yükleniyor...</p>

          </div>
        )}

        {fetchState === 'FAILED' && (
          <p className='py-20 text-sm font-bold text-danger'>
            Ürünler yüklenemedi. Lütfen sayfayı yenileyin.

          </p>
        )}

                {fetchState === 'FETCHED' && productList.length === 0 && (
          <p className="py-20 text-sm font-bold text-muted">Aradığın kriterlere uygun ürün bulunamadı.</p>
        )}

        {fetchState === 'FETCHED' && productList.length > 0 && (
          <>
          <div className='flex flex-wrap justify-center gap-[30px]'>
            {productList.map((product) => (
              <ProductCard key={product.id} product={toCardProduct(product)} imageHeight='h-[300px]'/>
            ))}


          </div>
      
          </>
        )}

        <Pagination currentPage={page} totalPages={Math.ceil(total / limit) } onPageChange={onPageChange}/>
      </div>
    </section>
  );
}