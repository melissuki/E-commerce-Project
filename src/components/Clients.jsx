import { FaHooli, FaLyft, FaPiedPiperHat, FaStripe, FaAws, FaRedditAlien } from 'react-icons/fa';

const brands = [
  { name: 'Hooli', Icon: FaHooli },
  { name: 'Lyft', Icon: FaLyft },
  { name: 'Pied Piper', Icon: FaPiedPiperHat },
  { name: 'Stripe', Icon: FaStripe },
  { name: 'AWS', Icon: FaAws },
  { name: 'Reddit', Icon: FaRedditAlien },
];

export default function Clients() {
  return (
    <section className="flex justify-center bg-light">
      <div className="flex flex-col md:flex-row md:justify-between items-center gap-16 md:gap-8 w-full max-w-6xl px-10 py-12">
        {brands.map(({ name, Icon }) => (
          <Icon key={name} title={name} className="w-[100px] h-[72px] text-muted" />
        ))}
      </div>
    </section>
  );
}