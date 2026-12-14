import fond from '../images/fond.jpg';
import ICONAWD from '../images/ICONAWD.png';
import billet from '../images/billet.png';
import billet1 from '../images/billet1.png';
import billet2 from '../images/billet2.png';
import billet4 from '../images/billet4.png';
import rhc from '../images/rhc.png';
import rhc1 from '../images/rhc1.png';
import awd from '../images/awd.png';
import Boxify from '../images/Boxify.png';

const PROJECTS = [
    // {
    //     title: "project.title",
    //     title2: "project.title2",
    // },
    {
        period: '2026',
        titleKey: 'project.boxify.title',
        descriptionKey: 'project.boxify.description',
        roleKey: 'project.boxify.role',
        technologies: ['React.js', 'Laravel', 'UML', 'Figma', 'SQL', 'OTP'],
        gallery: [fond, Boxify],
        imageAltKey: 'project.boxify.imageAlt',
        url: 'https://github.com/emmanuelngompe/boxify',
        githubUrl: 'https://github.com/emmanuelngompe/boxify',
    },
    {
        period: '2025',
        titleKey: 'project.awdpay.title',
        descriptionKey: 'project.awdpay.description',
        roleKey: 'project.awdpay.role',
        technologies: ['React', 'Postman', 'Tailwind CSS', 'Figma'],
        gallery: [ICONAWD, awd],
        imageAltKey: 'project.awdpay.imageAlt',
        url: 'https://awdpay.com',
    },
    {
        period: 'Aout 2026',
        titleKey: 'project.wedding.title',
        descriptionKey: 'project.wedding.description',
        roleKey: 'project.wedding.role',
        technologies: ['React.js', 'Node.js', 'Vercel'],
        gallery: [billet, billet1, billet2, billet4],
        imageAltKey: 'project.wedding.imageAlt',
        url: 'https://billet-mariage-dave.vercel.app/',
    },
    {
        period: '2026',
        titleKey: 'project.rhc.title',
        descriptionKey: 'project.rhc.description',
        roleKey: 'project.rhc.role',
        technologies: ['WordPress', 'Elementor', 'Hostinger'],
        gallery: [rhc, rhc1],
        imageAltKey: 'project.rhc.imageAlt',
        url: 'https://risinghopecommunity.com',
    },
];

export default PROJECTS;