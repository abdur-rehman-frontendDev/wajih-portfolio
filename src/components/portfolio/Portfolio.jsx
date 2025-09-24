import React from 'react';
import IMG1 from '../../assets/Starlet.png';
import IMG2 from '../../assets/Clive.png';
import IMG3 from '../../assets/Hussain-Rehar.png';
import IMG4 from '../../assets/RajaSahib.png';

import './portfolio.css';

const Portfolio = () => {
  const soloProjects = [
    {
      id: 1,
      title: 'HUSSAIN REHAR',
      img: IMG3,
      description:
        'Managed end-to-end Shopify operations, including site optimization, product and collection updates, seasonal campaigns, and collaboration with designers and developers to deliver a fast, responsive, and user-friendly experience.',
      technologies: 'Shopify | CSS',
      link: 'https://www.hussainrehar.com/',
    },
    {
      id: 2,
      title: 'STARLET SHOES',
      img: IMG1,
      description:
        'Drove Shopify strategies to support business growth, strengthened client relationships, optimized performance through analytics, and collaborated with cross-functional teams for impactful results.',
      technologies: 'Shopify | CSS',
      link: 'https://starlet.pk/',
    },
    {
      id: 3,
      title: 'CLIVE SHOES',
      img: IMG2,
      description: 'Managed Shopify operations, optimized UX/UI for engagement, and maintained 10,000+ product listings across 80+ brands with accurate inventory and promotions.',
      technologies: 'Shopify | CSS',
      link: 'https://cliveshoes.com/',
    },
    {
      id: 4,
      title: 'RAJA SAHIB',
      img: IMG4,
      description:
        'Oversaw Shopify site functionality with mobile and cross-browser compatibility, managed product listings, inventory, and promotions, and coordinated customer support to ensure high service standards.',
      technologies: 'Shopify | CSS',
      link: 'https://www.hussainrehar.com/',
    },
    ];

  return (
    <section id="portfolio">
      <h5>My Recent Work</h5>
      <h2>Portfolio</h2>

      <div className="container portfolio__container">
        {soloProjects.map((pro) => (
          <article className="portfolio__item" key={pro.id}>
            <div className="portfolio__item-image">
              <img src={pro.img} alt={pro.title} />
            </div>
            <div className="portfolio__item-content">
              <h3>{pro.title}</h3>
              <p>{pro.description}</p>
              <p>{pro.technologies}</p>
            </div>
            <div className="portfolio__item-cta">
              <a
                href={pro.link}
                target="_blank"
                className="btn"
                rel="noreferrer"
              >
                Visit Website
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
