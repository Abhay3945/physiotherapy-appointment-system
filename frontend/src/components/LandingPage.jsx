import React from 'react';
import { motion } from 'framer-motion';
import {
  Container,
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardActions,
  Paper
} from '@mui/material';
import {
  PersonAdd,
  Login,
  LocalHospital,
  Schedule,
  Star,
  Payment
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center'
      }}
    >
      <Container maxWidth="lg">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Header Section */}
          <motion.div variants={itemVariants}>
            <Box textAlign="center" mb={8}>
              <Typography 
                variant="h2" 
                component="h1" 
                gutterBottom 
                sx={{ 
                  color: 'white', 
                  fontWeight: 800,
                  textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
                  mb: 2
                }}
              >
                <LocalHospital sx={{ fontSize: 60, mr: 2, verticalAlign: 'middle' }} />
                PhysioConnect
              </Typography>
              <Typography 
                variant="h5" 
                sx={{ 
                  color: 'rgba(255,255,255,0.9)',
                  fontWeight: 300,
                  mb: 1
                }}
              >
                Professional Physiotherapy Care at Your Fingertips
              </Typography>
              <Typography 
                variant="body1" 
                sx={{ 
                  color: 'rgba(255,255,255,0.8)',
                  fontSize: '1.1rem'
                }}
              >
                Book appointments • Manage schedules • Track progress • Rate services
              </Typography>
            </Box>
          </motion.div>

          {/* Main Action Cards */}
          <Grid container spacing={4} justifyContent="center">
            {/* Sign In Card */}
            <Grid item xs={12} md={5}>
              <motion.div variants={itemVariants}>
                <Card 
                  sx={{ 
                    height: '100%',
                    background: 'rgba(255,255,255,0.95)',
                    backdropFilter: 'blur(20px)',
                    borderRadius: 4,
                    boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: '0 30px 60px rgba(0,0,0,0.2)'
                    }
                  }}
                >
                  <CardContent sx={{ p: 4, textAlign: 'center' }}>
                    <Login sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
                    <Typography variant="h4" gutterBottom color="primary" fontWeight="bold">
                      Sign In
                    </Typography>
                    <Typography variant="body1" color="textSecondary" sx={{ mb: 3 }}>
                      Welcome back! Access your account to manage appointments and view your health journey.
                    </Typography>
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body2" color="textSecondary">
                        ✓ View upcoming appointments
                      </Typography>
                      <Typography variant="body2" color="textSecondary">
                        ✓ Manage your schedule
                      </Typography>
                      <Typography variant="body2" color="textSecondary">
                        ✓ Rate & review services
                      </Typography>
                    </Box>
                  </CardContent>
                  <CardActions sx={{ p: 4, pt: 0 }}>
                    <Button
                      fullWidth
                      variant="contained"
                      size="large"
                      onClick={() => navigate('/signin')}
                      sx={{
                        py: 1.5,
                        fontSize: '1.1rem',
                        borderRadius: 3,
                        background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
                        boxShadow: '0 3px 15px 2px rgba(33, 203, 243, .3)',
                      }}
                    >
                      Sign In Now
                    </Button>
                  </CardActions>
                </Card>
              </motion.div>
            </Grid>

            {/* Sign Up Card */}
            <Grid item xs={12} md={5}>
              <motion.div variants={itemVariants}>
                <Card 
                  sx={{ 
                    height: '100%',
                    background: 'rgba(255,255,255,0.95)',
                    backdropFilter: 'blur(20px)',
                    borderRadius: 4,
                    boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: '0 30px 60px rgba(0,0,0,0.2)'
                    }
                  }}
                >
                  <CardContent sx={{ p: 4, textAlign: 'center' }}>
                    <PersonAdd sx={{ fontSize: 60, color: 'secondary.main', mb: 2 }} />
                    <Typography variant="h4" gutterBottom color="secondary" fontWeight="bold">
                      Sign Up
                    </Typography>
                    <Typography variant="body1" color="textSecondary" sx={{ mb: 3 }}>
                      Join our community! Create your account as a patient or physiotherapist.
                    </Typography>
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body2" color="textSecondary">
                        ✓ Easy appointment booking
                      </Typography>
                      <Typography variant="body2" color="textSecondary">
                        ✓ Secure payment processing
                      </Typography>
                      <Typography variant="body2" color="textSecondary">
                        ✓ Professional healthcare network
                      </Typography>
                    </Box>
                  </CardContent>
                  <CardActions sx={{ p: 4, pt: 0 }}>
                    <Button
                      fullWidth
                      variant="contained"
                      size="large"
                      onClick={() => navigate('/signup')}
                      sx={{
                        py: 1.5,
                        fontSize: '1.1rem',
                        borderRadius: 3,
                        background: 'linear-gradient(45deg, #FF6B6B 30%, #FF8E8E 90%)',
                        boxShadow: '0 3px 15px 2px rgba(255, 107, 107, .3)',
                      }}
                    >
                      Get Started
                    </Button>
                  </CardActions>
                </Card>
              </motion.div>
            </Grid>
          </Grid>

          {/* Features Section */}
          <motion.div variants={itemVariants}>
            <Box mt={8}>
              <Typography 
                variant="h4" 
                textAlign="center" 
                gutterBottom 
                sx={{ 
                  color: 'white', 
                  fontWeight: 600,
                  mb: 4
                }}
              >
                Why Choose PhysioConnect?
              </Typography>
              
              <Grid container spacing={3}>
                <Grid item xs={12} md={3}>
                  <Paper 
                    sx={{ 
                      p: 3, 
                      textAlign: 'center', 
                      background: 'rgba(255,255,255,0.1)',
                      backdropFilter: 'blur(10px)',
                      color: 'white',
                      border: '1px solid rgba(255,255,255,0.2)'
                    }}
                  >
                    <Schedule sx={{ fontSize: 40, mb: 2 }} />
                    <Typography variant="h6" gutterBottom>Easy Scheduling</Typography>
                    <Typography variant="body2">Book appointments with just a few clicks</Typography>
                  </Paper>
                </Grid>
                <Grid item xs={12} md={3}>
                  <Paper 
                    sx={{ 
                      p: 3, 
                      textAlign: 'center', 
                      background: 'rgba(255,255,255,0.1)',
                      backdropFilter: 'blur(10px)',
                      color: 'white',
                      border: '1px solid rgba(255,255,255,0.2)'
                    }}
                  >
                    <Payment sx={{ fontSize: 40, mb: 2 }} />
                    <Typography variant="h6" gutterBottom>Secure Payments</Typography>
                    <Typography variant="body2">Multiple payment options with security</Typography>
                  </Paper>
                </Grid>
                <Grid item xs={12} md={3}>
                  <Paper 
                    sx={{ 
                      p: 3, 
                      textAlign: 'center', 
                      background: 'rgba(255,255,255,0.1)',
                      backdropFilter: 'blur(10px)',
                      color: 'white',
                      border: '1px solid rgba(255,255,255,0.2)'
                    }}
                  >
                    <Star sx={{ fontSize: 40, mb: 2 }} />
                    <Typography variant="h6" gutterBottom>Quality Care</Typography>
                    <Typography variant="body2">Certified professionals with ratings</Typography>
                  </Paper>
                </Grid>
                <Grid item xs={12} md={3}>
                  <Paper 
                    sx={{ 
                      p: 3, 
                      textAlign: 'center', 
                      background: 'rgba(255,255,255,0.1)',
                      backdropFilter: 'blur(10px)',
                      color: 'white',
                      border: '1px solid rgba(255,255,255,0.2)'
                    }}
                  >
                    <LocalHospital sx={{ fontSize: 40, mb: 2 }} />
                    <Typography variant="h6" gutterBottom>Comprehensive Care</Typography>
                    <Typography variant="body2">Complete physiotherapy solutions</Typography>
                  </Paper>
                </Grid>
              </Grid>
            </Box>
          </motion.div>

          {/* Footer */}
          <motion.div variants={itemVariants}>
            <Box textAlign="center" mt={6}>
              <Typography 
                variant="body2" 
                sx={{ 
                  color: 'rgba(255,255,255,0.8)',
                  fontSize: '1rem'
                }}
              >
                © 2025 PhysioConnect. Revolutionizing physiotherapy care with technology.
              </Typography>
            </Box>
          </motion.div>
        </motion.div>
      </Container>
    </Box>
  );
};

export default LandingPage;