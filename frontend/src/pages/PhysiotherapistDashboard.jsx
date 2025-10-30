import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  AppBar,
  Toolbar,
  IconButton,
  Avatar,
  Paper,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Alert,
  CircularProgress,
  Stack,
  Divider,
  Tabs,
  Tab
} from '@mui/material';
import {
  Logout,
  Person,
  LocalHospital,
  Schedule,
  Today,
  AccessTime,
  Group
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { appointmentAPI } from '../services/api';
import ScheduleManagement from '../components/ScheduleManagement';

const PhysiotherapistDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [filteredAppointments, setFilteredAppointments] = useState([]);
  const [dateFilter, setDateFilter] = useState('today');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('success');
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    // Get user from localStorage
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/signin');
      return;
    }
    const parsedUser = JSON.parse(userData);
    setUser(parsedUser);
    fetchAppointments(parsedUser.id);
  }, [navigate]);

  const fetchAppointments = async (physioId) => {
    try {
      const response = await appointmentAPI.getPhysiotherapistAppointments(physioId);
      setAppointments(response.data || []);
    } catch (error) {
      console.error('Error fetching appointments:', error);
      setAppointments([]);
      if (error.response?.status === 404 || error.response?.status === 500) {
        setMessage('No appointments found. Your schedule is clear!');
        setMessageType('info');
      } else {
        setMessage('Error loading appointments');
        setMessageType('error');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  const filterAppointments = (filter) => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const todayStr = today.toISOString().split('T')[0];
    const tomorrowStr = tomorrow.toISOString().split('T')[0];
    
    let filtered = appointments;
    
    switch (filter) {
      case 'today':
        filtered = appointments.filter(apt => apt.date === todayStr);
        break;
      case 'tomorrow':
        filtered = appointments.filter(apt => apt.date === tomorrowStr);
        break;
      case 'all':
        filtered = appointments;
        break;
      default:
        filtered = appointments.filter(apt => apt.date === todayStr);
    }
    
    setFilteredAppointments(filtered);
  };

  const handleUpdateStatus = async (appointmentId, status) => {
    try {
      await appointmentAPI.updateAppointmentStatus(appointmentId, status);
      setMessage(`Appointment marked as ${status.toLowerCase()}`);
      setMessageType('success');
      fetchData(); // Refresh appointments
    } catch (error) {
      setMessage(error.response?.data || 'Failed to update appointment status');
      setMessageType('error');
    }
  };

  const updateAppointmentStatusesByTime = async () => {
    try {
      await appointmentAPI.updateAppointmentStatusesByTime();
      if (user?.id) {
        fetchAppointments(user.id); // Refresh appointments
      }
    } catch (error) {
      console.error('Failed to auto-update appointment statuses:', error);
    }
  };

  useEffect(() => {
    filterAppointments(dateFilter);
  }, [appointments, dateFilter]);

  // Auto-update appointment statuses when component mounts
  useEffect(() => {
    updateAppointmentStatusesByTime();
  }, []);

  const getTodayStats = () => {
    const today = new Date().toISOString().split('T')[0];
    const todayAppointments = appointments.filter(
      apt => apt.date === today
    );
    
    return {
      total: todayAppointments.length,
      confirmed: todayAppointments.filter(apt => apt.status === 'CONFIRMED').length,
      completed: todayAppointments.filter(apt => apt.status === 'COMPLETED').length
    };
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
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

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh'
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  const stats = getTodayStats();

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      {/* App Bar */}
      <AppBar position="static" sx={{ background: 'linear-gradient(45deg, #1976d2, #42a5f5)' }}>
        <Toolbar>
          <LocalHospital sx={{ mr: 2 }} />
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 600 }}>
            Physiotherapist Dashboard
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)' }}>
              <Person />
            </Avatar>
            <Typography variant="body1" sx={{ display: { xs: 'none', sm: 'block' } }}>
              Dr. {user?.name}
            </Typography>
            <IconButton color="inherit" onClick={handleLogout}>
              <Logout />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {message && (
            <motion.div variants={itemVariants}>
              <Alert 
                severity={messageType} 
                sx={{ mb: 3 }}
                onClose={() => setMessage('')}
              >
                {message}
              </Alert>
            </motion.div>
          )}

          {/* Welcome Section */}
          <motion.div variants={itemVariants}>
            <Paper
              sx={{
                p: 3,
                mb: 4,
                background: 'linear-gradient(45deg, #e8f5e8, #c8e6c9)',
                borderRadius: 3
              }}
            >
              <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
                Welcome, Dr. {user?.name}! 👨‍⚕️
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Manage your appointments and patient schedules efficiently.
              </Typography>
            </Paper>
          </motion.div>

          {/* Navigation Tabs */}
          <motion.div variants={itemVariants}>
            <Paper sx={{ mb: 4 }}>
              <Tabs 
                value={activeTab} 
                onChange={(e, newValue) => setActiveTab(newValue)}
                sx={{ 
                  '& .MuiTabs-indicator': {
                    backgroundColor: 'primary.main'
                  }
                }}
              >
                <Tab 
                  icon={<Today />} 
                  label="Today's Appointments" 
                  iconPosition="start"
                  sx={{ fontSize: '1rem', fontWeight: 'bold', minHeight: 64 }}
                />
                <Tab 
                  icon={<Schedule />} 
                  label="Schedule Management" 
                  iconPosition="start"
                  sx={{ fontSize: '1rem', fontWeight: 'bold', minHeight: 64 }}
                />
              </Tabs>
            </Paper>
          </motion.div>

          {/* Tab Content */}
          {activeTab === 0 && (
            <>
              {/* Stats Cards */}
              <motion.div variants={itemVariants}>
                <Grid container spacing={3} sx={{ mb: 4 }}>
              <Grid item xs={12} md={4}>
                <Card
                  sx={{
                    background: 'linear-gradient(45deg, #2196f3, #21cbf3)',
                    color: 'white',
                    borderRadius: 3
                  }}
                >
                  <CardContent sx={{ textAlign: 'center' }}>
                    <Today sx={{ fontSize: 40, mb: 1 }} />
                    <Typography variant="h4" sx={{ fontWeight: 600 }}>
                      {stats.total}
                    </Typography>
                    <Typography variant="body1">
                      Today's Appointments
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              
              <Grid item xs={12} md={4}>
                <Card
                  sx={{
                    background: 'linear-gradient(45deg, #4caf50, #8bc34a)',
                    color: 'white',
                    borderRadius: 3
                  }}
                >
                  <CardContent sx={{ textAlign: 'center' }}>
                    <Schedule sx={{ fontSize: 40, mb: 1 }} />
                    <Typography variant="h4" sx={{ fontWeight: 600 }}>
                      {stats.confirmed}
                    </Typography>
                    <Typography variant="body1">
                      Confirmed
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              
              <Grid item xs={12} md={4}>
                <Card
                  sx={{
                    background: 'linear-gradient(45deg, #ff9800, #ffc107)',
                    color: 'white',
                    borderRadius: 3
                  }}
                >
                  <CardContent sx={{ textAlign: 'center' }}>
                    <Group sx={{ fontSize: 40, mb: 1 }} />
                    <Typography variant="h4" sx={{ fontWeight: 600 }}>
                      {appointments.length}
                    </Typography>
                    <Typography variant="body1">
                      Total Patients
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </motion.div>

          {/* Today's Appointments */}
          <motion.div variants={itemVariants}>
            <Paper sx={{ p: 3, borderRadius: 3 }}>
              <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
                <Stack direction="row" alignItems="center" spacing={2}>
                  <AccessTime color="primary" />
                  <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    Appointments Schedule
                  </Typography>
                </Stack>
                
                <Stack direction="row" spacing={1}>
                  <Button
                    size="small"
                    variant={dateFilter === 'today' ? 'contained' : 'outlined'}
                    onClick={() => setDateFilter('today')}
                  >
                    Today
                  </Button>
                  <Button
                    size="small"
                    variant={dateFilter === 'tomorrow' ? 'contained' : 'outlined'}
                    onClick={() => setDateFilter('tomorrow')}
                  >
                    Tomorrow
                  </Button>
                  <Button
                    size="small"
                    variant={dateFilter === 'all' ? 'contained' : 'outlined'}
                    onClick={() => setDateFilter('all')}
                  >
                    All
                  </Button>
                </Stack>
              </Stack>

              {filteredAppointments.length > 0 ? (
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 600 }}>Patient Name</TableCell>
                        <TableCell sx={{ fontWeight: 600 }}>Time</TableCell>
                        <TableCell sx={{ fontWeight: 600 }}>Date</TableCell>
                        <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                        <TableCell sx={{ fontWeight: 600 }}>Contact</TableCell>
                        <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {filteredAppointments.map((appointment, index) => (
                        <motion.tr
                          key={appointment.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ 
                            opacity: 1, 
                            x: 0,
                            transition: { delay: index * 0.1 }
                          }}
                          component={TableRow}
                          sx={{
                            '&:hover': {
                              backgroundColor: 'rgba(25, 118, 210, 0.04)'
                            }
                          }}
                        >
                          <TableCell>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                              <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}>
                                {appointment.userName?.charAt(0)}
                              </Avatar>
                              <Box>
                                <Typography variant="body1" sx={{ fontWeight: 500 }}>
                                  {appointment.userName}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                  User ID: {appointment.userId}
                                </Typography>
                              </Box>
                            </Box>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body1" sx={{ fontWeight: 500 }}>
                              {appointment.time}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2">
                              {new Date(appointment.date).toLocaleDateString()}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={appointment.status}
                              color={
                                appointment.status === 'CONFIRMED' ? 'success' :
                                appointment.status === 'COMPLETED' ? 'primary' : 'default'
                              }
                              size="small"
                            />
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2">
                              {appointment.userContactNumber}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={1}>
                              {appointment.status === 'CONFIRMED' && (
                                <>
                                  <Button
                                    size="small"
                                    variant="contained"
                                    color="success"
                                    onClick={() => handleUpdateStatus(appointment.id, 'COMPLETED')}
                                    sx={{ minWidth: 'auto', px: 1 }}
                                  >
                                    ✓
                                  </Button>
                                  <Button
                                    size="small"
                                    variant="contained"
                                    color="error"
                                    onClick={() => handleUpdateStatus(appointment.id, 'MISSED')}
                                    sx={{ minWidth: 'auto', px: 1 }}
                                  >
                                    ✗
                                  </Button>
                                </>
                              )}
                              {(appointment.status === 'COMPLETED' || appointment.status === 'MISSED') && (
                                <Chip
                                  label={appointment.status === 'COMPLETED' ? 'Done' : 'Missed'}
                                  color={appointment.status === 'COMPLETED' ? 'success' : 'error'}
                                  size="small"
                                />
                              )}
                            </Stack>
                          </TableCell>
                        </motion.tr>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              ) : (
                <Paper
                  sx={{
                    p: 4,
                    textAlign: 'center',
                    background: '#f8f9fa',
                    borderRadius: 2
                  }}
                >
                  <Schedule sx={{ fontSize: 60, color: 'text.secondary', mb: 2 }} />
                  <Typography variant="h6" color="text.secondary" gutterBottom>
                    No appointments scheduled for {dateFilter === 'today' ? 'today' : dateFilter === 'tomorrow' ? 'tomorrow' : 'this period'}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Your schedule is clear. {dateFilter === 'today' ? 'Enjoy your day!' : dateFilter === 'tomorrow' ? 'Plan ahead for tomorrow!' : 'Check other dates for appointments.'}
                  </Typography>
                </Paper>
              )}
            </Paper>
          </motion.div>
          </>
          )}

          {/* Schedule Management Tab */}
          {activeTab === 1 && (
            <motion.div variants={itemVariants}>
              <ScheduleManagement 
                physiotherapistId={user?.id} 
                onScheduleUpdate={() => {
                  // Refresh appointments when schedule is updated
                  if (user?.id) {
                    fetchAppointments(user.id);
                  }
                }}
              />
            </motion.div>
          )}
        </motion.div>
      </Container>
    </Box>
  );
};

export default PhysiotherapistDashboard;