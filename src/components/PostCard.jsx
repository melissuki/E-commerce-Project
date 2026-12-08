import { AlarmClock, ChartArea, ChevronRight } from 'lucide-react';

export default function PostCard({ post }) {
  const { image, tags, title, text, date, comments } = post;

  return (
    <article className="flex flex-col w-full max-w-[348px] bg-white shadow-md">
      <div className="relative w-full h-[300px]">
        <img src={image} alt={title} className="w-full h-full object-cover" />
        <span className="absolute top-5 left-5 bg-danger text-white text-sm font-bold px-2.5 rounded">NEW</span>
      </div>

      <div className="flex flex-col gap-2.5 px-6 pt-6 pb-9">
        <div className="flex gap-4 text-xs">
          {tags.map((tag, index) => (
            <span key={tag} className={index === 0 ? 'text-[#8EC2F2]' : 'text-muted'}>
              {tag}
            </span>
          ))}
        </div>

        <h4 className="text-xl text-dark">{title}</h4>
        <p className="text-sm text-muted">{text}</p>

        <div className="flex justify-between py-4 text-xs text-muted">
          <span className="flex items-center gap-1.5">
            <AlarmClock size={16} className="text-primary" /> {date}
          </span>
          <span className="flex items-center gap-1.5">
            <ChartArea size={16} className="text-secondary" /> {comments} comments
          </span>
        </div>

        <a href="#" className="flex items-center gap-2.5 text-sm font-bold text-muted hover:text-primary">
          Learn More <ChevronRight size={18} className="text-primary" />
        </a>
      </div>
    </article>
  );
}