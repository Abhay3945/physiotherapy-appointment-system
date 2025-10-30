import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  CardActions,
  Button,
  Grid,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  AppBar,
  Toolbar,
  IconButton,
  CircularProgress,
  Avatar,
  Paper,
  Stack
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import {
  Logout,
  Person,
  Schedule,
  LocalHospital,
  Payment,
  CheckCircle
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { appointmentAPI, ratingAPI } from '../services/api';
import RatingDialog from '../components/RatingDialog';
import PhysiotherapistRatings from '../components/PhysiotherapistRatings';
import PaymentDialog from '../components/PaymentDialog';

const UserDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [physiotherapists, setPhysiotherapists] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [selectedPhysio, setSelectedPhysio] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [selectedDate, setSelectedDate] = useState(dayjs());
  const [bookingDialog, setBookingDialog] = useState(false);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('success');
  const [ratingDialog, setRatingDialog] = useState(false);
  const [selectedAppointmentForRating, setSelectedAppointmentForRating] = useState(null);
  const [appointmentRatings, setAppointmentRatings] = useState({});
  const [editMode, setEditMode] = useState(false);
  const [successDialog, setSuccessDialog] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [upcomingAppointments, setUpcomingAppointments] = useState([]);
  const [completedAppointments, setCompletedAppointments] = useState([]);
  const [paymentDialog, setPaymentDialog] = useState(false);
  const [appointmentToBook, setAppointmentToBook] = useState(null);
  const [availableSlots, setAvailableSlots] = useState([]);

  useEffect(() => {
    // Get user from localStorage
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/signin');
      return;
    }
    setUser(JSON.parse(userData));
    fetchData();
  }, [navigate]);

  const fetchData = async () => {
    try {
      // Fetch physiotherapists
      const physioResponse = await appointmentAPI.getPhysiotherapists();
      setPhysiotherapists(physioResponse.data);

      // Fetch user appointments if user exists
      const userData = localStorage.getItem('user');
      if (userData) {
        const user = JSON.parse(userData);
        try {
          const appointmentsResponse = await appointmentAPI.getUserAppointments(user.id);
          const userAppointments = appointmentsResponse.data || [];
          setAppointments(userAppointments);

          // Separate upcoming and completed appointments
          const upcoming = userAppointments.filter(apt => 
            apt.status === 'CONFIRMED' || apt.status === 'PENDING'
          );
          const completed = userAppointments.filter(apt => 
            apt.status === 'COMPLETED' || apt.status === 'MISSED'
          );
          
          setUpcomingAppointments(upcoming);
          setCompletedAppointments(completed);

          // Fetch existing ratings for completed appointments
          const ratings = {};
          for (const appointment of completed) {
            if (appointment.status === 'COMPLETED') {
              try {
                const ratingResponse = await ratingAPI.getUserRatingForAppointment(user.id, appointment.id);
                if (ratingResponse.data) {
                  ratings[appointment.id] = ratingResponse.data;
                }
              } catch (ratingError) {
                // No rating found for this appointment, that's okay
              }
            }
          }
          setAppointmentRatings(ratings);
        } catch (appointmentError) {
          // User might not have any appointments yet, that's okay
          console.log('No appointments found for user:', user.id);
          setAppointments([]);
          setUpcomingAppointments([]);
          setCompletedAppointments([]);
        }
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      // Don't show error for first load, just log it
      if (physiotherapists.length === 0) {
        setMessage('Welcome! Please sign up or sign in to book appointments.');
        setMessageType('info');
      }
    } finally {
      setLoading(false);
    }
  };

  const handlePhysioSelect = (physio) => {
    setSelectedPhysio(physio);
    setBookingDialog(true);
    // Load available slots for this physiotherapist and selected date
    fetchAvailableSlots(physio.id, selectedDate.format('YYYY-MM-DD'));
  };

  const fetchAvailableSlots = async (physiotherapistId, date) => {
    setLoadingSlots(true);
    try {
      const response = await appointmentAPI.getAvailableSlots(physiotherapistId, date);
      setAvailableSlots(response.data || []);
    } catch (error) {
      console.error('Failed to fetch available slots:', error);
      setAvailableSlots([]);
      setMessage('Failed to load available time slots');
      setMessageType('error');
    } finally {
      setLoadingSlots(false);
    }
  };

  const handleBooking = async () => {
    if (!selectedSlot || !selectedPhysio) {
      setMessage('Please select a time slot');
      setMessageType('error');
      return;
    }

    // Check if booking is for past time (for today's date only)
    if (selectedDate.format('YYYY-MM-DD') === dayjs().format('YYYY-MM-DD')) {
      const currentTime = dayjs().format('HH:mm');
      const selectedTime = selectedSlot;
      
      if (selectedTime <= currentTime) {
        setMessage(`❌ Cannot book appointments for past time. Current time is ${currentTime}`);
        setMessageType('error');
        return;
      }
    }

    // Prepare appointment details for payment
    const appointmentDetails = {
      physiotherapistName: selectedPhysio.name,
      specialization: selectedPhysio.specialization,
      date: selectedDate.format('DD/MM/YYYY'),
      time: selectedSlot,
      fees: selectedPhysio.feesPerAppointment
    };

    setAppointmentToBook({
      physiotherapistId: selectedPhysio.id,
      userId: user.id,
      date: selectedDate.format('YYYY-MM-DD'),
      time: selectedSlot + ':00',
      details: appointmentDetails
    });

    setBookingDialog(false);
    setPaymentDialog(true);
  };

  const handlePaymentSuccess = async (paymentData) => {
    setBookingLoading(true);
    try {
      const response = await appointmentAPI.bookAppointment({
        physiotherapistId: appointmentToBook.physiotherapistId,
        userId: appointmentToBook.userId,
        date: appointmentToBook.date,
        time: appointmentToBook.time,
        paymentId: paymentData.paymentId
      });
      
      // Show success dialog
      setSuccessMessage(`🎉 Payment successful! Appointment booked with Dr. ${appointmentToBook.details.physiotherapistName}!\n📅 Date: ${appointmentToBook.details.date}\n🕐 Time: ${appointmentToBook.details.time}\n💳 Payment ID: ${paymentData.paymentId}`);
      setSuccessDialog(true);
      
      setPaymentDialog(false);
      setSelectedSlot('');
      setSelectedDate(dayjs());
      setAppointmentToBook(null);
      
      // Refresh appointments
      fetchData();
    } catch (error) {
      setMessage(error.response?.data || 'Booking failed after payment');
      setMessageType('error');
    } finally {
      setBookingLoading(false);
    }
  };

  const handleCloseBookingDialog = () => {
    setBookingDialog(false);
    setSelectedSlot('');
    setSelectedDate(dayjs());
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  const handleRateAppointment = (appointment, isEdit = false) => {
    setSelectedAppointmentForRating(appointment);
    setEditMode(isEdit);
    setRatingDialog(true);
  };

  const handleRatingSubmitted = () => {
    setMessage(editMode ? 'Rating updated successfully!' : 'Rating submitted successfully!');
    setMessageType('success');
    setEditMode(false);
    fetchData(); // Refresh appointments and ratings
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

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      {/* App Bar */}
      <AppBar position="static" sx={{ background: 'linear-gradient(45deg, #1976d2, #42a5f5)' }}>
        <Toolbar>
          <LocalHospital sx={{ mr: 2 }} />
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 600 }}>
            Patient Dashboard
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)' }}>
              <Person />
            </Avatar>
            <Typography variant="body1" sx={{ display: { xs: 'none', sm: 'block' } }}>
              {user?.name}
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
                background: 'linear-gradient(45deg, #e3f2fd, #bbdefb)',
                borderRadius: 3
              }}
            >
              <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
                Welcome back, {user?.name}! 👋
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Book your next physiotherapy session with our qualified professionals.
              </Typography>
            </Paper>
          </motion.div>

          {/* Available Physiotherapists - Book Now */}
          <motion.div variants={itemVariants}>
            <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
              🏥 Book Your Appointment
            </Typography>
            <Grid container spacing={3} sx={{ mb: 4 }}>
              {physiotherapists.map((physio) => (
                <Grid item xs={12} md={4} key={physio.id}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    variants={itemVariants}
                  >
                    <Card
                      sx={{
                        borderRadius: 3,
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          boxShadow: '0 8px 32px rgba(0,0,0,0.12)'
                        }
                      }}
                    >
                      <CardContent>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                          <Avatar
                            sx={{
                              bgcolor: 'primary.main',
                              mr: 2,
                              width: 56,
                              height: 56
                            }}
                          >
                            <Person />
                          </Avatar>
                          <Box>
                            <Typography variant="h6" sx={{ fontWeight: 600 }}>
                              Dr. {physio.name}
                            </Typography>
                            <Chip
                              label={physio.specialization}
                              color="primary"
                              size="small"
                            />
                          </Box>
                        </Box>
                        
                        <Typography color="text.secondary" gutterBottom>
                          📍 {physio.clinicAddress}
                        </Typography>
                        <Typography
                          variant="h6"
                          color="primary"
                          sx={{ fontWeight: 600, mt: 2 }}
                        >
                          ₹{physio.feesPerAppointment}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          per session
                        </Typography>
                        
                        {/* Ratings and Reviews */}
                        <PhysiotherapistRatings 
                          physiotherapistId={physio.id} 
                          physiotherapistName={physio.name}
                        />
                      </CardContent>
                      <CardActions sx={{ p: 2, pt: 0 }}>
                        <Button
                          fullWidth
                          variant="contained"
                          onClick={() => handlePhysioSelect(physio)}
                          sx={{
                            borderRadius: 2,
                            fontWeight: 600
                          }}
                        >
                          Book Appointment
                        </Button>
                      </CardActions>
                    </Card>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </motion.div>

          {/* Upcoming Appointments */}
          {upcomingAppointments.length > 0 && (
            <motion.div variants={itemVariants}>
              <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
                📅 Your Upcoming Appointments
              </Typography>
              <Grid container spacing={2} sx={{ mb: 4 }}>
                {upcomingAppointments.map((appointment) => (
                  <Grid item xs={12} md={6} key={appointment.id}>
                    <Card
                      sx={{
                        borderRadius: 3,
                        border: '2px solid #4caf50',
                        background: '#f1f8e9'
                      }}
                    >
                      <CardContent>
                        <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>
                          <CheckCircle color="success" />
                          <Typography variant="h6" sx={{ fontWeight: 600 }}>
                            Dr. {appointment.physiotherapistName}
                          </Typography>
                        </Stack>
                        <Typography color="text.secondary" gutterBottom>
                          Specialization: {appointment.physiotherapistSpecialization}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          📅 {new Date(appointment.date).toLocaleDateString()}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          🕐 {appointment.time}
                        </Typography>
                        <Chip
                          label={appointment.status}
                          color={
                            appointment.status === 'COMPLETED' ? 'success' :
                            appointment.status === 'CONFIRMED' ? 'primary' :
                            appointment.status === 'MISSED' ? 'error' : 'default'
                          }
                          size="small"
                          sx={{ mt: 1 }}
                        />
                      </CardContent>
                      {appointment.status === 'COMPLETED' && (
                        <CardActions sx={{ px: 2, pb: 2 }}>
                          {appointmentRatings[appointment.id] ? (
                            <Box sx={{ width: '100%' }}>
                              <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 1 }}>
                                <Typography variant="body2" color="text.secondary">
                                  Your Rating:
                                </Typography>
                                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                  {[1, 2, 3, 4, 5].map((star) => (
                                    <span
                                      key={star}
                                      style={{
                                        color: star <= appointmentRatings[appointment.id].rating ? '#ffc107' : '#e0e0e0',
                                        fontSize: '16px'
                                      }}
                                    >
                                      ★
                                    </span>
                                  ))}
                                  <Typography variant="body2" sx={{ ml: 1 }}>
                                    ({appointmentRatings[appointment.id].rating}/5)
                                  </Typography>
                                </Box>
                              </Stack>
                              {appointmentRatings[appointment.id].feedback && (
                                <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontStyle: 'italic' }}>
                                  "{appointmentRatings[appointment.id].feedback}"
                                </Typography>
                              )}
                              <Button
                                size="small"
                                variant="outlined"
                                color="primary"
                                onClick={() => handleRateAppointment(appointment, true)}
                                sx={{ mt: 1 }}
                              >
                                Edit Rating
                              </Button>
                            </Box>
                          ) : (
                            <Button
                              size="small"
                              variant="outlined"
                              color="primary"
                              onClick={() => handleRateAppointment(appointment)}
                              startIcon={<CheckCircle />}
                            >
                              Rate Experience
                            </Button>
                          )}
                        </CardActions>
                      )}
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </motion.div>
          )}

          {/* Completed Appointments */}
          {completedAppointments.length > 0 && (
            <motion.div variants={itemVariants}>
              <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
                ✅ Your Appointment History
              </Typography>
              <Grid container spacing={2} sx={{ mb: 4 }}>
                {completedAppointments.map((appointment) => (
                  <Grid item xs={12} md={6} key={appointment.id}>
                    <Card
                      sx={{
                        borderRadius: 3,
                        border: appointment.status === 'COMPLETED' ? '2px solid #4caf50' : '2px solid #f44336',
                        background: appointment.status === 'COMPLETED' ? '#f1f8e9' : '#ffebee'
                      }}
                    >
                      <CardContent>
                        <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>
                          <CheckCircle color={appointment.status === 'COMPLETED' ? 'success' : 'error'} />
                          <Typography variant="h6" sx={{ fontWeight: 600 }}>
                            Dr. {appointment.physiotherapistName}
                          </Typography>
                        </Stack>
                        <Typography color="text.secondary" gutterBottom>
                          Specialization: {appointment.physiotherapistSpecialization}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          📅 {new Date(appointment.date).toLocaleDateString()}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          🕐 {appointment.time}
                        </Typography>
                        <Chip
                          label={appointment.status}
                          color={
                            appointment.status === 'COMPLETED' ? 'success' :
                            appointment.status === 'MISSED' ? 'error' : 'default'
                          }
                          size="small"
                          sx={{ mt: 1 }}
                        />
                      </CardContent>
                      {appointment.status === 'COMPLETED' && (
                        <CardActions sx={{ px: 2, pb: 2 }}>
                          {appointmentRatings[appointment.id] ? (
                            <Box sx={{ width: '100%' }}>
                              <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 1 }}>
                                <Typography variant="body2" color="text.secondary">
                                  Your Rating:
                                </Typography>
                                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                  {[1, 2, 3, 4, 5].map((star) => (
                                    <span
                                      key={star}
                                      style={{
                                        color: star <= appointmentRatings[appointment.id].rating ? '#ffc107' : '#e0e0e0',
                                        fontSize: '16px'
                                      }}
                                    >
                                      ★
                                    </span>
                                  ))}
                                  <Typography variant="body2" sx={{ ml: 1 }}>
                                    ({appointmentRatings[appointment.id].rating}/5)
                                  </Typography>
                                </Box>
                              </Stack>
                              {appointmentRatings[appointment.id].feedback && (
                                <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontStyle: 'italic' }}>
                                  "{appointmentRatings[appointment.id].feedback}"
                                </Typography>
                              )}
                              <Button
                                size="small"
                                variant="outlined"
                                color="primary"
                                onClick={() => handleRateAppointment(appointment, true)}
                                sx={{ mt: 1 }}
                              >
                                Edit Rating
                              </Button>
                            </Box>
                          ) : (
                            <Button
                              size="small"
                              variant="outlined"
                              color="primary"
                              onClick={() => handleRateAppointment(appointment)}
                              startIcon={<CheckCircle />}
                            >
                              Rate Experience
                            </Button>
                          )}
                        </CardActions>
                      )}
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </motion.div>
          )}
        </motion.div>

        {/* Booking Dialog */}
        <Dialog
          open={bookingDialog}
          onClose={handleCloseBookingDialog}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle>
            Book Appointment with Dr. {selectedPhysio?.name}
          </DialogTitle>
          <DialogContent>
            <Typography gutterBottom>
              Specialization: {selectedPhysio?.specialization}
            </Typography>
            <Typography gutterBottom>
              Fees: ₹{selectedPhysio?.feesPerAppointment}
            </Typography>
            
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker
                label="Select Appointment Date"
                value={selectedDate}
                onChange={(newValue) => {
                  setSelectedDate(newValue);
                  // If a physiotherapist is selected, refresh slots for the new date
                  if (selectedPhysio && newValue) {
                    fetchAvailableSlots(selectedPhysio.id, newValue.format('YYYY-MM-DD'));
                  }
                }}
                minDate={dayjs()}
                sx={{ width: '100%', mt: 2 }}
              />
            </LocalizationProvider>
            
            <FormControl fullWidth sx={{ mt: 3 }}>
              <InputLabel>Available Time Slots</InputLabel>
              <Select
                value={selectedSlot}
                onChange={(e) => setSelectedSlot(e.target.value)}
                label="Available Time Slots"
                disabled={loadingSlots}
              >
                {loadingSlots ? (
                  <MenuItem disabled>
                    <CircularProgress size={20} sx={{ mr: 1 }} />
                    Loading available slots...
                  </MenuItem>
                ) : availableSlots.length === 0 ? (
                  <MenuItem disabled>
                    No available slots for this date
                  </MenuItem>
                ) : (
                  availableSlots.map((slot) => (
                    <MenuItem key={slot} value={slot}>
                      {slot}
                    </MenuItem>
                  ))
                )}
              </Select>
            </FormControl>

            <Paper
              sx={{
                mt: 3,
                p: 2,
                background: '#e3f2fd',
                borderRadius: 2
              }}
            >
              <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <Payment sx={{ mr: 1, fontSize: 18 }} />
                Mock Payment: ₹{selectedPhysio?.feesPerAppointment}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Payment will be processed automatically upon booking confirmation.
              </Typography>
            </Paper>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button onClick={handleCloseBookingDialog}>
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={handleBooking}
              disabled={bookingLoading || !selectedSlot}
              sx={{ minWidth: 120 }}
            >
              {bookingLoading ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                'Book & Pay'
              )}
            </Button>
          </DialogActions>
        </Dialog>

        {/* Success Dialog */}
        <Dialog
          open={successDialog}
          onClose={() => setSuccessDialog(false)}
          maxWidth="sm"
          fullWidth
          PaperProps={{
            sx: {
              background: 'linear-gradient(135deg, #e8f5e8 0%, #f0f8ff 100%)',
              border: '2px solid #4caf50',
              borderRadius: 3
            }
          }}
        >
          <DialogTitle sx={{ textAlign: 'center', pb: 1 }}>
            <Stack alignItems="center" spacing={2}>
              <CheckCircle sx={{ fontSize: 60, color: '#4caf50' }} />
              <Typography variant="h5" sx={{ fontWeight: 600, color: '#2e7d32' }}>
                Booking Confirmed!
              </Typography>
            </Stack>
          </DialogTitle>
          
          <DialogContent sx={{ textAlign: 'center' }}>
            <Typography 
              variant="body1" 
              sx={{ 
                whiteSpace: 'pre-line',
                fontSize: '1.1rem',
                lineHeight: 1.6,
                color: '#2e7d32'
              }}
            >
              {successMessage}
            </Typography>
            <Paper 
              sx={{ 
                p: 2, 
                mt: 3, 
                background: 'rgba(76, 175, 80, 0.1)',
                border: '1px solid rgba(76, 175, 80, 0.3)'
              }}
            >
              <Typography variant="body2" color="text.secondary">
                💡 You can view and manage your appointments in the "Your Appointments" section below.
              </Typography>
            </Paper>
          </DialogContent>

          <DialogActions sx={{ p: 3, justifyContent: 'center' }}>
            <Button
              variant="contained"
              onClick={() => setSuccessDialog(false)}
              sx={{
                minWidth: 120,
                backgroundColor: '#4caf50',
                '&:hover': {
                  backgroundColor: '#45a049'
                }
              }}
            >
              Great!
            </Button>
          </DialogActions>
        </Dialog>

        {/* Rating Dialog */}
        <RatingDialog
          open={ratingDialog}
          onClose={() => setRatingDialog(false)}
          appointment={selectedAppointmentForRating}
          onRatingSubmitted={handleRatingSubmitted}
          existingRating={selectedAppointmentForRating ? appointmentRatings[selectedAppointmentForRating.id] : null}
          editMode={editMode}
        />

        {/* Payment Dialog */}
        <PaymentDialog
          open={paymentDialog}
          onClose={() => setPaymentDialog(false)}
          appointmentDetails={appointmentToBook?.details}
          onPaymentSuccess={handlePaymentSuccess}
        />
      </Container>
    </Box>
  );
};

export default UserDashboard;