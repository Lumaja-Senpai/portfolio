import React from 'react';
import '../../pages/Project/ProjectPage.css'

/* Multi idioma */
import { FormattedMessage } from 'react-intl';

const linkedinProjects = 'https://www.linkedin.com/in/lumaja/details/projects/';

const Project = () => (
    <section className="proyectos" id="proyectos">
        <h2 className="heading">
            <FormattedMessage
                id='projects'
                defaultMessage='Projects'
            />
        </h2>
        <div className="project-link-panel" data-aos="fade-up">
            <p>
                <FormattedMessage
                    id='projects-link-description'
                    defaultMessage='Explore my projects and technical work on LinkedIn.'
                />
            </p>
            <a className="custom-btn btn" href={linkedinProjects} target="_blank" rel="noopener noreferrer">
                <FormattedMessage
                    id='projects-link-button'
                    defaultMessage='View my projects on LinkedIn'
                />
            </a>
        </div>
    </section>
);

export default React.memo(Project);
