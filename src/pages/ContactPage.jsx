import { Phone, MapPin, Send, ArrowDown } from 'lucide-react';
import SocialIcons from '../components/SocialIcons';
import familyImg from '../assets/contact/contact-1.png';
import { toast } from 'react-toastify';
import ContactForm from '../components/ContactForm';

const offices = [
  { id: 1, Icon: Phone, dark: false },
  { id: 2, Icon: MapPin, dark: true },
  { id: 3, Icon: Send, dark: false },
];

export default function ContactPage() {
  const scrollToForm = () => {
    document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col">
      
      <section className="flex justify-center bg-white overflow-hidden">
        <div className="flex flex-col md:flex-row items-center gap-10 w-full max-w-6xl px-10 py-16">
          <div className="flex flex-col items-center md:items-start gap-8 text-center md:text-left md:w-1/2">
            <h5 className="text-base font-bold text-dark">CONTACT US</h5>
            <h1 className="text-4xl md:text-6xl font-bold text-dark max-w-sm">Get in touch today!</h1>
            <p className="text-xl text-muted max-w-xs">We know how large objects will act, but things on a small scale</p>
            <div className="flex flex-col gap-2 text-2xl font-bold text-dark">
              <p>Phone : +90 534 032 9626</p>
              <p>Fax : 000 000</p>
            </div>
            <SocialIcons size={30} className="text-dark" />
          </div>

          <div className="relative flex justify-center md:w-1/2">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[480px] md:h-[480px] rounded-full bg-[#FFE9EA]"></div>
            <img src={familyImg} alt="Happy family shopping" className="relative w-full h-[400px] md:h-[560px] object-cover" />
          </div>
        </div>
      </section>

    
      <section className="flex justify-center bg-white">
        <div className="flex flex-col items-center gap-20 w-full max-w-6xl px-10 py-20">
          <div className="flex flex-col items-center gap-2.5 text-center">
            <h6 className="text-sm font-bold text-dark">VISIT OUR OFFICE</h6>
            <h2 className="text-4xl font-bold text-dark max-w-lg">We help small businesses with big ideas</h2>
          </div>

          <div className="flex flex-col md:flex-row items-center">
            {offices.map(({ id, Icon, dark }) => (
              <div
                key={id}
                className={`flex flex-col items-center gap-4 w-[330px] px-10 ${
                  dark ? 'bg-dark text-white py-20' : 'bg-white text-dark py-12'
                }`}
              >
                <Icon size={72} className="text-primary" />
                <div className="flex flex-col items-center text-sm font-bold">
                  <p>melissukaya2004@gmail.com</p>
                  <p>meliskaya527@gmail.com</p>
                </div>
                <h5 className="text-base font-bold">Get Support</h5>
                <button 
                onClick={scrollToForm}
                className="border border-primary text-primary text-sm font-bold px-8 py-4 rounded-full hover:bg-primary hover:text-white">
                  Submit Request
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="flex flex-col items-center gap-6 py-20 px-10 text-center bg-white">
        <ArrowDown size={60} className="text-primary" />
        <h6 className="text-base font-bold text-dark">WE CAN'T WAIT TO MEET YOU</h6>
        <h2 className="text-6xl font-bold text-dark">Let&apos;s Talk</h2>
        <button 
        onClick={() => toast.info('Ücretsiz deneme yakında...')}
        className="bg-primary text-white text-sm font-bold px-10 py-4 rounded">Try it free now</button>
      </section>
      <ContactForm />
    </div>
  );
}