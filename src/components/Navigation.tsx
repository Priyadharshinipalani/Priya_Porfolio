import { useState } from 'react';
import { Box, AppBar, Toolbar, Button } from '@mui/material';

export default function Navigation() {
  const [activeSection, setActiveSection] = useState('home');

  const sections = ['Home', 'About', 'Experience', 'Skills', 'Projects', 'Contact'];

  const scrollToSection = (section: string) => {
    setActiveSection(section.toLowerCase());
    const element = document.getElementById(section.toLowerCase());
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        backdropFilter: 'blur(10px)',
        boxShadow: 'none',
        borderBottom: '1px solid rgba(239, 68, 68, 0.1)',
      }}
    >
      <Toolbar sx={{ justifyContent: 'flex-end', gap: 2 }}>
        {sections.map((section) => (
          <Button
            key={section}
            onClick={() => scrollToSection(section)}
            sx={{
              color: activeSection === section.toLowerCase() ? '#ef4444' : '#fff',
              fontSize: '0.95rem',
              fontWeight: 500,
              textTransform: 'none',
              '&:hover': {
                color: '#ef4444',
                backgroundColor: 'transparent',
              },
            }}
          >
            {section}
          </Button>
        ))}
      </Toolbar>
    </AppBar>
  );
}
