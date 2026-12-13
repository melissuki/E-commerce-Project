import SocialIcons from './SocialIcons';

export default function TeamCard({ member }) {
  const { image, name, profession } = member;

  return (
    <div className="flex flex-col items-center w-full max-w-[316px] bg-white">
      <img src={image} alt={name} className="w-full h-[231px] object-cover" />
      <div className="flex flex-col items-center gap-2.5 py-8">
        <h5 className="text-base font-bold text-dark">{name}</h5>
        <p className="text-sm font-bold text-muted">{profession}</p>
        <SocialIcons size={20} count={3} />
      </div>
    </div>
  );
}