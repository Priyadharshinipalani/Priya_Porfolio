import { Box, Typography, Card, CardContent, Chip } from '@mui/material';

export default function Projects() {
  return (
    <Box
      id="projects"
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
        Featured <span style={{ color: '#C11C84' }}>Projects</span>
      </Typography>

      <Box maxWidth="1000px" mx="auto">
        <Card
          sx={{
            backgroundColor: 'rgba(30, 20, 20, 0.6)',
            backdropFilter: 'blur(10px)',
            border: '1px solid #C11C84',
            borderRadius: '16px',
            transition: 'all 0.3s',
            '&:hover': {
              borderColor: 'rgba(239, 68, 68, 0.5)',
              transform: 'translateY(-5px)',
            },
          }}
        >
          <CardContent sx={{ p: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3, flexWrap: 'wrap', gap: 2 }}>
              <Typography variant="h4" sx={{ color: '#fff', fontWeight: 600 }}>
                Dubai Municipality – Environment Management System
              </Typography>
              <Typography sx={{ color: '#C11C84', fontSize: '0.9rem' }}>
                2023 – 2024
              </Typography>
            </Box>

            <Typography
              sx={{
                color: '#d1d5db',
                mb: 4,
                lineHeight: 1.8,
              }}
            >
              This software application was developed for the Government of Dubai to enhance the efficiency,
              performance, and quality of public services. The goal is to ensure customer satisfaction and
              establish an integrated reference system for defining, documenting, and improving service procedures
              across administrative authorities.
            </Typography>

            <Box sx={{ mb: 4 }}>
              <Typography
                variant="h6"
                sx={{
                  color: '#C11C84',
                  mb: 2,
                  fontWeight: 600,
                }}
              >
                Technologies Used
              </Typography>
              <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
                {['ASP.NET MVC', 'C#', 'SQL Server 2019', 'JavaScript', 'jQuery'].map((tech) => (
                  <Chip
                    key={tech}
                    label={tech}
                    sx={{
                      backgroundColor: '#C11C84',
                      border: '1px solid rgba(239, 68, 68, 0.3)',
                      fontWeight: 500,
                    }}
                  />
                ))}
              </Box>
            </Box>

            <Box>
              <Typography
                variant="h6"
                sx={{
                  color: '#C11C84',
                  mb: 2,
                  fontWeight: 600,
                }}
              >
                Achievement Highlights
              </Typography>
              <Box component="ul" sx={{ pl: 2 }}>
                {[
                  'Designed user interfaces (GUI) and implemented business logic',
                  'Created database schemas and wrote optimized stored procedures',
                  'Actively involved in bug fixing and issue resolution',
                  'Performed unit testing and integration testing to ensure functionality and performance',
                ].map((achievement, index) => (
                  <Box
                    component="li"
                    key={index}
                    sx={{
                      color: '#d1d5db',
                      mb: 1.5,
                      lineHeight: 1.7,
                      '&::marker': {
                        color: '#C11C84',
                      },
                    }}
                  >
                    {achievement}
                  </Box>
                ))}
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
