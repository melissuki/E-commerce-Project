import post1 from '../assets/posts/post-1.jpg';
import post2 from '../assets/posts/post-2.jpg';
import post3 from '../assets/posts/post-3.jpg';

export const featuredPosts = [post1, post2, post3].map((image, index) => ({
  id: index + 1,
  image,
  tags: ['Google', 'Trending', 'New'],
  title: "Loudest à la Madison #1 (L'integral)",
  text: "We focus on ergonomics and meeting you where you work. It's only a keystroke away.",
  date: '22 April 2021',
  comments: 10,
}));