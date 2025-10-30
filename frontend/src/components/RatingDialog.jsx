import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  TextField,
  Rating as MuiRating,
  Stack,
  CircularProgress
} from '@mui/material';
import { Star } from '@mui/icons-material';
import { ratingAPI } from '../services/api';

const RatingDialog = ({ open, onClose, appointment, onRatingSubmitted, existingRating, editMode }) => {
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (editMode && existingRating) {
      setRating(existingRating.rating);
      setFeedback(existingRating.feedback || '');
    } else {
      setRating(0);
      setFeedback('');
    }
  }, [editMode, existingRating, open]);

  const handleSubmit = async () => {
    if (rating === 0) {
      setError('Please select a rating');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const ratingData = {
        userId: appointment.userId,
        physiotherapistId: appointment.physiotherapistId,
        appointmentId: appointment.id,
        rating: rating,
        feedback: feedback.trim()
      };

      if (editMode && existingRating) {
        await ratingAPI.updateRating(existingRating.id, ratingData);
      } else {
        await ratingAPI.submitRating(ratingData);
      }
      
      // Reset form and close dialog
      setRating(0);
      setFeedback('');
      onRatingSubmitted();
      onClose();
    } catch (error) {
      setError(error.response?.data || `Failed to ${editMode ? 'update' : 'submit'} rating`);
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!submitting) {
      setRating(0);
      setFeedback('');
      setError('');
      onClose();
    }
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Stack direction="row" alignItems="center" spacing={2}>
          <Star color="primary" />
          <Typography variant="h6">
            {editMode ? 'Edit Your Rating for' : 'Rate Your Experience with'} Dr. {appointment?.physiotherapistName}
          </Typography>
        </Stack>
      </DialogTitle>
      
      <DialogContent>
        <Stack spacing={3} sx={{ mt: 1 }}>
          <Box>
            <Typography variant="body1" sx={{ mb: 2, fontWeight: 500 }}>
              How would you rate your appointment experience?
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
              <MuiRating
                size="large"
                value={rating}
                onChange={(event, newValue) => {
                  setRating(newValue);
                  setError('');
                }}
                sx={{
                  fontSize: '3rem',
                  '& .MuiRating-iconFilled': {
                    color: '#ffd700'
                  }
                }}
              />
            </Box>
            {rating > 0 && (
              <Typography 
                variant="body2" 
                color="text.secondary" 
                align="center" 
                sx={{ mt: 1 }}
              >
                {rating === 1 && 'Poor'}
                {rating === 2 && 'Fair'}
                {rating === 3 && 'Good'}
                {rating === 4 && 'Very Good'}
                {rating === 5 && 'Excellent'}
              </Typography>
            )}
          </Box>

          <TextField
            label="Feedback (Optional)"
            placeholder="Share your experience to help others..."
            multiline
            rows={4}
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            variant="outlined"
            fullWidth
          />

          {error && (
            <Typography color="error" variant="body2">
              {error}
            </Typography>
          )}
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 3 }}>
        <Button 
          onClick={handleClose} 
          disabled={submitting}
          color="inherit"
        >
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={submitting || rating === 0}
          sx={{ minWidth: 120 }}
        >
          {submitting ? (
            <CircularProgress size={24} color="inherit" />
          ) : (
            editMode ? 'Update Rating' : 'Submit Rating'
          )}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default RatingDialog;