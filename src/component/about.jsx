import '../style/about.css';
import { useLanguage } from '../i18n/LanguageContext';
import { useState } from 'react';
import BLOG_POSTS from '../data/blogPosts';


const ABOUT_CONTENT = {
    photo: '/emmanuel.jpg',
    photoAlt: 'NGOMPE Emmanuel, concepteur - develloppeur d\'application full stack',
    cvHref: '/cv-emmanuel-ngompe.pdf',
    cvLabel: '→ See my CV',
    profileHeading: 'Profil',
    biography: [
  `Bonjour ! Je suis NGOMPE Emmanuel.`,

  `J'aime construire des choses. Pas juste coder pour coder, mais décortiquer un besoin, un problème, une situation réelle, et imaginer la solution qui va avec. C'est là que je suis le plus à l'aise : quand j'étudie, je réfléchis, je modélise, et que petit à petit, une idée devient un vrai logiciel utile pour quelqu'un.`,

  `Je suis étudiant en génie logiciel, niveau 3. Je crée des solutions logicielles adaptées aux besoins de mes clients. Je suis maniaque sur un point : l'esthétique et l'expérience utilisateur. Pour moi, un bon produit, ce n'est pas seulement un produit qui marche, c'est un produit qui est agréable à utiliser, beau à regarder, et simple à comprendre. C'est ce petit détail qui fait la différence entre un logiciel qu'on subit et un logiciel qu'on aime utiliser.`,

  `Mon parcours a commencé un peu comme un film. Petit, j'admirais les hackers pros à la télé, ceux qui semblaient tout maîtriser. Au lycée, je me suis rendu compte que j'avais une vraie aisance en algo, et tout le monde autour de moi me disait que l'informatique, c'était l'avenir. Ils avaient raison. J'y suis entré par admiration, j'y suis resté par passion.`,

  `Aujourd'hui, je touche à beaucoup de choses : React, Node.js, Spring Boot, SQL, MongoDB, Docker, Figma, PowerAMC... Je suis encore en découverte sur Go, C++, PostgreSQL ou Oracle, mais mon terrain de jeu préféré reste le design et un peu de backend. Le frontend, je l'aime, même si c'est parfois chiant à faire. Mais quand l'interface prend forme et qu'elle est propre, fluide, pixel près, ça vaut le coup.`,

  `Actuellement, je suis en cours et je travaille sur des projets personnels, tout en chassant la moindre tâche qui passe devant moi. Je travaille notamment sur un logiciel de gestion complet, avec comptabilité, trésorerie et suivi de séances. Je ne vais pas trop en dévoiler pour l'instant, mais c'est le genre de projet qui me pousse à donner le meilleur de moi-même : penser comme un utilisateur, construire comme un ingénieur.`,

  `En dehors du code, on me trouve généralement en train de lire, l'actualités manga, l'actualités du monde de la tech , de faire de la musique, de composer au piano, ou tout simplement de visionner des choses qui m'inspirent.`,

  `Originaire de l'Ouest  Cameroun, je vis aujourd'hui à Yaoundé, et je construis pas à pas un parcours prometteur. Bosseur, sérieux et professionnel, c'est comme ça que j'aime travailler : avec le cœur, avec rigueur, et avec l'envie de créer des solutions qui comptent vraiment.`,
],
    contactsHeading: 'Contacts',
    contactInvitation:
        'Pour une collaboration, un projet ou simplement échanger, contactez-moi.',
    contacts: [
        {
            id: 'whatsapp',
            label: 'WhatsApp (+237)',
            href: 'https://wa.me/237658476252?text=Bonjour%20Emmanuel',
            icon: 'whatsapp',
            external: true,
        },
        {
            id: 'github',
            label: 'GitHub',
            href: 'https://github.com/emmanuelngompe',
            icon: 'github',
            external: true,
        },
        {
            id: 'linkedin',
            label: 'LinkedIn',
            href: 'https://www.linkedin.com/in/emmanuel-ngompe/',
            icon: 'linkedin',
            external: true,
        },
        {
            id: 'instagram',
            label: 'Instagram',
            href: 'https://www.instagram.com/godsonfdd/',
            icon: 'instagram',
            external: true,
        },
        {
            id: 'phone',
            label: 'Appel direct',
            href: 'tel:+237658476252',
            icon: 'phone',
            external: false,
        },
    ],
    skills: [
        {
            labelKey: 'about.skills.languages',
            items: ['about.skill.javascript', 'about.skill.php', 'about.skill.java'],
        },
        {
            labelKey: 'about.skills.frameworks',
            items: [
                'about.skill.react',
                'about.skill.node',
                'about.skill.spring',
                'about.skill.laravel',
                'about.skill.tailwind',
            ],
        },
        {
            labelKey: 'about.skills.databases',
            items: ['about.skill.sql', 'about.skill.mongodb'],
        },
        {
            labelKey: 'about.skills.tools',
            items: [
                'about.skill.docker',
                'about.skill.figma',
                'about.skill.poweramc',
                'about.skill.postman',
                'about.skill.vercel',
                'about.skill.wordpress',
                'about.skill.elementor',
                'about.skill.hostinger',
            ],
        },
        {
            labelKey: 'about.skills.methods',
            items: [
                'about.skill.requirements',
                'about.skill.uml',
                'about.skill.uiux',
                'about.skill.testing',
            ],
        },
        {
            labelKey: 'about.skills.learning',
            items: ['about.skill.go', 'about.skill.cpp', 'about.skill.postgresql', 'about.skill.oracle'],
        },
    ],
};


