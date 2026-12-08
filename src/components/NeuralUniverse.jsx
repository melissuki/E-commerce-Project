import neuralImg from '../assets/banners/neural-universe.png';

export default function NeuralUniverse() {
  return (
    <section className="flex justify-center bg-white overflow-hidden">
      <div className="flex flex-col-reverse md:flex-row items-center gap-12 md:gap-20 w-full max-w-6xl px-10 pt-20 md:py-0">
        <img src={neuralImg} alt="Neural Universe" className="w-full max-w-[460px] md:max-w-none md:w-1/2" />

        <div className="flex flex-col items-center md:items-start gap-8 text-center md:text-left md:w-1/2">
          <h5 className="text-base font-bold text-soft">SUMMER 2020</h5>
          <h2 className="text-4xl font-bold text-dark max-w-sm">Part of the Neural Universe</h2>
          <p className="text-xl text-muted max-w-sm">
            Alışverişin en doğru adresi...
          </p>
          <div className="flex flex-col md:flex-row gap-3">
            <button className="bg-success text-white text-sm font-bold px-10 py-4 rounded whitespace-nowrap">BUY NOW</button>
            <button className="border border-success text-success text-sm font-bold px-10 py-4 rounded whitespace-nowrap">
              READ MORE
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}