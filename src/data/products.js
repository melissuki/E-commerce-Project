import product1 from '../assets/products/product-1.jpg';
import product2 from '../assets/products/product-2.jpg';
import product3 from '../assets/products/product-3.jpg';
import product4 from '../assets/products/product-4.jpg';
import product5 from '../assets/products/product-5.jpg';
import product6 from '../assets/products/product-6.jpg';
import product7 from '../assets/products/product-7.jpg';
import product8 from '../assets/products/product-8.jpg';

const productImages = [product1, product2, product3, product4, product5, product6, product7, product8];

export const bestsellerProducts = productImages.map((image, index) => ({
  id: index + 1,
  image,
  title: 'Graphic Design',
  department: 'English Department',
  oldPrice: 16.48,
  price: 6.48,
  colors: ['bg-primary', 'bg-secondary', 'bg-orange', 'bg-dark'],
}));