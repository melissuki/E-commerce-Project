import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from 'react-icons/fa';

const socials = [
  { name: 'Facebook', Icon: FaFacebook },
  { name: 'Instagram', Icon: FaInstagram },
  { name: 'Twitter', Icon: FaTwitter },
  { name: 'LinkedIn', Icon: FaLinkedin },
];

export default function SocialIcons({ size = 24, className = 'text-primary', count = 4 }) {
  return (
    <div className={`flex gap-5 ${className}`}>
      {socials.slice(0, count).map(({ name, Icon }) => (
        <a key={name} href="#" aria-label={name} className="hover:opacity-70">
          <Icon size={size} />
        </a>
      ))}
    </div>
  );
}