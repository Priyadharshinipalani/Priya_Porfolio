import { Box, Typography, Button, IconButton } from '@mui/material';
import { Mail, Phone, Linkedin, ChevronDown, Github } from 'lucide-react';

export default function Hero() {
  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Box
      id="home"
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        px: 3,
        position: 'relative',
      }}
    >
      <Typography
        variant="h1"
        sx={{
          fontSize: { xs: '3rem', md: '5rem', lg: '6rem' },
          fontWeight: 700,
          mb: 2,
          color: '#fff',
          animation: 'fadeInUp 1s ease-out',
        }}
      >
        Hi, I'm <span style={{ color: '#C11C84' }}>Priyadharshini</span>
      </Typography>

      <Typography
        variant="h4"
        sx={{
          fontSize: { xs: '1.5rem', md: '2rem' },
          color: '#9ca3af',
          mb: 3,
          fontWeight: 400,
          animation: 'fadeInUp 1s ease-out 0.2s',
          animationFillMode: 'backwards',
        }}
      >
        ASP .NET MVC Developer
      </Typography>

      <Typography
        sx={{
          fontSize: { xs: '1rem', md: '1.1rem' },
          color: '#6b7280',
          maxWidth: '800px',
          mb: 5,
          lineHeight: 1.8,
          animation: 'fadeInUp 1s ease-out 0.4s',
          animationFillMode: 'backwards',
        }}
      >
        A skilled Developer with experience in building scalable and user-friendly applications.
        Proficient in ASP.NET MVC, C#, and modern web technologies.
      </Typography>

      <Box
        sx={{
          display: 'flex',
          gap: 3,
          alignItems: 'center',
          mb: 4,
          animation: 'fadeInUp 1s ease-out 0.6s',
          animationFillMode: 'backwards',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}
      >
        <Button
          variant="contained"
          size="large"
          onClick={() => {
            const element = document.getElementById('contact');
            if (element) element.scrollIntoView({ behavior: 'smooth' });
          }}
          sx={{
            backgroundColor: '#C11C84',
            color: '#fff',
            px: 4,
            py: 1.5,
            fontSize: '1rem',
            textTransform: 'none',
            borderRadius: '8px',
            '&:hover': {
              backgroundColor: '#dc2626',
            },
          }}
        >
          Get In Touch
        </Button>

        <IconButton
          href="https://github.com"
          target="_blank"
          sx={{
            color: '#fff',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            '&:hover': {
              borderColor: '#ef4444',
              backgroundColor: 'rgba(239, 68, 68, 0.1)',
            },
          }}
        >
          <Github size={20} />
        </IconButton>

        <IconButton
          href="https://linkedin.com/in/priyadharshinipalani4"
          target="_blank"
          sx={{
            color: '#fff',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            '&:hover': {
              borderColor: '#ef4444',
              backgroundColor: 'rgba(239, 68, 68, 0.1)',
            },
          }}
        >
          <Linkedin size={20} />
        </IconButton>

        <IconButton
          href="mailto:priyadharshinipalani4@gmail.com"
          sx={{
            color: '#fff',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            '&:hover': {
              borderColor: '#ef4444',
              backgroundColor: 'rgba(239, 68, 68, 0.1)',
            },
          }}
        >
          <Mail size={20} />
        </IconButton>
      </Box>

      <IconButton
        onClick={scrollToAbout}
        sx={{
          position: 'absolute',
          bottom: 40,
          color: '#C11C84',
          animation: 'bounce 2s infinite',
        }}
      >
        <ChevronDown size={32} />
      </IconButton>
    </Box>
  );
}
