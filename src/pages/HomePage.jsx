import HeroSlider from "../components/HeroSlider";
import EditorsPick from "../components/EditorsPick";
export default function HomePage() {
    return (
        <div className='flex flex-col'>
            <HeroSlider />
            <EditorsPick />
        </div>
    );
}