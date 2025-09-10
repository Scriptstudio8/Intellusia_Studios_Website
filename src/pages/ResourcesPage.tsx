import React from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Chip,
} from '@mui/material';
import {
  Description,
  Article,
  Download,
  PlayCircle,
  ArrowForward,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const ResourcesPage: React.FC = () => {
  const navigate = useNavigate();

  const resources = [
    {
      type: 'Case Study',
      title: 'Federal Agency Cloud Migration',
      description: 'How we helped a federal agency migrate 500+ applications to AWS in 12 months.',
      tags: ['Cloud', 'Government', 'AWS'],
      icon: <Description />,
      action: 'Read Case Study',
      link: '/resources/case-studies',
    },
    {
      type: 'White Paper',
      title: 'Zero Trust Security Architecture',
      description: 'Implementing zero trust principles in government IT infrastructure.',
      tags: ['Security', 'Compliance'],
      icon: <Article />,
      action: 'Download PDF',
      link: '#',
    },
    {
      type: 'Blog',
      title: 'Top 10 Supply Chain Optimization Strategies',
      description: 'Proven strategies to reduce logistics costs and improve efficiency.',
      tags: ['Logistics', 'Optimization'],
      icon: <Article />,
      action: 'Read Article',
      link: '/resources/blog',
    },
    {
      type: 'Capability Statement',
      title: 'Intellusia Studios Capabilities',
      description: 'Comprehensive overview of our services, certifications, and past performance.',
      tags: ['Government', 'B2G'],
      icon: <Download />,
      action: 'Download PDF',
      link: '#',
    },
    {
      type: 'Webinar',
      title: 'FedRAMP Compliance Best Practices',
      description: 'Learn how to achieve and maintain FedRAMP compliance.',
      tags: ['Compliance', 'FedRAMP'],
      icon: <PlayCircle />,
      action: 'Watch Recording',
      link: '#',
    },
    {
      type: 'Guide',
      title: 'Government Contracting 101',
      description: 'Essential guide for businesses entering the government contracting space.',
      tags: ['Government', 'Contracting'],
      icon: <Description />,
      action: 'Download Guide',
      link: '#',
    },
  ];

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #1e3a5f 0%, #4a6fa5 100%)',
          color: 'white',
          pt: 12,
          pb: 8,
        }}
      >
        <Container maxWidth="lg">
          <Typography variant="h1" gutterBottom sx={{ fontSize: { xs: '2.5rem', md: '3.5rem' } }}>
            Resources & Insights
          </Typography>
          <Typography variant="h5" sx={{ opacity: 0.95 }}>
            Case studies, white papers, and industry insights to help you make informed technology decisions.
          </Typography>
        </Container>
      </Box>

      {/* Resources Grid */}
      <Box sx={{ py: 8 }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            {resources.map((resource, index) => (
              <Grid item xs={12} md={6} lg={4} key={index}>
                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Box sx={{ color: 'primary.main', mr: 2 }}>
                        {resource.icon}
                      </Box>
                      <Chip label={resource.type} size="small" color="primary" />
                    </Box>
                    <Typography variant="h6" gutterBottom>
                      {resource.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" paragraph>
                      {resource.description}
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                      {resource.tags.map((tag) => (
                        <Chip key={tag} label={tag} size="small" variant="outlined" />
                      ))}
                    </Box>
                  </CardContent>
                  <CardActions>
                    <Button 
                      fullWidth 
                      endIcon={<ArrowForward />}
                      onClick={() => navigate(resource.link)}
                    >
                      {resource.action}
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default ResourcesPage;