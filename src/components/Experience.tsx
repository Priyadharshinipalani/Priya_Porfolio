import { Box, Typography, Card, CardContent, Chip } from '@mui/material';
import { Briefcase } from 'lucide-react';

interface ExperienceItemProps {
  period: string;
  company: string;
  role: string;
  location: string;
  responsibilities: string[];
}

function ExperienceItem({ period, company, role, location, responsibilities }: ExperienceItemProps) {
  return (
    <Card
      sx={{
        backgroundColor: 'rgba(30, 20, 20, 0.6)',
        backdropFilter: 'blur(10px)',
        border: '1px solid #C11C84',
        borderRadius: '16px',
        mb: 4,
        transition: 'all 0.3s',
        '&:hover': {
          borderColor: 'rgba(239, 68, 68, 0.5)',
          transform: 'translateY(-5px)',
        },
      }}
    >
      <CardContent sx={{ p: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2, flexWrap: 'wrap', gap: 2 }}>
          <Box>
            <Typography variant="h5" sx={{ color: '#fff', fontWeight: 600, mb: 1 }}>
              {company}
            </Typography>
            <Typography sx={{ color: '#C11C84', fontSize: '1.1rem', fontWeight: 500 }}>
              {role}
            </Typography>
          </Box>
          <Box sx={{ textAlign: 'right' }}>
            <Typography sx={{ color: '#C11C84', fontSize: '0.9rem', mb: 0.5 }}>
              {period}
            </Typography>
            <Typography sx={{ fontSize: '0.9rem' }}>
              {location}
            </Typography>
          </Box>
        </Box>
        <Box component="ul" sx={{ pl: 2, mt: 3 }}>
          {responsibilities.map((item, index) => (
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
              {item}
            </Box>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
}

export default function Experience() {
  const experiences = [
    {
      period: '2023 – 2024',
      company: 'Napeans Technologies',
      role: 'Software Engineer',
      location: 'Chennai, India',
      responsibilities: [
        'Addressing client change requests and efficiently managing application errors and exceptions',
        'Successfully resolving production issues, ensuring system stability and performance',
        'Designing and implementing database schemas and writing optimized stored procedures',
        'Conducting thorough unit testing and participating in detailed code reviews',
        'Leading and supporting production deployments',
      ],
    },
    {
      period: '2021 – 2022',
      company: 'International Business Machine (IBM)',
      role: 'Intern',
      location: 'Bengaluru, India',
      responsibilities: [
        'Worked as part of a 5-member team on an end-to-end AI application development project',
        'Developed a machine learning algorithm to predict transaction portability in real time',
        'Built an automated system capable of analyzing data to predict depression',
        'Contributed to the full lifecycle from data preprocessing to deployment and testing',
      ],
    },
    {
      period: '2018 – 2019',
      company: 'Bharath Electronics Limited (BEL)',
      role: 'Trainee',
      location: 'Bengaluru, India',
      responsibilities: [
        'Hands-on experience with SAP (Systems, Applications, and Products in Data Processing)',
        'Creating Bill of Materials (BOM) and Purchase Orders (POs)',
        'Maintaining Source Lists and generating Requests for Quotation (RFQ)',
        'Initiating and publishing BID openings in the SAP SRM module',
      ],
    },
  ];

  return (
    <Box
      id="experience"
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
        Professional <span style={{ color: '#C11C84' }}>Experience</span>
      </Typography>

      <Box maxWidth="1000px" mx="auto">
        {experiences.map((exp, index) => (
          <ExperienceItem key={index} {...exp} />
        ))}
      </Box>
    </Box>
  );
}
 