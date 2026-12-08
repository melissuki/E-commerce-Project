import { Link } from 'react-router-dom';
import { FiFacebook, FiInstagram, FiTwitter } from 'react-icons/fi';


const footerColumns = [
  {
    title: 'Company Info',
    links: ['About Us', 'Carrier', 'We are hiring', 'Blog'],
  },
  {
    title: 'Legal',
    links: ['About Us', 'Carrier', 'We are hiring', 'Blog'],
  },
  {
    title: 'Features',
    links: ['Business Marketing', 'User Analytic', 'Live Chat', 'Unlimited Support'],
  },
  {
    title: 'Resources',
    links: ['IOS & Android', 'Watch a Demo', 'Customers', 'API'],
  },
];

export default function Footer() {
    return (
        <footer className='flex flex-col w-full bg-white'>
            <div className="flex justify-center bg-light">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 w-full max-w-6xl px-8 py-10">
          <Link to="/" className="text-2xl font-bold text-dark">
            Bandage
          </Link>
          <div className="flex gap-5 text-primary">
            <FiFacebook size={24} />
            <FiInstagram size={24} />
            <FiTwitter size={24} />
          </div>
        </div>
      </div>

      <div className="flex justify-center">
        <div className="flex flex-col md:flex-row md:justify-between gap-8 w-full max-w-6xl px-8 py-12">
          {footerColumns.map((column) => (
            <div key={column.title} className="flex flex-col gap-3">
              <h5 className="text-base font-bold text-dark">{column.title}</h5>
              {column.links.map((link) => (
                <a key={link} href="#" className="text-sm font-bold text-muted hover:text-primary">
                  {link}
                </a>
              ))}
            </div>
          ))}

          <div className="flex flex-col gap-3">
            <h5 className="text-base font-bold text-dark">Get In Touch</h5>
            <form className="flex" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your Email"
                className="flex-1 min-w-0 border border-gray-200 bg-light rounded-l-md px-4 py-3 text-sm outline-none"
              />
              <button type="submit" className="bg-primary text-white text-sm px-5 rounded-r-md">
                Subscribe
              </button>
            </form>
            <p className="text-xs text-muted">Üye olup kampanyalardan ilk önce sen haberdar olabilirsin!</p>
          </div>
        </div>
      </div>

      <div className="flex justify-center bg-light">
        <p className="w-full max-w-6xl px-8 py-6 text-sm font-bold text-muted text-center md:text-left">
          Made With Love By melissuki All Right Reserved
        </p>
      </div>
        </footer>
    )
}