function ContactIcon({ name }) {
    const iconPaths = {
        whatsapp: (
            <>
                <path d="M20 11.5a8 8 0 0 1-11.8 7l-4.2 1 1.1-4A8 8 0 1 1 20 11.5Z" />
                <path d="M8.5 8.5c.4 2.5 2.5 4.6 5 5l1-1 2 1c-.2 1.2-1 1.8-2.2 1.7-3.5-.5-6.2-3.2-6.7-6.7-.1-1.2.5-2 1.7-2.2l1 2-1 1.2Z" />
            </>
        ),
        github: (
            <>
                <path d="m8 8-4 4 4 4m8-8 4 4-4 4m-2-10-4 12" />
            </>
        ),
        linkedin: (
            <>
                <rect x="3" y="4" width="18" height="16" rx="2" />
                <circle cx="8" cy="9" r="1.2" />
                <path d="M8 12v4m4-4v4m0-2a2 2 0 0 1 4 0v2" />
            </>
        ),
        instagram: (
            <>
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r=".75" fill="currentColor" stroke="none" />
            </>
        ),
        phone: <path d="m7 3 3 1-1 4-2 .5a14 14 0 0 0 8.5 8.5l.5-2 4-1 1 3c.3 1-.2 2-1.2 2.4A5 5 0 0 1 17 20C9.8 18.3 5.7 14.2 4 7a5 5 0 0 1 .6-3.8C5 3 6 2.7 7 3Z" />,
    };

    return (
        <svg
            aria-hidden="true"
            className="about-contact__icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            focusable="false"
        >
            {iconPaths[name]}
        </svg>
    );
}

