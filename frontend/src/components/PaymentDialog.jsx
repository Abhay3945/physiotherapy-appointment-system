import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Grid,
  Typography,
  Box,
  Card,
  CardContent,
  Divider,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from '@mui/material';
import { CreditCard, Security, CheckCircle } from '@mui/icons-material';

const PaymentDialog = ({ 
  open, 
  onClose, 
  appointmentDetails, 
  onPaymentSuccess 
}) => {
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: '',
    paymentMethod: 'card'
  });
  const [processing, setProcessing] = useState(false);
  const [step, setStep] = useState('payment'); // 'payment' or 'success'

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setPaymentData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const handleCardNumberChange = (e) => {
    const formatted = formatCardNumber(e.target.value);
    setPaymentData(prev => ({
      ...prev,
      cardNumber: formatted
    }));
  };

  const handlePayment = async () => {
    setProcessing(true);
    
    // Mock payment processing
    setTimeout(() => {
      setProcessing(false);
      setStep('success');
      
      // Call the success callback after another delay
      setTimeout(() => {
        onPaymentSuccess({
          paymentId: `PAY_${Date.now()}`,
          amount: appointmentDetails?.fees,
          method: paymentData.paymentMethod,
          cardLast4: paymentData.cardNumber.slice(-4)
        });
      }, 2000);
    }, 2000);
  };

  const handleClose = () => {
    if (step !== 'success') {
      onClose();
    }
  };

  return (
    <Dialog 
      open={open} 
      onClose={handleClose}
      maxWidth="sm" 
      fullWidth
      disableEscapeKeyDown={processing || step === 'success'}
    >
      <DialogTitle sx={{ pb: 1 }}>
        <Box display="flex" alignItems="center" gap={1}>
          <CreditCard color="primary" />
          <Typography variant="h6">
            {step === 'payment' ? 'Payment Details' : 'Payment Successful'}
          </Typography>
        </Box>
      </DialogTitle>

      <DialogContent>
        {step === 'payment' ? (
          <>
            {/* Appointment Summary */}
            <Card variant="outlined" sx={{ mb: 3 }}>
              <CardContent>
                <Typography variant="h6" color="primary" gutterBottom>
                  Appointment Summary
                </Typography>
                <Grid container spacing={1}>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="textSecondary">Doctor:</Typography>
                    <Typography variant="body1">{appointmentDetails?.physiotherapistName}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="textSecondary">Specialization:</Typography>
                    <Typography variant="body1">{appointmentDetails?.specialization}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="textSecondary">Date & Time:</Typography>
                    <Typography variant="body1">
                      {appointmentDetails?.date} at {appointmentDetails?.time}
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="textSecondary">Fees:</Typography>
                    <Typography variant="h6" color="primary">
                      ₹{appointmentDetails?.fees}
                    </Typography>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>

            <Divider sx={{ mb: 3 }} />

            {/* Payment Form */}
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <FormControl fullWidth>
                  <InputLabel>Payment Method</InputLabel>
                  <Select
                    name="paymentMethod"
                    value={paymentData.paymentMethod}
                    onChange={handleInputChange}
                    label="Payment Method"
                  >
                    <MenuItem value="card">Credit/Debit Card</MenuItem>
                    <MenuItem value="upi">UPI Payment</MenuItem>
                    <MenuItem value="netbanking">Net Banking</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              {paymentData.paymentMethod === 'card' && (
                <>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Cardholder Name"
                      name="cardholderName"
                      value={paymentData.cardholderName}
                      onChange={handleInputChange}
                      required
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Card Number"
                      name="cardNumber"
                      value={paymentData.cardNumber}
                      onChange={handleCardNumberChange}
                      placeholder="1234 5678 9012 3456"
                      inputProps={{ maxLength: 19 }}
                      required
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <TextField
                      fullWidth
                      label="Expiry Date"
                      name="expiryDate"
                      value={paymentData.expiryDate}
                      onChange={handleInputChange}
                      placeholder="MM/YY"
                      inputProps={{ maxLength: 5 }}
                      required
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <TextField
                      fullWidth
                      label="CVV"
                      name="cvv"
                      value={paymentData.cvv}
                      onChange={handleInputChange}
                      type="password"
                      inputProps={{ maxLength: 3 }}
                      required
                    />
                  </Grid>
                </>
              )}

              {paymentData.paymentMethod === 'upi' && (
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="UPI ID"
                    placeholder="yourname@paytm"
                    required
                  />
                </Grid>
              )}

              {paymentData.paymentMethod === 'netbanking' && (
                <Grid item xs={12}>
                  <FormControl fullWidth required>
                    <InputLabel>Select Bank</InputLabel>
                    <Select label="Select Bank">
                      <MenuItem value="sbi">State Bank of India</MenuItem>
                      <MenuItem value="hdfc">HDFC Bank</MenuItem>
                      <MenuItem value="icici">ICICI Bank</MenuItem>
                      <MenuItem value="axis">Axis Bank</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
              )}
            </Grid>

            <Box sx={{ mt: 3, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
              <Box display="flex" alignItems="center" gap={1} mb={1}>
                <Security fontSize="small" color="primary" />
                <Typography variant="body2" fontWeight="bold">
                  Secure Payment
                </Typography>
              </Box>
              <Typography variant="caption" color="textSecondary">
                Your payment information is encrypted and secure. We do not store your card details.
              </Typography>
            </Box>
          </>
        ) : (
          /* Success Step */
          <Box textAlign="center" py={4}>
            <CheckCircle 
              sx={{ fontSize: 80, color: 'success.main', mb: 2 }} 
            />
            <Typography variant="h5" color="success.main" gutterBottom>
              Payment Successful!
            </Typography>
            <Typography variant="body1" color="textSecondary" mb={3}>
              Your appointment has been confirmed. You will receive a confirmation email shortly.
            </Typography>
            
            <Alert severity="success" sx={{ mt: 2 }}>
              Booking confirmed for {appointmentDetails?.date} at {appointmentDetails?.time}
            </Alert>
          </Box>
        )}
      </DialogContent>

      <DialogActions sx={{ p: 3 }}>
        {step === 'payment' ? (
          <>
            <Button 
              onClick={onClose} 
              disabled={processing}
            >
              Cancel
            </Button>
            <Button 
              variant="contained" 
              onClick={handlePayment}
              disabled={processing}
              sx={{ minWidth: 120 }}
            >
              {processing ? 'Processing...' : `Pay ₹${appointmentDetails?.fees}`}
            </Button>
          </>
        ) : (
          <Button 
            variant="contained" 
            onClick={() => {
              setStep('payment');
              onClose();
            }}
            fullWidth
          >
            Continue to Dashboard
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
};

export default PaymentDialog;