import { Play } from 'lucide-react';
import TeamCard from '../components/TeamCard';
import Clients from '../components/Clients';
import { teamMembers } from '../data/team';
import heroImg from '../assets/about/about-1.png';
import videoImg from '../assets/about/about-2.jpg';
import workImg from '../assets/about/about-6.jpg';

const stats = [
  { value: '15K', label: 'Happy Customers' },
  { value: '150K', label: 'Monthly Visitors' },
  { value: '15', label: 'Countries Worldwide' },
  { value: '100+', label: 'Top Partners' },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      
      <section className="flex justify-center bg-white overflow-hidden">
        <div className="flex flex-col md:flex-row items-center gap-10 w-full max-w-6xl px-10 py-16">
          <div className="flex flex-col items-center md:items-start gap-8 text-center md:text-left md:w-1/2">
            <h5 className="text-base font-bold text-dark">ABOUT COMPANY</h5>
            <h1 className="text-5xl md:text-6xl font-bold text-dark">ABOUT US</h1>
            <p className="text-xl text-muted max-w-xs">We know how large objects will act, but things on a small scale</p>
            <button className="bg-primary text-white text-sm font-bold px-10 py-4 rounded">Get Quote Now</button>
          </div>

          <div className="relative flex justify-center md:w-1/2">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[480px] md:h-[480px] rounded-full bg-[#FFE9EA]"></div>
            <img src={heroImg} alt="Happy shopper" className="relative w-full h-[400px] md:h-[560px] object-cover" />
          </div>
        </div>
      </section>

      
      <section className="flex justify-center bg-white">
        <div className="flex flex-col md:flex-row md:items-center gap-8 w-full max-w-5xl px-10 py-6">
          <div className="flex flex-col gap-6 md:w-1/2">
            <p className="text-sm text-danger">Problems trying</p>
            <h3 className="text-2xl font-bold text-dark">
              Met minim Mollie non desert Alamo est sit cliquey dolor do met sent.
            </h3>
          </div>
          <p className="text-sm text-muted md:w-1/2">
            Problems trying to resolve the conflict between the two major realms of Classical physics: Newtonian mechanics
          </p>
        </div>
      </section>

      
      <section className="flex justify-center bg-white">
        <div className="flex flex-col md:flex-row md:justify-between gap-16 w-full max-w-5xl px-10 py-20 text-center">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-2">
              <h2 className="text-6xl font-bold text-dark">{stat.value}</h2>
              <p className="text-base font-bold text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      
      <section className="flex justify-center px-10 py-12 bg-white">
        <div className="relative w-full max-w-5xl h-[316px] md:h-[540px] rounded-2xl overflow-hidden">
          <img src={videoImg} alt="Mountains" className="w-full h-full object-cover" />
          <button
            aria-label="Videoyu oynat"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-24 h-24 rounded-full bg-primary text-white"
          >
            <Play size={32} fill="currentColor" />
          </button>
        </div>
      </section>

      
      <section className="flex justify-center bg-white">
        <div className="flex flex-col items-center gap-16 w-full max-w-6xl px-10 py-28">
          <div className="flex flex-col items-center gap-2.5 text-center">
            <h2 className="text-4xl font-bold text-dark">Meet Our Team</h2>
            <p className="text-sm text-muted max-w-md">
              Problems trying to resolve the conflict between the two major realms of Classical physics: Newtonian mechanics
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-[30px]">
            {teamMembers.slice(0, 3).map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      
      <section className="flex flex-col items-center gap-2.5 px-10 pt-20 text-center bg-light">
        <h2 className="text-4xl font-bold text-dark">Big Companies Are Here</h2>
        <p className="text-sm text-muted max-w-md">
          Problems trying to resolve the conflict between the two major realms of Classical physics: Newtonian mechanics
        </p>
      </section>
      <Clients />

      
      <section className="flex flex-col md:flex-row bg-[#2A7CC7]">
        <div className="flex flex-col justify-center items-center md:items-start gap-6 md:w-3/5 px-10 md:px-48 py-28 text-center md:text-left text-white">
          <h5 className="text-base font-bold">WORK WITH US</h5>
          <h2 className="text-4xl font-bold">Now Let&apos;s grow Yours</h2>
          <p className="text-sm max-w-md">
            The gradual accumulation of information about atomic and small-scale behavior during the first quarter of the
            20th
          </p>
          <button className="border border-white text-sm font-bold px-10 py-4 rounded hover:bg-white hover:text-[#2A7CC7]">
            Button
          </button>
        </div>
        <img src={workImg} alt="Work with us" className="hidden md:block md:w-2/5 h-[640px] object-cover object-top" />
      </section>
    </div>
  );
}