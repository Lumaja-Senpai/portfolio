import React from 'react';
import '../../pages/About/AboutPage.css'
import { Link } from 'react-router-dom';
import cv from '../../cv/cv.pdf';
import { ButtomGet } from '../ButtomGet/ButtomGet';

/* Multi idioma */
import { FormattedMessage } from 'react-intl';

const About = () => (
    <section className="sobre-mi" id="sobre-mi">
        <h2 className="heading">
            <FormattedMessage
                id='about'
                defaultMessage='About me'
            />
        </h2>

        <div className="row container">
            <div className="columns" data-aos="fade-right" data-aos-delay="300">
                <h3>
                    <FormattedMessage
                        id='im'
                        defaultMessage='who I am'
                    />
                </h3>
                <h4>
                    <FormattedMessage
                        id='description'
                        defaultMessage='My name is Esteban Nahuel Carrizo and I am a full stack developer.'
                    />
                </h4>
                <p>
                    <FormattedMessage
                        id='my-description'
                        defaultMessage='I have been working on web designing and web development for 4 years. Constantly updating the technologies I already master, but also looking to learn new technologies to enrich my skills and improve my good practices as a developer.'
                    />
                </p>
                <ul>
                    <li>
                        <p>
                            <span>
                                <FormattedMessage
                                    id='years'
                                    defaultMessage='Age:'
                                />
                            </span>
                            25
                        </p>
                    </li>
                    <li>
                        <p>
                            <span>
                                <FormattedMessage id='hobbies' defaultMessage='Hobbies' />:{" "}
                            </span>
                            <FormattedMessage
                                id='hobbies-value'
                                defaultMessage='Cycling, volunteering, and documentary films'
                            />
                        </p>
                    </li>
                    <li>
                        <p><span>Email:</span> lucienjacquesmbengue@gmail.com</p>
                    </li>
                    <li>
                        <p>
                            <span>
                                <FormattedMessage
                                    id='from'
                                    defaultMessage='From:'
                                />
                            </span>
                            <FormattedMessage id='location' defaultMessage='Mboro, Senegal' />
                        </p>
                    </li>
                </ul>
                <div className="mas-info">
                    <a href={cv} target="_blank" rel="noopener noreferrer" download="cv.pdf" className="btn-codigo buttonDownload">
                        <FormattedMessage
                            id='btn-cv'
                            defaultMessage='Download CV'
                        />
                    </a>
                    <div className='mas-info-btn'>
                    <Link to="/about">
                        <ButtomGet/>
                    </Link>
                    </div>
                </div>
            </div>
            <div className="columns col-skill" data-aos="fade-left" data-aos-delay="650">
                <h3><FormattedMessage id='skills-title' defaultMessage='Skills' /></h3>
                <h4><FormattedMessage id='software-title' defaultMessage='Software' /></h4>
                <div className="skill">
                    <div>
                        <img alt="AutoCAD" className="icons-skils" src="https://img.icons8.com/color/96/000000/autocad.png" />
                        <h5>AutoCAD</h5>
                    </div>
                    <div>
                        <img alt="Civil 3D" className="icons-skils" src="https://damassets.autodesk.net/content/dam/autodesk/www/products/responsive-imagery/responsive-badges-free-trial/2020/civil-3d-2020-badge-150x150.png" />
                        <h5>Civil 3D</h5>
                    </div>
                    <div>
                        <img alt="COVADIS" className="icons-skils" src="https://tse4.mm.bing.net/th/id/OIP.CFbTwltxx1WsSVv_gTBVjwHaF7?cb=thfc1falcon2&pid=ImgDet&w=179&h=143&c=7&dpr=1.3&o=7&rm=3" />
                        <h5>COVADIS</h5>
                    </div>
                    <div>
                        <img alt="Robot Structural Analysis" className="icons-skils" src="https://images.ctfassets.net/v7wr16nrr0mz/gXjWuLEQCIUw3EsGGdw4Z/0abd19700c445b4b1adf5291e29d8c44/robot-structural-analysis-professional-simplified-product-icon.svg" />
                        <h5>Robot Structural Analysis</h5>
                    </div>
                    <div>
                        <img alt="Revit" className="icons-skils" src="https://gdm-catalog-fmapi-prod.imgix.net/ProductLogo/f361f281-6ee1-4167-b713-03a101a4a914.png?&w=3840" />
                        <h5>Revit</h5>
                    </div>
                    <div>
                        <img alt="SketchUp Pro" className="icons-skils" src="https://www.sketchupaustralia.com.au/wp-content/uploads/SketchUp-Mark-1200pxl-RGB.png" />
                        <h5>SketchUp Pro</h5>
                    </div>
                    <div>
                        <img alt="ArcGIS" className="icons-skils" src="https://www.esri.ca/content/dam/esrisites/en-us/common/icons/product-logos/ArcGIS-Pro.png" />
                        <h5>ArcGIS</h5>
                    </div>
                    <div>
                        <img alt="QGIS" className="icons-skils" src="https://qgis.org/img/logosign.svg" />
                        <h5>QGIS</h5>
                    </div>
                    <div>
                        <img alt="ENVI" className="icons-skils" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQK3tguT77dcZHNtAdGCH6IA8ReRpwpd5Nh7DfgdewGcQ&s=10" />
                        <h5>ENVI</h5>
                    </div>
                    <div>
                        <img alt="EPANET" className="icons-skils" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRJ8R7phXRt0nvB_ldvLWwb5c79gNcldUCX7HphNcMbJwfQWtyOwWqk7I&s=10" />
                        <h5>EPANET</h5>
                    </div>
                    <div>
                        <img alt="EPA SWMM" className="icons-skils" src="https://19january2017snapshot.epa.gov/sites/production/files/2016-10/swmm.png" />
                        <h5>EPA SWMM</h5>
                    </div>
                    <div>
                        <img alt="HEC-RAS" className="icons-skils" src="https://tse4.mm.bing.net/th/id/OIP.s0n6rN3ryQWydclYMhnz_QAAAA?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" />
                        <h5>HEC-RAS</h5>
                    </div>
                    <div>
                        <img alt="HEC-HMS" className="icons-skils" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSq02kVzn-sf7cXck7pb6f3J1p1pyPqYmL3RyrcrvMy0_6nMSOb5QiZRuo&s=10" />
                        <h5>HEC-HMS</h5>
                    </div>
                    <div>
                        <img alt="GMS" className="icons-skils" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHnh4RJE_1A7A-5b1gU3HHad_VclibhknAkWTRz-h-HQ&s" />
                        <h5>GMS</h5>
                    </div>
                    <div>
                        <img alt="PVsyst" className="icons-skils" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDN52eukv60BdzzoBKmi0iSYryx1DIJSiXDfCNcunXABHxRmTarLfdzDGb&s=10" />
                        <h5>PVsyst</h5>
                    </div>
                    <div>
                        <img alt="RETScreen Expert" className="icons-skils" src="https://silentinstallhq.com/wp-content/uploads/2023/01/RETScreen-Expert.jpeg" />
                        <h5>RETScreen Expert</h5>
                    </div>
                </div>
                <h4><FormattedMessage id='programming-languages-title' defaultMessage='Programming languages' /></h4>
                <div className="skill">
                    <div>
                        <img alt="Python" className="icons-skils" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" />
                        <h5>Python</h5>
                    </div>
                    <div>
                        <img alt="Fortran" className="icons-skils" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fortran/fortran-original.svg" />
                        <h5>Fortran</h5>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

export default React.memo(About);