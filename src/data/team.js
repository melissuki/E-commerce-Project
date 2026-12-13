import team6 from '../assets/team/team-6.jpg';
import team7 from '../assets/team/team-7.jpg';
import team8 from '../assets/team/team-8.jpg';
import team9 from '../assets/team/team-9.jpg';
import team10 from '../assets/team/team-10.jpg';
import team11 from '../assets/team/team-11.jpg';
import team12 from '../assets/team/team-12.jpg';
import team13 from '../assets/team/team-13.jpg';
import team14 from '../assets/team/team-14.jpg';

const teamImages = [team6, team7, team8, team9, team10, team11, team12, team13, team14];

export const teamMembers = teamImages.map((image, index) => ({
  id: index + 1,
  image,
  name: 'Username',
  profession: 'Profession',
}));