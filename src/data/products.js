import product1 from '../assets/products/product-1.jpg';
import product2 from '../assets/products/product-2.jpg';
import product3 from '../assets/products/product-3.jpg';
import product4 from '../assets/products/product-4.jpg';
import product5 from '../assets/products/product-5.jpg';
import product6 from '../assets/products/product-6.jpg';
import product7 from '../assets/products/product-7.jpg';
import product8 from '../assets/products/product-8.jpg';
import shop6 from '../assets/shop/shop-6.jpg';
import shop7 from '../assets/shop/shop-7.jpg';
import shop8 from '../assets/shop/shop-8.jpg';
import shop9 from '../assets/shop/shop-9.jpg';
import shop10 from '../assets/shop/shop-10.jpg';
import shop11 from '../assets/shop/shop-11.jpg';
import shop12 from '../assets/shop/shop-12.jpg';
import shop13 from '../assets/shop/shop-13.jpg';
import shop14 from '../assets/shop/shop-14.jpg';
import shop15 from '../assets/shop/shop-15.jpg';
import shop16 from '../assets/shop/shop-16.jpg';
import shop17 from '../assets/shop/shop-17.jpg';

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

const shopImages = [shop6, shop7, shop8, shop9, shop10, shop11, shop12, shop13, shop14, shop15, shop16, shop17];

export const shopProducts = shopImages.map((image, index) => ({
  id: index + 9,
  image,
  title: 'Graphic Design',
  department: 'English Department',
  oldPrice: 16.48,
  price: 6.48,
  colors: ['bg-primary', 'bg-secondary', 'bg-orange', 'bg-dark'],
}));

export const allProducts = [...bestsellerProducts, ...shopProducts];