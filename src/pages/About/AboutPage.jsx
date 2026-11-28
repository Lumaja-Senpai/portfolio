import React from 'react';
import './AboutPage.css'

/* Componet */
import HeaderPage from '../../components/Header/HeaderPage';
import Footer from '../../components/Footer/Footer';
// Particle background removed from About to show logos only on Home
import ScrollToTop from '../../components/ScrollToTop/ScrollToTop';
import cv from '../../cv/cv.pdf';

/* Multi idioma */
import { FormattedMessage } from 'react-intl';

/* Img */
import imgabout from '../../img/home.jpg';

const About = () => {

  function readMore() {
    let btnHide = document.querySelector("#btn-hide");
    let parrafoActive = document.querySelector(".parrafo-active");

    parrafoActive.classList.toggle("show");

    if (parrafoActive.classList.contains("show")) {
      btnHide.innerHTML = "↑";
    } else {
      btnHide.innerHTML = "Read more";
    }
  }

  return (
    <div>

      <HeaderPage />

      {/* ParticleBackground removed here */}

      <main>
        <section className="sobre-mi-seccion" id="sobre-mi">
          <div className="sobre-mi-container">
            <div className="sobre-mi-img-container">
              <img src={imgabout} alt="" className="sobre-mi-img" />
              
              <a href={cv} target="_blank" rel="noopener noreferrer" download="cv.pdf" className="btn-codigo cv buttonDownload">
                  <FormattedMessage
                      id='btn-cv'
                      defaultMessage='Download CV'
                  />
              </a>
            </div>
            <div className="sobre-mi-info">
              <p>
                <FormattedMessage
                  id='about-info-1'
                  defaultMessage="Hi, I'm Esteban Nahuel Carrizo, a student at the Technological University of Tucumán; I consider myself a person passionate about programming and web development since in 2020 I had the opportunity to get to know this world of the front-end and I was able to create my first web page only using HTML and CSS from there, I felt a great passion for web development, since you can do amazing things knowing how to use HTML, CSS, JavaScript and to this day I still feel that same passion when I create a web page."
                />
              </p>

              <div className="hide parrafo-active">
                <p>
                  <FormattedMessage
                    id='about-info-2'
                    defaultMessage='I consider myself a self-taught person since I like to be constantly learning day by day, both new technologies and new development methods that help me polish and raise my level of learning.'
                  />
                </p>

                <p>
                  <FormattedMessage
                    id='about-info-3'
                    defaultMessage="I have experience working as a freelance web designer and developer, which gave me the opportunity to work on many interesting projects, adapting to the client's needs and budget, which allowed me to improve my skills and knowledge; Additionally, I have also had the opportunity to be part of some online and face-to-face courses that helped me enrich my skills and learn a little more about this beautiful world of web development."
                  />
                </p>
              </div>

              <div className="btn-info">
                <div className="custom-btn btn-codigo" id="btn-hide" onClick={readMore}><span>Read more</span></div>
              </div>
            </div>

          </div>

          <div className="skill-seccion">
            <h1 className="heading">
              <FormattedMessage id='skills-title' defaultMessage='Skills' />
            </h1>
            <div className="skill-container">
              <div className="skill-card" data-aos="flip-left" data-aos-delay="300">
                <img alt="AutoCAD" className="skills-img icon-li" src="https://img.icons8.com/color/96/000000/autocad.png" title="AutoCAD" />
                <h2 className="skill-name">AutoCAD</h2>
                <p className="skill-info"><FormattedMessage id='skill-desc-autocad' defaultMessage='Design and drafting of hydraulic and rural infrastructure.' /></p>
              </div>
              <div className="skill-card" data-aos="flip-up" data-aos-delay="300">
                <img alt="Civil 3D" className="skills-img icon-li" src="https://damassets.autodesk.net/content/dam/autodesk/www/products/responsive-imagery/responsive-badges-free-trial/2020/civil-3d-2020-badge-150x150.png" title="Civil 3D" />
                <h2 className="skill-name">Civil 3D</h2>
                <p className="skill-info"><FormattedMessage id='skill-desc-civil-3d' defaultMessage='Modeling and design of water networks and rural roads.' /></p>
              </div>
              <div className="skill-card" data-aos="flip-right" data-aos-delay="300">
                <img alt="ArcGIS" className="skills-img icon-li" src="https://www.esri.ca/content/dam/esrisites/en-us/common/icons/product-logos/ArcGIS-Pro.png" title="ArcGIS" />
                <h2 className="skill-name">ArcGIS</h2>
                <p className="skill-info"><FormattedMessage id='skill-desc-arcgis' defaultMessage='Spatial analysis for hydro-agricultural planning and water resource management.' /></p>
              </div>
              <div className="skill-card" data-aos="flip-left" data-aos-delay="300">
                <img alt="QGIS" className="skills-img" src="https://qgis.org/img/logosign.svg" title="QGIS" />
                <h2 className="skill-name">QGIS</h2>
                <p className="skill-info"><FormattedMessage id='skill-desc-qgis' defaultMessage='Mapping and geospatial data processing for hydrology.' /></p>
              </div>
              <div className="skill-card" data-aos="flip-down" data-aos-delay="300">
                <img alt="HEC-RAS" className="skills-img" src="https://tse4.mm.bing.net/th/id/OIP.s0n6rN3ryQWydclYMhnz_QAAAA?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" title="HEC-RAS" />
                <h2 className="skill-name">HEC-RAS</h2>
                <p className="skill-info"><FormattedMessage id='skill-desc-hec-ras' defaultMessage='River-flow simulation and design of hydraulic structures.' /></p>
              </div>
              <div className="skill-card" data-aos="flip-right" data-aos-delay="300">
                <img alt="HEC-HMS" className="skills-img" src="https://tse3.mm.bing.net/th/id/OIP.sNHjnBsgPJadBh1SgYX5PgAAAA?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" title="HEC-HMS" />
                <h2 className="skill-name">HEC-HMS</h2>
                <p className="skill-info"><FormattedMessage id='skill-desc-hec-hms' defaultMessage='Watershed hydrologic modeling and flow forecasting.' /></p>
              </div>
              <div className="skill-card" data-aos="flip-right" data-aos-delay="300">
                <img alt="EPANET" className="skills-img" src="https://thf.bing.com/th/id/OIP.iBvWSrEwGWX9109OcWQ-EAAAAA?w=106&h=106&c=7&r=0&o=7&cb=thfc1falcon2&dpr=1.3&pid=1.7&rm=3" title="EPANET" />
                <h2 className="skill-name">EPANET</h2>
                <p className="skill-info"><FormattedMessage id='skill-desc-epanet' defaultMessage='Design and simulation of drinking-water distribution networks.' /></p>
              </div>
              <div className="skill-card" data-aos="flip-up" data-aos-delay="300">
                <img alt="SWMM" className="skills-img" src="https://19january2017snapshot.epa.gov/sites/production/files/2016-10/swmm.png" title="SWMM" />
                <h2 className="skill-name">SWMM</h2>
                <p className="skill-info"><FormattedMessage id='skill-desc-swmm' defaultMessage='Analysis of stormwater systems and urban drainage.' /></p>
              </div>
              <div className="skill-card" data-aos="flip-left" data-aos-delay="300">
                <img alt="Robot Structural Analysis" className="skills-img" src="https://images.ctfassets.net/v7wr16nrr0mz/gXjWuLEQCIUw3EsGGdw4Z/0abd19700c445b4b1adf5291e29d8c44/robot-structural-analysis-professional-simplified-product-icon.svg" title="Robot Structural Analysis" />
                <h2 className="skill-name">Robot Structural Analysis</h2>
                <p className="skill-info"><FormattedMessage id='skill-desc-robot' defaultMessage='Structural analysis and verification of hydraulic civil-engineering structures.' /></p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <ScrollToTop />

      <Footer />

    </div>
  )
}
export default About;