function About() {
    const [showMore, setShowMore] = useState(false);
    const { t, language } = useLanguage();
    const paragraphs = t('about.biography', { returnObjects: true });
    const visibleParagraphs = showMore ? paragraphs : paragraphs.slice(0, 3);

    const whatsappHref = `https://wa.me/237658476252?text=${encodeURIComponent(
        language === 'fr'
            ? 'Bonjour Emmanuel, j’aimerais discuter de mon projet.'
            : 'Hello Emmanuel, I would like to discuss my project.'
    )}`;
    return (
        <main className="about-page page-enter">
            <div className="about-page__content">
                <figure className="about-photo" data-reveal>
                    <img
                        src={ABOUT_CONTENT.photo}
                        alt={t('about.photoAlt')}
                        width="960"
                        height="1280"
                        loading="lazy"
                    />
                    <a className="about-photo__cv" href={ABOUT_CONTENT.cvHref}>
                        <svg
                            aria-hidden="true"
                            className="about-photo__cv-icon"
                            viewBox="0 0 20 20"
                            fill="none"
                        >
                            <path
                                d="M5.75 2.75h5.5l4 4v10.5H5.75V2.75Z"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinejoin="round"
                            />
                            <path
                                d="M11.25 2.75v4h4m-7 4h4.5m-4.5 3h4.5"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                        {t('about.cvLabel')}
                        <span aria-hidden="true">→</span>
                    </a>
                </figure>

                <section
                    className="about-profile"
                    aria-labelledby="about-profile-heading"
                    data-reveal
                >
                    <h1 id="about-profile-heading">{t('about.profileHeading')}</h1>

                    <div>
                        {visibleParagraphs.map((paragraph, index) => (
                            <p key={index}>{paragraph}</p>
                        ))}
                    </div>

                    <button
                        type="button"
                        className="about-profile__toggle"
                        onClick={() => setShowMore(!showMore)}
                        aria-expanded={showMore}
                    >
                        {showMore ? 'Voir moins ↑' : 'Voir plus ↓'}
                    </button>
                </section>
            </div>

            <aside
                className="about-contacts"
                id="contacts"
                aria-labelledby="about-contacts-heading"
                data-reveal
            >
                <section aria-labelledby="about-contacts-heading">
                    <h2 id="about-contacts-heading">{t('about.contactsHeading')}</h2>
                    <p>{t('about.invitation')}</p>
                    <ul className="about-contact-list">
                        {ABOUT_CONTENT.contacts.map((contact) => (
                            <li key={contact.id}>
                                <a
                                    className="about-contact"
                                    href={contact.id === 'whatsapp' ? whatsappHref : contact.href}
                                    target={contact.external ? '_blank' : undefined}
                                    rel={contact.external ? 'noopener noreferrer' : undefined}
                                >
                                    <ContactIcon name={contact.icon} />
                                    <span>{t(`about.${contact.id}`)}</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </section>
                <section className="about-skills" aria-labelledby="about-skills-heading">
                    <h2 id="about-skills-heading">{t('about.skillsHeading')}</h2>
                    {ABOUT_CONTENT.skills.map(({ labelKey, items }) => (
                        <div className="about-skills__group" key={labelKey}>
                            <h3>{t(labelKey)}</h3>
                            <ul className="about-skills__list">
                                {items.map((itemKey) => (
                                    <li key={itemKey}>{t(itemKey)}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </section>
            </aside>

            <section className="about-blog" id="blog" aria-labelledby="about-blog-heading">
                <header className="about-blog__header">
                    <h2 id="about-blog-heading">Blog</h2>
                    <p>
                        {language === 'fr'
                            ? 'Articles et réflexions autour du développement, du design et des projets.'
                            : 'Articles and thoughts on development, design, and building projects.'}
                    </p>
                </header>
                <div className="about-blog__list">
                    {BLOG_POSTS.map((post) => {
                        const title = post.title[language];

                        return (
                            <article
                                className="about-blog__entry"
                                key={post.id}
                                aria-labelledby={`blog-title-${post.id}`}
                            >
                                <a
                                    className="about-blog__entry-link"
                                    href={post.url}
                                    aria-labelledby={`blog-title-${post.id}`}
                                >
                                    <div className="about-blog__thumbnail">
                                        <img
                                            src={post.thumbnail}
                                            alt={post.thumbnailAlt[language]}
                                            loading="lazy"
                                            decoding="async"
                                        />
                                    </div>
                                    <div className="about-blog__content">
                                        <span className="about-blog__sample">
                                            {language === 'fr' ? 'Exemple' : 'Sample'}
                                        </span>
                                        <h3 id={`blog-title-${post.id}`}>
                                            {title}
                                            <span aria-hidden="true">↗</span>
                                        </h3>
                                        <p>{post.summary[language]}</p>
                                        <ul
                                            className="about-blog__tags"
                                            aria-label={language === 'fr' ? 'Sujets' : 'Topics'}
                                        >
                                            {post.tags.map((tag) => (
                                                <li key={tag}>{tag}</li>
                                            ))}
                                        </ul>
                                    </div>
                                </a>
                            </article>
                        );
                    })}
                </div>
            </section>
        </main>
    );
}

export default About;