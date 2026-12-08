import HeroSlider from "../components/HeroSlider";
import EditorsPick from "../components/EditorsPick";
import BestsellerProducts from "../components/BestsellerProducts";
export default function HomePage() {
    return (
        <div className='flex flex-col'>
            <HeroSlider />
            <EditorsPick />
            <BestsellerProducts />
        </div>
    );
}