import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  TextField,
  Button,
  Card,
  CardContent,
  MenuItem,
  Alert,
  Paper,
} from '@mui/material';
import {
  Email,
  Phone,
  LocationOn,
  Send,
  AccessTime,
  Support,
} from '@mui/icons-material';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    serviceType: '',
    message: '',
  });

  const [showSuccess, setShowSuccess] = useState(false);

  const serviceTypes = [
    'Custom Software Development (NAIC 541511)',
    'Managed IT Services (NAIC 541513)',
    'Logistics Consulting (NAIC 541614)',
    'General Inquiry',
    'Partnership Opportunity',
    'Career Inquiry',
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 5000);
  };

  const offices = [
    {
      location: 'Washington, (Headquarters)',
      address: '8012 237th Street CT E',
      city: 'Washington, 98338',
      phone: '(202) 555-0100',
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
            Contact Us
          </Typography>
          <Typography variant="h5" sx={{ opacity: 0.95 }}>
            Let's discuss how Intellusia Studios can transform your technology infrastructure 
            and drive operational excellence.
          </Typography>
        </Container>
      </Box>

      {/* Contact Form & Info */}
      <Box sx={{ py: 8 }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            <Grid item xs={12} md={8}>
              <Card>
                <CardContent sx={{ p: 4 }}>
                  <Typography variant="h4" gutterBottom>
                    Get In Touch
                  </Typography>
                  <Typography variant="body1" color="text.secondary" paragraph>
                    Fill out the form below and our team will contact you within 24 hours.
                  </Typography>

                  {showSuccess && (
                    <Alert severity="success" sx={{ mb: 3 }}>
                      Thank you for contacting us! We'll be in touch soon.
                    </Alert>
                  )}

                  <Box component="form" onSubmit={handleSubmit}>
                    <Grid container spacing={3}>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="First Name"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleChange}
                          required
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="Last Name"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleChange}
                          required
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="Email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="Phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          label="Company/Organization"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          required
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          select
                          label="Service Type"
                          name="serviceType"
                          value={formData.serviceType}
                          onChange={handleChange}
                          required
                        >
                          {serviceTypes.map((option) => (
                            <MenuItem key={option} value={option}>
                              {option}
                            </MenuItem>
                          ))}
                        </TextField>
                      </Grid>
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          label="Message"
                          name="message"
                          multiline
                          rows={4}
                          value={formData.message}
                          onChange={handleChange}
                          required
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <Button
                          type="submit"
                          variant="contained"
                          size="large"
                          endIcon={<Send />}
                          sx={{ mt: 2 }}
                        >
                          Send Message
                        </Button>
                      </Grid>
                    </Grid>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={4}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                {/* Contact Info */}
                <Paper sx={{ p: 3 }}>
                  <Typography variant="h6" gutterBottom>
                    Direct Contact
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Phone sx={{ mr: 2, color: 'primary.main' }} />
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        Main Line
                      </Typography>
                      <Typography variant="body1">
                        1-800-INTELLI
                      </Typography>
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Email sx={{ mr: 2, color: 'primary.main' }} />
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        Email
                      </Typography>
                      <Typography variant="body1">
                        info@intellusiastudios.com
                      </Typography>
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Support sx={{ mr: 2, color: 'primary.main' }} />
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        Support
                      </Typography>
                      <Typography variant="body1">
                        support@intellusiastudios.com
                      </Typography>
                    </Box>
                  </Box>
                </Paper>

                {/* Business Hours */}
                <Paper sx={{ p: 3 }}>
                  <Typography variant="h6" gutterBottom>
                    Business Hours
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <AccessTime sx={{ mr: 2, color: 'primary.main' }} />
                    <Box>
                      <Typography variant="body2">
                        Monday - Friday
                      </Typography>
                      <Typography variant="body1" fontWeight={500}>
                        8:00 AM - 6:00 PM EST
                      </Typography>
                    </Box>
                  </Box>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                    24/7 emergency support available for managed service clients
                  </Typography>
                </Paper>

                {/* Government Contracts */}
                <Paper sx={{ p: 3, bgcolor: 'primary.main', color: 'white' }}>
                  <Typography variant="h6" gutterBottom>
                    Government Contracts
                  </Typography>
                  <Typography variant="body2" paragraph>
                    For government procurement inquiries:
                  </Typography>
                  <Typography variant="body1" fontWeight={500}>
                    contracts@intellusiastudios.com
                  </Typography>
                  <Typography variant="body2" sx={{ mt: 2 }}>
                    CAGE Code: 1ABC2
                  </Typography>
                  <Typography variant="body2">
                    DUNS: 123456789
                  </Typography>
                </Paper>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Office Locations */}
      <Box sx={{ py: 8, bgcolor: 'background.default' }}>
        <Container maxWidth="lg">
          <Typography variant="h2" gutterBottom textAlign="center">
            Our Offices
          </Typography>
          <Grid container spacing={4} sx={{ mt: 2 }}>
            {offices.map((office) => (
              <Grid item xs={12} md={6} key={office.location}>
                <Card>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'start' }}>
                      <LocationOn sx={{ color: 'primary.main', mr: 2, mt: 0.5 }} />
                      <Box>
                        <Typography variant="h6" gutterBottom>
                          {office.location}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {office.address}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {office.city}
                        </Typography>
                        <Typography variant="body2" sx={{ mt: 1 }}>
                          {office.phone}
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #00bcd4 0%, #008ba3 100%)',
          color: 'white',
          py: 6,
          textAlign: 'center',
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h4" gutterBottom>
            Ready to Transform Your IT Infrastructure?
          </Typography>
          <Typography variant="h6" sx={{ mb: 3 }}>
            Schedule a free consultation with our experts today.
          </Typography>
          <Button
            variant="contained"
            size="large"
            sx={{
              bgcolor: 'white',
              color: 'primary.main',
              '&:hover': {
                bgcolor: 'grey.100',
              }
            }}
          >
            Schedule Consultation
          </Button>
        </Container>
      </Box>
    </Box>
  );
};

export default ContactPage;