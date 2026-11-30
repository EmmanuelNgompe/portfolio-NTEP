import '../style/project.css';
import PROJECTS from '../data/projects';
import { useLanguage } from '../i18n/LanguageContext';
import { useState } from 'react';

function Project() {
    const { t } = useLanguage();
    const [selectedProject, setSelectedProject] = useState(PROJECTS[0].titleKey);

    return (
        <main className="projects-page page-enter">
            <h1 className="projects-page__title">{t('project.title')}</h1>
            <div className="projects-list">
                {PROJECTS.map((project) => (
                    <article
                        className={`project-card${selectedProject === project.titleKey ? ' project-card--selected' : ''}`}
                        key={project.titleKey}
                        data-reveal
                        onMouseEnter={() => setSelectedProject(project.titleKey)}
                        onFocus={() => setSelectedProject(project.titleKey)}
                    >
                        <time className="project-card__period">{project.period}</time>
                        <div className="project-card__content">
                            <h2 className="project-card__title">{t(project.titleKey)}</h2>
                            <p className="project-card__description">{t(project.descriptionKey)}</p>
                            <p className="project-card__role">
                                <span>{t('project.roleLabel')}</span> {t(project.roleKey)}
                            </p>
                            <ul className="project-card__technologies" aria-label={t('project.technologyLabel')}>
                                {project.technologies.map((technology) => (
                                    <li className="project-card__technology" key={technology}>
                                        {technology}
                                    </li>
                                ))}
                            </ul>
                            <div className="project-card__links">
                                {project.githubUrl && (
                                    <a
                                        className="project-card__link"
                                        href={project.githubUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`${t('project.github')} ${t(project.titleKey)} (${t('project.newTab')})`}
                                    >
                                        {t('project.github')} <span aria-hidden="true">↗</span>
                                    </a>
                                )}
                                <a
                                    className="project-card__link"
                                    href={project.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`${t('project.demo')} ${t(project.titleKey)} (${t('project.newTab')})`}
                                >
                                    {t('project.demo')} <span aria-hidden="true">↗</span>
                                </a>
                            </div>
                            {project.gallery?.length > 0 && (
                                <div className="project-card__gallery" aria-label={t(project.imageAltKey)}>
                                    {project.gallery.map((image, index) => (
                                        <figure className="project-card__figure" key={`${project.titleKey}-${index}`}>
                                            <img
                                                src={image}
                                                alt={`${t(project.imageAltKey)} ${index + 1}`}
                                                loading="lazy"
                                            />
                                        </figure>
                                    ))}
                                </div>
                            )}
                        </div>
                    </article>
                ))}
            </div>
        </main>
    );
}

export default Project;