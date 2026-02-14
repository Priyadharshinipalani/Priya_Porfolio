import { Box, Typography, Grid, Card, CardContent } from '@mui/material';
import { GraduationCap, Phone, Mail, MapPin } from 'lucide-react';

export default function About() {
  return (
    <Box
      id="about"
      sx={{
        minHeight: '100vh',
        py: 10,
        px: 3,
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
        About <span style={{ color: '#C11C84' }}>Me</span>
      </Typography>

      <Grid container spacing={4} maxWidth="1200px" mx="auto">
        <Grid item xs={12} md={6}>
          <Card
            sx={{
              backgroundColor: 'rgba(30, 20, 20, 0.6)',
              backdropFilter: 'blur(10px)',
              border: '1px solid #C11C84',
              borderRadius: '16px',
              height: '100%',
              transition: 'all 0.3s',
              '&:hover': {
                borderColor: 'rgba(239, 68, 68, 0.5)',
                transform: 'translateY(-5px)',
              },
            }}
          >
            <CardContent sx={{ p: 4 }}>
              <Typography
                variant="h5"
                sx={{
                  color: '#C11C84',
                  mb: 3,
                  fontWeight: 600,
                }}
              >
                Profile
              </Typography>
              <Typography
                sx={{
                  color: '#d1d5db',
                  lineHeight: 1.8,
                  fontSize: '1rem',
                }}
              >
                I am a passionate Software Developer with a strong foundation in building modern web applications.
                With experience in ASP.NET MVC, C#, and SQL Server, I specialize in creating intuitive user
                interfaces and seamless user experiences using cutting-edge technologies.
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card
            sx={{
              backgroundColor: 'rgba(30, 20, 20, 0.6)',
              backdropFilter: 'blur(10px)',
              border: '1px solid #C11C84',
              borderRadius: '16px',
              height: '100%',
              transition: 'all 0.3s',
              '&:hover': {
                borderColor: 'rgba(239, 68, 68, 0.5)',
                transform: 'translateY(-5px)',
              },
            }}
          >
            <CardContent sx={{ p: 4 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <GraduationCap size={24} color="#C11C84" style={{ marginRight: 8 }} />
                <Typography
                  variant="h5"
                  sx={{
                    color: '#C11C84',
                    fontWeight: 600,
                  }}
                >
                  Education
                </Typography>
              </Box>
              <Typography
                sx={{
                  color: '#C11C84',
                  fontSize: '0.9rem',
                  mb: 1,
                }}
              >
                2019 - 2022
              </Typography>
              <Typography
                variant="h6"
                sx={{
                  color: '#fff',
                  fontWeight: 600,
                  mb: 1,
                }}
              >
                Diploma in IT, Networking & Cloud Computing
              </Typography>
              <Typography
                sx={{
                  color: '#9ca3af',
                  fontSize: '0.95rem',
                }}
              >
                National Skills and Training Institute - Bengaluru, India
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card
            sx={{
              backgroundColor: 'rgba(30, 20, 20, 0.6)',
              backdropFilter: 'blur(10px)',
              border: '1px solid #C11C84',
              borderRadius: '16px',
              height: '100%',
              transition: 'all 0.3s',
              '&:hover': {
                borderColor: 'rgba(239, 68, 68, 0.5)',
                transform: 'translateY(-5px)',
              },
            }}
          >
            <CardContent sx={{ p: 4 }}>
              <Typography
                variant="h5"
                sx={{
                  color: '#C11C84',
                  mb: 3,
                  fontWeight: 600,
                }}
              >
                Contact Info
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Phone size={20} color="#C11C84" />
                  <Typography sx={{ color: '#d1d5db' }}>7598680920</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Mail size={20} color="#C11C84" />
                  <Typography sx={{ color: '#d1d5db', fontSize: '0.95rem' }}>
                    priyadharshinipalani4@gmail.com
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <MapPin size={20} color="#C11C84" />
                  <Typography sx={{ color: '#d1d5db' }}>Bengaluru, India</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card
            sx={{
              backgroundColor: 'rgba(30, 20, 20, 0.6)',
              backdropFilter: 'blur(10px)',
              border: '1px solid #C11C84',
              borderRadius: '16px',
              height: '100%',
              transition: 'all 0.3s',
              '&:hover': {
                borderColor: 'rgba(239, 68, 68, 0.5)',
                transform: 'translateY(-5px)',
              },
            }}
          >
            <CardContent sx={{ p: 4 }}>
              <Typography
                variant="h5"
                sx={{
                  color: '#C11C84',
                  mb: 3,
                  fontWeight: 600,
                }}
              >
                Languages
              </Typography>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Box
                  sx={{
                    px: 3,
                    py: 1.5,
                    border: '1px solid #C11C84',
                    borderRadius: '8px',
                    color: '#fff',
                    fontWeight: 500,
                  }}
                >
                  English
                </Box>
                <Box
                  sx={{
                    px: 3,
                    py: 1.5,
                    border: '1px solid #C11C84',
                    borderRadius: '8px',
                    color: '#fff',
                    fontWeight: 500,
                  }}
                >
                  Tamil
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
