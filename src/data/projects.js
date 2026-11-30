import fond from '../images/fond.jpg';
import ICONAWD from '../images/ICONAWD.png';
import billet from '../images/billet.png';
import projectMockup from '../images/project.png';

const PROJECTS = [
    {
        period: '2025',
        titleKey: 'project.boxify.title',
        descriptionKey: 'project.boxify.description',
        roleKey: 'project.boxify.role',
        technologies: ['React.js', 'Laravel', 'UML', 'Figma', 'SQL', 'OTP'],
        gallery: [projectMockup, fond],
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
        gallery: [ICONAWD, projectMockup],
        imageAltKey: 'project.awdpay.imageAlt',
        url: 'https://awdpay.com',
    },
    {
        period: '2025',
        titleKey: 'project.wedding.title',
        descriptionKey: 'project.wedding.description',
        roleKey: 'project.wedding.role',
        technologies: ['React.js', 'Node.js', 'Vercel'],
        gallery: [billet, projectMockup],
        imageAltKey: 'project.wedding.imageAlt',
        url: 'https://billet-mariage-dave.vercel.app/',
    },
    {
        period: '2024',
        titleKey: 'project.rhc.title',
        descriptionKey: 'project.rhc.description',
        roleKey: 'project.rhc.role',
        technologies: ['WordPress', 'Elementor', 'Hostinger'],
        gallery: [fond, projectMockup],
        imageAltKey: 'project.rhc.imageAlt',
        url: 'https://risinghopecommunity.com',
    },
];

export default PROJECTS;