import boxifyThumbnail from '../images/fond.jpg';
import paymentThumbnail from '../images/ICONAWD.png';
import weddingThumbnail from '../images/billet1.png';

// Add each new post as a unique HTML file in public/static/blog/, then update
// both language versions, thumbnail, alt text, tags, and its /static/blog/ URL.
const BLOG_POSTS = [
    {
        id: 'user-needs-and-uml',
        title: {
            fr: 'De l’analyse du besoin à la modélisation UML',
            en: 'From user needs to UML modeling',
        },
        summary: {
            fr: 'Quelques repères pour clarifier un problème, définir les besoins et préparer la conception d’une application.',
            en: 'A few practical steps to clarify a problem, define requirements, and prepare an application design.',
        },
        thumbnail: boxifyThumbnail,
        thumbnailAlt: {
            fr: 'Aperçu d’une application de gestion de colis',
            en: 'Preview of a parcel management application',
        },
        tags: ['Analyse', 'UML', 'Conception'],
        url: '/static/blog/user-needs-and-uml.html',
    },
    {
        id: 'thoughtful-payment-interface',
        title: {
            fr: 'Concevoir une interface de paiement plus claire',
            en: 'Designing a clearer payment interface',
        },
        summary: {
            fr: 'Hiérarchie visuelle, retours utiles et parcours simples : des détails qui rendent une expérience de paiement plus rassurante.',
            en: 'Visual hierarchy, helpful feedback, and simple journeys: details that make a payment experience feel more reassuring.',
        },
        thumbnail: paymentThumbnail,
        thumbnailAlt: {
            fr: 'Aperçu d’une interface de paiement',
            en: 'Preview of a payment interface',
        },
        tags: ['UI/UX', 'Figma', 'Tests'],
        url: '/static/blog/thoughtful-payment-interface.html',
    },
    {
        id: 'responsive-react-experience',
        title: {
            fr: 'Créer une expérience web responsive avec React',
            en: 'Building a responsive web experience with React',
        },
        summary: {
            fr: 'Organiser les composants et adapter les écrans pour garder une interface fluide, claire et agréable sur mobile.',
            en: 'Organize components and adapt layouts to keep an interface clear, fluid, and comfortable on mobile.',
        },
        thumbnail: weddingThumbnail,
        thumbnailAlt: {
            fr: 'Aperçu d’une invitation numérique responsive',
            en: 'Preview of a responsive digital invitation',
        },
        tags: ['React', 'Responsive', 'Interface'],
        url: '/static/blog/responsive-react-experience.html',
    },
];

export default BLOG_POSTS;
