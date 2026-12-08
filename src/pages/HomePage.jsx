import HeroSlider from "../components/HeroSlider";
import EditorsPick from "../components/EditorsPick";
import BestsellerProducts from "../components/BestsellerProducts";
import ProductSlider from "../components/ProductSlider";
import FeaturedPosts from "../components/FeaturedPosts";
import NeuralUniverse from "../components/NeuralUniverse";
export default function HomePage() {
    return (
        <div className='flex flex-col'>
            <HeroSlider />
            <EditorsPick />
            <BestsellerProducts />
            <ProductSlider />
            <FeaturedPosts />
            <NeuralUniverse />
        </div>
    );
}