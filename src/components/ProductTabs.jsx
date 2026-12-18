import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import descriptionImg from '../assets/product-detail/product-detail-4.jpg';

const tabs = ['Description', 'Additional Information', 'Reviews'];
const listItems = [
  'The best E-commerce site in the world!',
  'The best E-commerce site in the world!',
  'The best E-commerce site in the world!',
  'The best E-commerce site in the world!',
];
const paragraph =
  'Met minim Mollie non desert Alamo est sit cliquey dolor do met sent. RELIT official consequent door ENIM RELIT Mollie. Excitation venial consequent sent nostrum met.';

export default function ProductTabs() {
  const [activeTab, setActiveTab] = useState('Description');

  return (
    <section className="flex flex-col items-center w-full bg-white">
      <nav className="flex justify-center flex-wrap gap-2 w-full max-w-6xl px-10 border-b border-[#ECECEC]">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-6 text-sm font-bold underline-offset-8 ${
              activeTab === tab ? 'text-dark underline' : 'text-muted'
            }`}
          >
            {tab}
            {tab === 'Reviews' && <span className="text-secondary"> (0)</span>}
          </button>
        ))}
      </nav>

      <div className="w-full max-w-6xl px-10 py-12">
        {activeTab === 'Description' && (
          <div className="flex flex-col md:flex-row gap-8">
            <img src={descriptionImg} alt="Description" className="w-full md:w-[316px] h-[372px] object-cover rounded" />

            <div className="flex flex-col gap-8 md:flex-1">
              <h3 className="text-2xl font-bold text-dark">hello world</h3>
              <p className="text-sm text-muted">{paragraph}</p>
              <p className="text-sm text-muted">{paragraph}</p>
            </div>

            <div className="flex flex-col gap-6 md:flex-1">
              <h3 className="text-2xl font-bold text-dark">helo world</h3>
              <ul className="flex flex-col gap-3">
                {listItems.map((item, index) => (
                  <li key={index} className="flex items-center gap-4 text-sm font-bold text-muted">
                    <ChevronRight size={16} /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'Additional Information' && (
          <p className="text-sm text-muted">{paragraph}</p>
        )}

        {activeTab === 'Reviews' && <p className="text-sm text-muted">There are no reviews yet.</p>}
      </div>
    </section>
  );
}