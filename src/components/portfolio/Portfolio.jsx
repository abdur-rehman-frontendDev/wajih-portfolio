import React from "react";
import IMG1 from "../../assets/Starlet.png";
import IMG2 from "../../assets/Jugnu.png";
import IMG3 from "../../assets/Hussain-Rehar.png";
import IMG4 from "../../assets/RajaSahib.png";
import IMG5 from "../../assets/ellena.png";
import IMG6 from "../../assets/imansheikhbukh.png";
import IMG7 from "../../assets/Capitalcar.png";
import IMG8 from "../../assets/VaradaFitout.png";
import IMG9 from "../../assets/KontrolsPro.png";
import IMG10 from "../../assets/SquareMortgage.png";
import IMG11 from "../../assets/starletgroup.png";
import IMG12 from "../../assets/sexydesign.png";

import "./portfolio.css";

const Portfolio = () => {
  const soloProjects = [
    {
      id: 1,
      title: "HUSSAIN REHAR",
      img: IMG3,
      description:
        "Worked on Shopify theme customization and front-end improvements. Implemented responsive layouts, optimized UI elements, and assisted with store performance and user experience enhancements.",
      technologies: "Shopify | CSS",
      link: "https://www.hussainrehar.com/",
    },
    {
      id: 2,
      title: "Jugnu Lahore",
      img: IMG2,
      description:
        "Developed and customized Shopify sections and landing pages. Focused on responsive design, product presentation, and improving the overall shopping experience.",
      technologies: "Shopify | CSS",
      link: "https://jugnulahore.com/",
    },
    {
      id: 3,
      title: "Starlet Shoes",
      img: IMG1,
      description:
        "Designed and customized Shopify theme elements including product pages, collections, and landing sections. Worked on UI improvements, mobile responsiveness, and store layout optimization.",
      technologies: "Shopify | CSS",
      link: "https://starlet.pk/",
    },
    {
      id: 4,
      title: "RAJA SAHIB",
      img: IMG4,
      description:
        "Assisted with front-end customization and Shopify theme adjustments. Worked on styling, layout improvements, and maintaining responsive design across devices.",
      technologies: "Shopify | CSS",
      link: "https://rajasahib.com/",
    },
    {
      id: 5,
      title: "Ellena",
      img: IMG5,
      description:
        "Handled Shopify front-end customization including UI adjustments, section modifications, and improving product display and overall website structure.",
      technologies: "Shopify | CSS",
      link: "https://ellena.pk/",
    },
    {
      id: 6,
      title: "iman Sheihk Bukhary",
      img: IMG6,
      description:
        "Worked on Shopify theme customization and page layout improvements. Implemented responsive design and optimized front-end elements for a better user experience.",
      technologies: "Shopify | CSS",
      link: "https://imansheikhbukhary.com/",
    },
    {
      id: 7,
      title: "Capital Car Hire",
      img: IMG7,
      description:
        "Developed and customized the WordPress website focusing on clean UI, responsive layout, and service-focused page structure. Implemented Elementor-based design and optimized the site for better user experience.",
      technologies: "WordPress | Elementor | CSS",
      link: "https://capitalcarshire.com/",
    },
    {
      id: 8,
      title: "Varada Fitout",
      img: IMG8,
      description:
        "Designed and structured the website using WordPress and Elementor. Focused on modern layout design, responsive sections, and clear presentation of company services and portfolio.",
      technologies: "WordPress | Elementor | CSS",
      link: "https://varadafitout.com/",
    },
    {
      id: 9,
      title: "Kontrols Pro",
      img: IMG9,
      description:
        "Worked on WordPress development including theme customization, layout adjustments, and performance improvements. Ensured responsive design and smooth navigation across devices.",
      technologies: "WordPress | Elementor | CSS",
      link: "https://kontrolspro.com/",
    },
    {
      id: 10,
      title: "Square Mortgage Consultants",
      img: IMG10,
      description:
        "Built the website using WordPress and Elementor with a focus on professional business presentation. Implemented custom sections, service pages, and a clean responsive design suitable for a financial services company.",
      technologies: "WordPress | Elementor | CSS",
      link: "https://squaremortgageconsultants.com/",
    },
    {
      id: 11,
      title: "Starlet Group of Companies",
      img: IMG11,
      description:
        "Developed a corporate-style WordPress website highlighting multiple business divisions. Focused on structured layout, responsive design, and clear presentation of company information.",
      technologies: "WordPress | Elementor | CSS",
      link: "https://starletgroupofcompanies.com/",
    },
    {
      id: 12,
      title: "Sexy Finishings",
      img: IMG12,
      description:
        "Designed and customized the WordPress website with a modern layout and responsive structure. Implemented Elementor sections and optimized the design for a smooth browsing experience.",
      technologies: "WordPress | Elementor | CSS",
      link: "https://sexyfinishings.com/",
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
              <h3 style={{ textTransform: "uppercase" }}>{pro.title}</h3>
              <p>{pro.description}</p>
              <p style={{ textAlign: "center" }}>{pro.technologies}</p>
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
