import { Box, Typography, Grid, Card, CardContent } from '@mui/material';

interface SkillCategoryProps {
  title: string;
  skills: string[];
}

function SkillCategory({ title, skills }: SkillCategoryProps) {
  return (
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
      <CardContent sx={{ p: 3 }}>
        <Typography
          variant="h6"
          sx={{
            color: '#C11C84',
            mb: 2.5,
            fontWeight: 600,
          }}
        >
          {title}
        </Typography>
        <Box component="ul" sx={{ pl: 2, m: 0 }}>
          {skills.map((skill, index) => (
            <Box
              component="li"
              key={index}
              sx={{
                color: '#d1d5db',
                mb: 1.5,
                lineHeight: 1.6,
                '&::marker': {
                  color: '#C11C84',
                },
              }}
            >
              {skill}
            </Box>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
}

export default function Skills() {
  const skillCategories = [
    {
      title: 'Operating Systems',
      skills: ['Windows XP / Windows 7 or Higher'],
    },
    {
      title: 'Programming Languages',
      skills: ['C', 'C++', 'C#'],
    },
    {
      title: '.NET Technologies',
      skills: ['ASP.NET MVC', 'ADO .NET'],
    },
    {
      title: 'Databases',
      skills: ['MS SQL Server 2019'],
    },
    {
      title: 'Web Technologies',
      skills: ['HTML', 'JavaScript', 'jQuery', 'Ajax'],
    },
    {
      title: 'Tools & Methodologies',
      skills: ['Git', 'Agile/Scrum', 'SAP', 'Unit Testing'],
    },
  ];

  return (
    <Box
      id="skills"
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
        Technical <span style={{ color: '#C11C84' }}>Skills</span>
      </Typography>

      <Grid container spacing={4} maxWidth="1200px" mx="auto">
        {skillCategories.map((category, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <SkillCategory {...category} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
