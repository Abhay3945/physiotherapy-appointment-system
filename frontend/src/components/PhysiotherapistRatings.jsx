import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Avatar,
  Stack,
  Rating as MuiRating,
  Divider,
  Pagination,
  CircularProgress,
  Chip,
  Button,
  Collapse,
  IconButton
} from '@mui/material';
import { Person, Star, ExpandMore, ExpandLess } from '@mui/icons-material';
import { ratingAPI } from '../services/api';

const PhysiotherapistRatings = ({ physiotherapistId, physiotherapistName }) => {
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [averageRating, setAverageRating] = useState(0);
  const [totalRatings, setTotalRatings] = useState(0);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    fetchRatings();
    fetchRatingStats();
  }, [physiotherapistId, page]);

  const fetchRatings = async () => {
    try {
      setLoading(true);
      const response = await ratingAPI.getPhysiotherapistRatings(physiotherapistId, page, 3);
      setRatings(response.data.content || []);
      setTotalPages(response.data.totalPages || 0);
    } catch (error) {
      console.error('Failed to fetch ratings:', error);
      setRatings([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchRatingStats = async () => {
    try {
      const [avgResponse, totalResponse] = await Promise.all([
        ratingAPI.getAverageRating(physiotherapistId),
        ratingAPI.getTotalRatings(physiotherapistId)
      ]);
      setAverageRating(avgResponse.data || 0);
      setTotalRatings(totalResponse.data || 0);
    } catch (error) {
      console.error('Failed to fetch rating stats:', error);
    }
  };

  const handlePageChange = (event, newPage) => {
    setPage(newPage - 1); // Material-UI pagination is 1-indexed
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <Box sx={{ mt: 2 }}>
      {/* Rating Summary - Clickable */}
      <Card 
        sx={{ 
          mb: 2, 
          backgroundColor: '#f8f9fa',
          cursor: totalRatings > 0 ? 'pointer' : 'default',
          '&:hover': totalRatings > 0 ? { backgroundColor: '#e9ecef' } : {}
        }}
        onClick={() => totalRatings > 0 && setExpanded(!expanded)}
      >
        <CardContent sx={{ pb: 2 }}>
          <Stack direction="row" alignItems="center" justifyContent="space-between">
            <Stack direction="row" alignItems="center" spacing={2}>
              <Star color="primary" />
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Patient Reviews
              </Typography>
            </Stack>
            <Stack direction="row" alignItems="center" spacing={1}>
              {totalRatings > 0 ? (
                <>
                  <MuiRating value={averageRating} readOnly precision={0.1} size="small" />
                  <Typography variant="body2" color="text.secondary">
                    {averageRating.toFixed(1)} ({totalRatings} review{totalRatings !== 1 ? 's' : ''})
                  </Typography>
                  <IconButton size="small">
                    {expanded ? <ExpandLess /> : <ExpandMore />}
                  </IconButton>
                </>
              ) : (
                <Typography variant="body2" color="text.secondary">
                  No reviews yet
                </Typography>
              )}
            </Stack>
          </Stack>
        </CardContent>
      </Card>

      {/* Reviews List - Collapsible */}
      <Collapse in={expanded && totalRatings > 0}>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 3 }}>
            <CircularProgress size={30} />
          </Box>
        ) : ratings.length > 0 ? (
        <Stack spacing={2}>
          {ratings.map((rating, index) => (
            <Card key={rating.id} sx={{ border: '1px solid #e0e0e0' }}>
              <CardContent>
                <Stack direction="row" alignItems="flex-start" spacing={2}>
                  <Avatar sx={{ bgcolor: 'primary.main', width: 40, height: 40 }}>
                    <Person />
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        {rating.userName}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {formatDate(rating.createdAt)}
                      </Typography>
                    </Stack>
                    
                    <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
                      <MuiRating value={rating.rating} readOnly size="small" />
                      <Chip 
                        label={`${rating.rating}/5`} 
                        size="small" 
                        color="primary" 
                        variant="outlined" 
                      />
                    </Stack>
                    
                    {rating.feedback && (
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                        "{rating.feedback}"
                      </Typography>
                    )}
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          ))}
          
          {/* Pagination */}
          {totalPages > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
              <Pagination
                count={totalPages}
                page={page + 1}
                onChange={handlePageChange}
                color="primary"
                size="small"
              />
            </Box>
          )}
        </Stack>
      ) : (
        <Card sx={{ textAlign: 'center', py: 3, backgroundColor: '#f8f9fa' }}>
          <CardContent>
            <Star sx={{ fontSize: 48, color: 'text.secondary', mb: 1 }} />
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No reviews yet
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Be the first to review Dr. {physiotherapistName}
            </Typography>
          </CardContent>
        </Card>
      )}
      </Collapse>
    </Box>
  );
};

export default PhysiotherapistRatings;