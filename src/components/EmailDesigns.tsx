import React from 'react';
import TiltedCard from './TiltedCard';
import './EmailDesigns.css';

// Import screenshot assets
import valeHouseImg from '../assets/email-designs/vale-house.png';
import rangeClubImg from '../assets/email-designs/range-club.png';
import moduImg from '../assets/email-designs/modu.png';
import mochiMoonImg from '../assets/email-designs/mochi-moon.png';

const emailDesignsData = [
  {
    id: 'vale-house',
    title: 'Vale House',
    label: 'Luxury hospitality booking email',
    image: valeHouseImg,
    link: 'https://vale-house-email.vercel.app/'
  },
  {
    id: 'range-club',
    title: 'Range Club',
    label: 'Premium golf equipment campaign email',
    image: rangeClubImg,
    link: 'https://range-club-campaign-view.lovable.app/#'
  },
  {
    id: 'modu-desk',
    title: 'MODU Desk',
    label: 'Modular workspace product discovery email',
    image: moduImg,
    link: 'https://modu-desk-showcase.lovable.app/'
  },
  {
    id: 'mochi-moon',
    title: 'Mochi Moon',
    label: 'Playful mochi dessert launch email',
    image: mochiMoonImg,
    link: 'https://mochi-moon-design.vercel.app/'
  }
];

export default function EmailDesigns() {
  return (
    <section className="email-designs-section">
      <div className="section-header">
        <h2 className="section-title">EMAIL DESIGNS</h2>
        <p className="section-subtitle">
          Branded email layouts, campaign concepts, and polished customer communication systems.
        </p>
      </div>

      <div className="email-designs-grid">
        {emailDesignsData.map((item) => (
          <div key={item.id} className="email-card-container">
            {item.link ? (
              <a 
                href={item.link} 
                target="_blank" 
                rel="noreferrer" 
                className="email-card-link-wrapper"
              >
                <TiltedCard
                  imageSrc={item.image}
                  altText={`${item.title} Email Design`}
                  captionText="View Live Showcase"
                  containerWidth="100%"
                  containerHeight="100%"
                  imageWidth="100%"
                  imageHeight="100%"
                  scaleOnHover={1.04}
                  rotateAmplitude={12}
                  showMobileWarning={false}
                  showTooltip={true}
                />
              </a>
            ) : (
              <div className="email-card-link-wrapper">
                <TiltedCard
                  imageSrc={item.image}
                  altText={`${item.title} Email Design`}
                  captionText="Coming Soon"
                  containerWidth="100%"
                  containerHeight="100%"
                  imageWidth="100%"
                  imageHeight="100%"
                  scaleOnHover={1.0}
                  rotateAmplitude={0}
                  showMobileWarning={false}
                  showTooltip={false}
                />
              </div>
            )}
            <div className="email-card-info">
              <h3 className="email-card-title">{item.title}</h3>
              <p className="email-card-label">{item.label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
