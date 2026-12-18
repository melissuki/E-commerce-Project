import PostCard from './PostCard';
import { featuredPosts } from '../data/posts';

export default function FeaturedPosts() {
  return (
    <section className="flex justify-center bg-white">
      <div className="flex flex-col items-center gap-20 w-full max-w-6xl px-10 py-28">
        <div className="flex flex-col items-center gap-2.5 text-center">
          <h6 className="text-sm font-bold text-primary">Practice Advice</h6>
          <h2 className="text-4xl font-bold text-dark">Featured Posts</h2>
          <p className="text-sm text-muted max-w-md">
            The best E-commerce site in the world!
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-[10px]">
          {featuredPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}