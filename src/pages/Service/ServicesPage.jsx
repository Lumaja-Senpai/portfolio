import React, { useState } from 'react';
import './ServicesPage.css'

/* Componet */
import HeaderPage from '../../components/Header/HeaderPage';
import Footer from '../../components/Footer/Footer';
// ParticleBackground intentionally removed from Services page
import ScrollToTop from '../../components/ScrollToTop/ScrollToTop';
import Accordion from './Accordion'


/* Multi idioma */
import { FormattedMessage } from 'react-intl';

const Services = () => {
  const [showPricingDetails, setShowPricingDetails] = useState(false);

  return (
    <div>

      <HeaderPage />

      {/* ParticleBackground removed to keep particle logos only on Home */}

      <main className="service-page">
      <section className="servicios" id="servicios">
        <h2 className="heading">
            <FormattedMessage
                id='services'
                defaultMessage='Services'
            />
        </h2>
        <div className="row">
            <div className="columns" data-aos="fade-up" data-aos-delay="200">
                <i className="fas fa-drafting-compass"></i>
                <h3>
                    <FormattedMessage
                        id='design'
                        defaultMessage='ADesign UX/UIboult me'
                    />
                </h3>
                <p>
                    <FormattedMessage
                        id='design-info'
                        defaultMessage='Design of attractive interfaces for both web and mobile users, making the most of the brand or product that the client wishes to exploit on their website'
                    />
                </p>
            </div>
            <div className="columns" data-aos="fade-up" data-aos-delay="300">
                <i className="fas fa-laptop"></i>
                <h3>
                    <FormattedMessage
                        id='development'
                        defaultMessage='Web development'
                    />
                </h3>
                <p>
                    <FormattedMessage
                        id='development-info'
                        defaultMessage='Creation of well-structured web pages, good responsive design, attractive color palette, with interactions that give the user satisfaction when browsing the website.'
                    />
                </p>
            </div>
            <div className="columns" data-aos="fade-up" data-aos-delay="400">
                <i className="fas fa-chart-line"></i>
                <h3>
                    <FormattedMessage
                        id='marketing'
                        defaultMessage='Digital marketing'
                    />
                </h3>
                <p>
                    <FormattedMessage
                        id='marketing-info'
                        defaultMessage='Complete maintenance of web pages to detect and solve errors, update content whether text, photos, web design elements, add new functions, etc.'
                    />
                </p>
            </div>
            <div className="columns" data-aos="fade-up" data-aos-delay="500">
                <i className="fas fa-wrench"></i>
                <h3>
                    <FormattedMessage
                        id='maintenance'
                        defaultMessage='Web maintenance'
                    />
                </h3>
                <p>
                    <FormattedMessage
                        id='maintenance-info'
                        defaultMessage='Complete maintenance of web pages to detect and solve errors, update content whether text, photos, web design elements, add new functions, etc.'
                    />
                </p>
            </div>
            <div className="columns" data-aos="fade-up" data-aos-delay="600">
                <i className="fas fa-search"></i>
                <h3>
                    <FormattedMessage
                        id='seo'
                        defaultMessage='Web positioning (SEO)'
                    />
                </h3>
                <p>
                    <FormattedMessage
                        id='seo-info'
                        defaultMessage='Web positioning through SEO, so your website appears in the main search results according to your business, both in Google, Bing, or other internet search engines'
                    />
                </p>
            </div>
        </div>
    </section>

        <section className="site-services">
          <h2 className="heading">
            <FormattedMessage
              id='services-price'
              defaultMessage='Price'
            />
          </h2>

          <div className="price-intro" data-aos="fade-up" data-aos-delay="200">
            <p>
              <FormattedMessage
                id='pricing-intro'
                defaultMessage='Explore my consulting, technical study, and training services.'
              />
            </p>
            <button
              type="button"
              className="price-toggle-btn"
              onClick={() => setShowPricingDetails((prev) => !prev)}
            >
              <FormattedMessage
                id='btn-know-more'
                defaultMessage='Read more'
              />
            </button>
          </div>

          {showPricingDetails && (
            <div className="pricing-details" data-aos="fade-up" data-aos-delay="300">
              <article className="pricing-card">
                <h3><FormattedMessage id='pricing-offer-1-title' defaultMessage='Offer 1 – Consultation' /></h3>
                <p className="pricing-price"><FormattedMessage id='pricing-offer-1-price' defaultMessage='From €50 (or 500 MAD)' /></p>
                <p className="pricing-target"><FormattedMessage id='pricing-offer-1-target' defaultMessage='Ideal for individuals, students, and small organizations' /></p>
                <ul className="pricing-list">
                  <li><FormattedMessage id='pricing-offer-1-item-1' defaultMessage='Technical assessment' /></li>
                  <li><FormattedMessage id='pricing-offer-1-item-2' defaultMessage='Personalized advice' /></li>
                  <li><FormattedMessage id='pricing-offer-1-item-3' defaultMessage='One-hour video meeting' /></li>
                  <li><FormattedMessage id='pricing-offer-1-item-4' defaultMessage='Summary report with recommendations' /></li>
                  <li><FormattedMessage id='pricing-offer-1-item-5' defaultMessage='Email support for 7 days' /></li>
                </ul>
              </article>

              <article className="pricing-card">
                <h3><FormattedMessage id='pricing-offer-2-title' defaultMessage='Offer 2 – Technical Study' /></h3>
                <p className="pricing-price"><FormattedMessage id='pricing-offer-2-price' defaultMessage='From €250 (or 2,500 MAD)' /></p>
                <p className="pricing-target"><FormattedMessage id='pricing-offer-2-target' defaultMessage='For consulting firms, NGOs, local authorities, and businesses' /></p>
                <ul className="pricing-list">
                  <li><FormattedMessage id='pricing-offer-2-item-1' defaultMessage='Hydraulic or hydrological study' /></li>
                  <li><FormattedMessage id='pricing-offer-2-item-2' defaultMessage='Calculation reports' /></li>
                  <li><FormattedMessage id='pricing-offer-2-item-3' defaultMessage='Design sizing' /></li>
                  <li><FormattedMessage id='pricing-offer-2-item-4' defaultMessage='Technical drawings' /></li>
                  <li><FormattedMessage id='pricing-offer-2-item-5' defaultMessage='Full report' /></li>
                  <li><FormattedMessage id='pricing-offer-2-item-6' defaultMessage='Two rounds of revisions' /></li>
                  <li><FormattedMessage id='pricing-offer-2-item-7' defaultMessage='Delivery within 5 to 10 days' /></li>
                </ul>
              </article>

              <article className="pricing-card">
                <h3><FormattedMessage id='pricing-offer-3-title' defaultMessage='Offer 3 – Premium Support' /></h3>
                <p className="pricing-price"><FormattedMessage id='pricing-offer-3-price' defaultMessage='From €600 (or 6,000 MAD)' /></p>
                <p className="pricing-target"><FormattedMessage id='pricing-offer-3-target' defaultMessage='For complex projects' /></p>
                <ul className="pricing-list">
                  <li><FormattedMessage id='pricing-offer-3-item-1' defaultMessage='Comprehensive study' /></li>
                  <li><FormattedMessage id='pricing-offer-3-item-2' defaultMessage='Modeling (EPANET, SWMM, HEC-RAS, HEC-HMS...)' /></li>
                  <li><FormattedMessage id='pricing-offer-3-item-3' defaultMessage='GIS mapping' /></li>
                  <li><FormattedMessage id='pricing-offer-3-item-4' defaultMessage='Professional report' /></li>
                  <li><FormattedMessage id='pricing-offer-3-item-5' defaultMessage='Presentation of results' /></li>
                  <li><FormattedMessage id='pricing-offer-3-item-6' defaultMessage='30 days of technical support' /></li>
                  <li><FormattedMessage id='pricing-offer-3-item-7' defaultMessage='Unlimited revisions during the project' /></li>
                </ul>
              </article>

              <article className="pricing-card">
                <h3><FormattedMessage id='training-individual-title' defaultMessage='One-to-One Training' /></h3>
                <p className="pricing-price"><FormattedMessage id='training-individual-price' defaultMessage='From €20/hour' /></p>
                <ul className="pricing-list">
                  <li><FormattedMessage id='training-individual-item-1' defaultMessage='One-to-one lessons' /></li>
                  <li><FormattedMessage id='training-individual-item-2' defaultMessage='Practical exercises' /></li>
                  <li><FormattedMessage id='training-individual-item-3' defaultMessage='PDF materials' /></li>
                  <li><FormattedMessage id='training-individual-item-4' defaultMessage='Certificate of participation' /></li>
                </ul>
              </article>

              <article className="pricing-card">
                <h3><FormattedMessage id='training-professional-title' defaultMessage='Professional Training' /></h3>
                <p className="pricing-price"><FormattedMessage id='training-professional-price' defaultMessage='From €150' /></p>
                <ul className="pricing-list">
                  <li><FormattedMessage id='training-professional-item-1' defaultMessage='8 to 12 hours of training' /></li>
                  <li><FormattedMessage id='training-professional-item-2' defaultMessage='Practical case studies' /></li>
                  <li><FormattedMessage id='training-professional-item-3' defaultMessage='Real-world datasets' /></li>
                  <li><FormattedMessage id='training-professional-item-4' defaultMessage='Course materials' /></li>
                  <li><FormattedMessage id='training-professional-item-5' defaultMessage='Training certificate' /></li>
                  <li><FormattedMessage id='training-professional-item-6' defaultMessage='30 days of support' /></li>
                </ul>
              </article>

              <article className="pricing-card">
                <h3><FormattedMessage id='training-business-title' defaultMessage='Corporate Training' /></h3>
                <p className="pricing-price"><FormattedMessage id='training-business-price' defaultMessage='Custom quote' /></p>
                <ul className="pricing-list">
                  <li><FormattedMessage id='training-business-item-1' defaultMessage='Tailored training' /></li>
                  <li><FormattedMessage id='training-business-item-2' defaultMessage='In-person or remote' /></li>
                  <li><FormattedMessage id='training-business-item-3' defaultMessage='Adapted to your organization’s needs' /></li>
                  <li><FormattedMessage id='training-business-item-4' defaultMessage='Complete documentation' /></li>
                  <li><FormattedMessage id='training-business-item-5' defaultMessage='Post-training support' /></li>
                </ul>
              </article>
            </div>
          )}
        </section>

      </main>


      <ScrollToTop />

      <Footer />

    </div>
  )
}
export default Services;