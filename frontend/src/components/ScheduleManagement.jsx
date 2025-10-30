import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  TextField,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Chip,
  Switch,
  FormControlLabel,
  Stack,
  Divider
} from '@mui/material';
import { DatePicker, TimePicker } from '@mui/x-date-pickers';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import {
  Add,
  Edit,
  Delete,
  Schedule as ScheduleIcon,
  AccessTime,
  Event,
  Visibility,
  VisibilityOff
} from '@mui/icons-material';
import dayjs from 'dayjs';
import axios from 'axios';

const ScheduleManagement = ({ physiotherapistId, onScheduleUpdate }) => {
  const [schedules, setSchedules] = useState([]);
  const [selectedDate, setSelectedDate] = useState(dayjs());
  const [createDialog, setCreateDialog] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('success');
  
  const [scheduleForm, setScheduleForm] = useState({
    startTime: dayjs().hour(9).minute(0),
    endTime: dayjs().hour(17).minute(0),
    slotDuration: 30
  });

  useEffect(() => {
    if (physiotherapistId && selectedDate) {
      fetchSchedules();
    }
  }, [physiotherapistId, selectedDate]);

  const fetchSchedules = async () => {
    setLoading(true);
    try {
      const dateStr = selectedDate.format('YYYY-MM-DD');
      const response = await axios.get(`http://localhost:8080/api/schedules/physiotherapist/${physiotherapistId}/date/${dateStr}`);
      setSchedules(response.data);
    } catch (error) {
      console.error('Error fetching schedules:', error);
      setSchedules([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateSchedule = async () => {
    setLoading(true);
    try {
      const scheduleData = {
        date: selectedDate.format('YYYY-MM-DD'),
        startTime: scheduleForm.startTime.format('HH:mm'),
        endTime: scheduleForm.endTime.format('HH:mm'),
        slotDuration: scheduleForm.slotDuration
      };

      const response = await axios.post(
        `http://localhost:8080/api/schedules/physiotherapist/${physiotherapistId}/create-daily`,
        scheduleData
      );

      if (response.data.success) {
        setMessage(`✅ Schedule created successfully! ${response.data.totalSlots} time slots available.`);
        setMessageType('success');
        setCreateDialog(false);
        fetchSchedules();
        
        // Notify parent component
        if (onScheduleUpdate) {
          onScheduleUpdate();
        }
      }
    } catch (error) {
      setMessage('❌ Failed to create schedule: ' + (error.response?.data?.message || error.message));
      setMessageType('error');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleAvailability = async (scheduleId, currentAvailability) => {
    try {
      await axios.put(`http://localhost:8080/api/schedules/${scheduleId}/availability`, {
        isAvailable: !currentAvailability
      });
      
      setMessage('Schedule availability updated successfully');
      setMessageType('success');
      fetchSchedules();
    } catch (error) {
      setMessage('Failed to update availability: ' + (error.response?.data?.message || error.message));
      setMessageType('error');
    }
  };

  const handleDeleteSchedule = async (scheduleId) => {
    if (window.confirm('Are you sure you want to delete this time slot?')) {
      try {
        await axios.delete(`http://localhost:8080/api/schedules/${scheduleId}`);
        setMessage('Time slot deleted successfully');
        setMessageType('success');
        fetchSchedules();
      } catch (error) {
        setMessage('Failed to delete time slot: ' + (error.response?.data?.message || error.message));
        setMessageType('error');
      }
    }
  };

  const handleDeleteAllSchedules = async () => {
    if (window.confirm(`Are you sure you want to delete all schedules for ${selectedDate.format('DD/MM/YYYY')}?`)) {
      try {
        const dateStr = selectedDate.format('YYYY-MM-DD');
        await axios.delete(`http://localhost:8080/api/schedules/physiotherapist/${physiotherapistId}/date/${dateStr}`);
        setMessage('All schedules deleted successfully');
        setMessageType('success');
        fetchSchedules();
      } catch (error) {
        setMessage('Failed to delete schedules: ' + (error.response?.data?.message || error.message));
        setMessageType('error');
      }
    }
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box>
        <Card>
          <CardContent>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
              <Typography variant="h5" color="primary" fontWeight="bold">
                <ScheduleIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
                Schedule Management
              </Typography>
              <Button
                variant="contained"
                startIcon={<Add />}
                onClick={() => setCreateDialog(true)}
                sx={{ borderRadius: 2 }}
              >
                Create Schedule
              </Button>
            </Box>

            {message && (
              <Alert 
                severity={messageType} 
                sx={{ mb: 2 }}
                onClose={() => setMessage('')}
              >
                {message}
              </Alert>
            )}

            {/* Date Selection */}
            <Card variant="outlined" sx={{ mb: 3, bgcolor: 'grey.50' }}>
              <CardContent>
                <Grid container spacing={3} alignItems="center">
                  <Grid item xs={12} md={6}>
                    <DatePicker
                      label="Select Date"
                      value={selectedDate}
                      onChange={(newDate) => setSelectedDate(newDate)}
                      minDate={dayjs()}
                      renderInput={(params) => <TextField {...params} fullWidth />}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Stack direction="row" spacing={2}>
                      <Button
                        variant="outlined"
                        color="error"
                        onClick={handleDeleteAllSchedules}
                        disabled={schedules.length === 0}
                        startIcon={<Delete />}
                      >
                        Clear All
                      </Button>
                      <Button
                        variant="outlined"
                        onClick={fetchSchedules}
                        startIcon={<Event />}
                      >
                        Refresh
                      </Button>
                    </Stack>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>

            {/* Schedule List */}
            <Card variant="outlined">
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Time Slots for {selectedDate.format('dddd, DD MMM YYYY')}
                </Typography>
                
                {loading ? (
                  <Box display="flex" justifyContent="center" p={3}>
                    <Typography>Loading schedules...</Typography>
                  </Box>
                ) : schedules.length === 0 ? (
                  <Box textAlign="center" p={4}>
                    <AccessTime sx={{ fontSize: 64, color: 'grey.400', mb: 2 }} />
                    <Typography variant="h6" color="textSecondary" gutterBottom>
                      No schedules created for this date
                    </Typography>
                    <Typography variant="body2" color="textSecondary" mb={3}>
                      Create a schedule to start accepting appointments
                    </Typography>
                    <Button
                      variant="contained"
                      startIcon={<Add />}
                      onClick={() => setCreateDialog(true)}
                    >
                      Create First Schedule
                    </Button>
                  </Box>
                ) : (
                  <TableContainer component={Paper} variant="outlined">
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell><strong>Time Slot</strong></TableCell>
                          <TableCell><strong>Duration</strong></TableCell>
                          <TableCell><strong>Status</strong></TableCell>
                          <TableCell><strong>Actions</strong></TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {schedules.map((schedule) => (
                          <TableRow key={schedule.id}>
                            <TableCell>
                              <Typography variant="body1" fontWeight="medium">
                                {schedule.startTime} - {schedule.endTime}
                              </Typography>
                            </TableCell>
                            <TableCell>
                              <Chip
                                label={`${schedule.slotDuration} mins`}
                                size="small"
                                color="info"
                              />
                            </TableCell>
                            <TableCell>
                              <Chip
                                label={schedule.isAvailable ? 'Available' : 'Unavailable'}
                                color={schedule.isAvailable ? 'success' : 'default'}
                                icon={schedule.isAvailable ? <Visibility /> : <VisibilityOff />}
                              />
                            </TableCell>
                            <TableCell>
                              <Stack direction="row" spacing={1}>
                                <FormControlLabel
                                  control={
                                    <Switch
                                      checked={schedule.isAvailable}
                                      onChange={() => handleToggleAvailability(schedule.id, schedule.isAvailable)}
                                      size="small"
                                    />
                                  }
                                  label=""
                                />
                                <IconButton
                                  size="small"
                                  color="error"
                                  onClick={() => handleDeleteSchedule(schedule.id)}
                                >
                                  <Delete />
                                </IconButton>
                              </Stack>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                )}
              </CardContent>
            </Card>
          </CardContent>
        </Card>

        {/* Create Schedule Dialog */}
        <Dialog 
          open={createDialog} 
          onClose={() => setCreateDialog(false)}
          maxWidth="sm" 
          fullWidth
        >
          <DialogTitle sx={{ color: 'primary.main' }}>
            Create Schedule for {selectedDate.format('DD/MM/YYYY')}
          </DialogTitle>
          <DialogContent>
            <Grid container spacing={3} sx={{ mt: 1 }}>
              <Grid item xs={12}>
                <Alert severity="info" sx={{ mb: 2 }}>
                  Creating a schedule will replace any existing schedule for this date.
                </Alert>
              </Grid>
              <Grid item xs={6}>
                <TimePicker
                  label="Start Time"
                  value={scheduleForm.startTime}
                  onChange={(newValue) => setScheduleForm({...scheduleForm, startTime: newValue})}
                  renderInput={(params) => <TextField {...params} fullWidth />}
                />
              </Grid>
              <Grid item xs={6}>
                <TimePicker
                  label="End Time"
                  value={scheduleForm.endTime}
                  onChange={(newValue) => setScheduleForm({...scheduleForm, endTime: newValue})}
                  renderInput={(params) => <TextField {...params} fullWidth />}
                />
              </Grid>
              <Grid item xs={12}>
                <FormControl fullWidth>
                  <InputLabel>Slot Duration</InputLabel>
                  <Select
                    value={scheduleForm.slotDuration}
                    onChange={(e) => setScheduleForm({...scheduleForm, slotDuration: e.target.value})}
                    label="Slot Duration"
                  >
                    <MenuItem value={15}>15 minutes</MenuItem>
                    <MenuItem value={30}>30 minutes</MenuItem>
                    <MenuItem value={45}>45 minutes</MenuItem>
                    <MenuItem value={60}>1 hour</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setCreateDialog(false)}>
              Cancel
            </Button>
            <Button 
              variant="contained" 
              onClick={handleCreateSchedule}
              disabled={loading}
            >
              {loading ? 'Creating...' : 'Create Schedule'}
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </LocalizationProvider>
  );
};

export default ScheduleManagement;