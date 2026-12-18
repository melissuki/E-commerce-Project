import SocialIcons from './SocialIcons';

export default function TeamCard({ member }) {
  const { image, name, profession } = member;

  return (
    <div className="group flex flex-col items-center w-full max-w-[316px] bg-white">
      <div className='w-full h-[231px] overflow-hidden'>
        <img 
          src={image}
          alt={name}
          className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 hover:shadow-lg'
        />
      </div>
      <div className="flex flex-col items-center gap-2.5 py-8">
        <h5 className="text-base font-bold text-dark">{name}</h5>
        <p className="text-sm font-bold text-muted">{profession}</p>
        <SocialIcons size={20} count={3} />
      </div>
    </div>
  );
}