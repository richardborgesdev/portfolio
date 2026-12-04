import React from 'react';

const StructuredData = () => {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Richard Borges',
    jobTitle: 'Senior Software Engineer II',
    description:
      'Fullstack & AI Engineer with 13+ years building products end to end. Senior Software Engineer II at Jusbrasil (Jus IA).',
    url: 'https://richardborgesdev.github.io/portfolio/',
    image: 'https://avatars.githubusercontent.com/u/19519036?v=4',
    sameAs: [
      'https://www.linkedin.com/in/richardborgesdev',
      'https://github.com/richardborgesdev',
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Joinville',
      addressRegion: 'Santa Catarina',
      addressCountry: 'Brazil',
    },
    worksFor: {
      '@type': 'Organization',
      name: 'Jusbrasil',
    },
    alumniOf: [
      {
        '@type': 'EducationalOrganization',
        name: 'State University of Santa Catarina (UDESC)',
      },
      {
        '@type': 'EducationalOrganization',
        name: 'Centro Universitário Senac',
      },
    ],
    knowsAbout: [
      'AI Engineering',
      'AI Agents',
      'Multi-agent Systems',
      'Model Context Protocol',
      'Context Engineering',
      'Fullstack Development',
      'TypeScript',
      'Node.js',
      'Software Architecture',
    ],
    email: 'rbdevcontact@gmail.com',
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
};

export default StructuredData;
