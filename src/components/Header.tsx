import React from 'react';
import StaggeredMenu from './StaggeredMenu';

const Header = () => {
  const navigation = [
    { label: 'Services', link: '/services' },
    { label: 'Dolomites', link: '/dolomites' },
    { label: 'Accessibility Checker', link: '/venice-hotel-accessibility-checker' },
    { label: 'Pricing', link: '/pricing' },
    { label: 'Contact', link: '/contact' },
    { label: 'Book Now', link: '/pricing' }
  ];

  const socialItems = [
    { label: 'Instagram', link: 'https://www.instagram.com/venice2trieste/' },
    { label: 'Facebook', link: 'https://www.facebook.com/Venice2Trieste/' },
    { label: 'Email', link: 'mailto:info@venice2trieste.com' }
  ];

  return (
    <StaggeredMenu
      position="right"
      colors={['#14b8a6', '#0d9488']}
      items={navigation}
      socialItems={socialItems}
      displaySocials={true}
      displayItemNumbering={true}
      logoUrl="/logo_no_background.png"
      menuButtonColor="#ffffff"
      openMenuButtonColor="#ffffff"
      accentColor="#14b8a6"
      changeMenuColorOnOpen={false}
      isFixed={true}
    />
  );
};

export default Header;