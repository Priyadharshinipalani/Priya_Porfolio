import { Box, Typography, Card, CardContent, Button } from '@mui/material';
import { Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react';

export default function Contact() {
  return (
    <Box
      id="contact"
      sx={{
        minHeight: '80vh',
        py: 10,
        px: 3,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      <Typography
        variant="h2"
        sx={{
          fontSize: { xs: '2.5rem', md: '3.5rem' },
          fontWeight: 700,
          color: '#fff',
          textAlign: 'center',
          mb: 8,
        }}
      >
        Get In <span style={{ color: '#C11C84' }}>Touch</span>
      </Typography>

      <Card
        sx={{
          backgroundColor: 'rgba(30, 20, 20, 0.6)',
          backdropFilter: 'blur(10px)',
          border: '1px solid #C11C84',
          borderRadius: '16px',
          maxWidth: '600px',
          mx: 'auto',
          width: '100%',
        }}
      >
        <CardContent sx={{ p: 5 }}>
          <Typography
            sx={{
              color: '#d1d5db',
              textAlign: 'center',
              mb: 4,
              fontSize: '1.1rem',
              lineHeight: 1.8,
            }}
          >
            I'm always interested in hearing about new projects and opportunities.
            Feel free to reach out!
          </Typography>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, mb: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Mail size={22} color="#C11C84" />
              <Typography sx={{ color: '#d1d5db', fontSize: '1rem' }}>
                priyadharshinipalani4@gmail.com
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Phone size={22} color="#C11C84" />
              <Typography sx={{ color: '#d1d5db', fontSize: '1rem' }}>
                +91 7598680920
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <MapPin size={22} color="#C11C84" />
              <Typography sx={{ color: '#d1d5db', fontSize: '1rem' }}>
                Bengaluru, India
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
            <Button
              variant="contained"
              href="mailto:priyadharshinipalani4@gmail.com"
              sx={{
                backgroundColor: '#C11C84',
                color: '#fff',
                px: 4,
                py: 1.5,
                textTransform: 'none',
                fontSize: '1rem',
                borderRadius: '8px',
                '&:hover': {
                  backgroundColor: '#dc2626',
                },
              }}
            >
              Send Email
            </Button>
            <Button
              variant="outlined"
              href="https://linkedin.com/in/priyadharshinipalani4"
              target="_blank"
              sx={{
                borderColor: '#C11C84',
                color: '#C11C84',
                px: 4,
                py: 1.5,
                textTransform: 'none',
                fontSize: '1rem',
                borderRadius: '8px',
                '&:hover': {
                  borderColor: '#dc2626',
                  backgroundColor: 'rgba(239, 68, 68, 0.1)',
                },
              }}
            >
              LinkedIn
            </Button>
          </Box>
        </CardContent>
      </Card>

      <Typography
        sx={{
          textAlign: 'center',
          color: '#6b7280',
          mt: 8,
          fontSize: '0.9rem',
        }}
      >
        © 2025 Priyadharshini Palani. All rights reserved.
      </Typography>
    </Box>
  );
}
