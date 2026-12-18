import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import TeamCard from '../components/TeamCard';
import SocialIcons from '../components/SocialIcons';
import { teamMembers } from '../data/team';
import team1 from '../assets/team/team-1.jpg';
import team2 from '../assets/team/team-2.jpg';
import team3 from '../assets/team/team-3.jpg';
import team4 from '../assets/team/team-4.jpg';
import team5 from '../assets/team/team-5.jpg';

export default function TeamPage() {
  return (
    <div className="flex flex-col">
      <section className="flex flex-col items-center gap-4 px-10 py-12 text-center bg-white">
        <h5 className="text-base font-bold text-muted">WHAT WE DO</h5>
        <h1 className="text-4xl md:text-6xl font-bold text-dark">Innovation tailored for you</h1>
        <nav className="flex items-center gap-4 text-sm font-bold">
          <Link to="/" className="text-dark hover:text-primary">
            Home
          </Link>
          <ChevronRight size={16} className="text-soft" />
          <span className="text-muted">Team</span>
        </nav>
      </section>

      
      <section className="flex flex-col md:flex-row gap-2.5 w-full md:h-[530px]">
        <img src={team1} alt="Fashion" className="w-full md:w-1/2 h-[300px] md:h-full object-cover" />
        <div className="flex flex-col gap-2.5 md:w-1/2">
          <div className="flex gap-2.5 h-[150px] md:h-1/2">
            <img src={team2} alt="Coat" className="w-1/2 h-full object-cover" />
            <img src={team3} alt="Denim" className="w-1/2 h-full object-cover" />
          </div>
          <div className="flex gap-2.5 h-[150px] md:h-1/2">
            <img src={team4} alt="Street" className="w-1/2 h-full object-cover" />
            <img src={team5} alt="Jacket" className="w-1/2 h-full object-cover" />
          </div>
        </div>
      </section>

      
      <section className="flex justify-center bg-white">
        <div className="flex flex-col items-center gap-16 w-full max-w-6xl px-10 py-28">
          <h2 className="text-4xl font-bold text-dark">Meet Our Team</h2>
          <div className="flex flex-wrap justify-center gap-[30px]">
            {teamMembers.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      
      <section className="flex flex-col items-center gap-8 px-10 py-20 text-center bg-white">
        <h2 className="text-4xl font-bold text-dark">Start your 14 days free trial</h2>
        <p className="text-sm text-muted max-w-md">
          Met minim Mollie non desert Alamo est sit cliquey dolor do met sent. RELIT official consequent.
        </p>
        <button>
          <Link to="/signup"
          className='bg-primary hover:bg-success transition-colors duration-300 hover:shadow-lg text-white text-sm font-bold px-10 py-4 rounded'
          >Try it free now</Link>
          </button>
        <SocialIcons size={30} />
      </section>
    </div>
  );
}