package com.physiotherapy.appointment.service;

import com.physiotherapy.appointment.entity.Rating;
import com.physiotherapy.appointment.entity.User;
import com.physiotherapy.appointment.entity.Physiotherapist;
import com.physiotherapy.appointment.entity.Appointment;
import com.physiotherapy.appointment.repository.RatingRepository;
import com.physiotherapy.appointment.repository.UserRepository;
import com.physiotherapy.appointment.repository.PhysiotherapistRepository;
import com.physiotherapy.appointment.repository.AppointmentRepository;
import com.physiotherapy.appointment.dto.RatingRequestDTO;
import com.physiotherapy.appointment.dto.RatingResponseDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class RatingService {

    @Autowired
    private RatingRepository ratingRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PhysiotherapistRepository physiotherapistRepository;

    @Autowired
    private AppointmentRepository appointmentRepository;

    public String submitRating(RatingRequestDTO request) {
        try {
            // Validate input
            if (request.getRating() < 1 || request.getRating() > 5) {
                throw new RuntimeException("Rating must be between 1 and 5");
            }

            // Check if rating already exists for this appointment
            Optional<Rating> existingRating = ratingRepository.findByUserIdAndAppointmentId(
                request.getUserId(), request.getAppointmentId()
            );
            if (existingRating.isPresent()) {
                throw new RuntimeException("Rating already exists for this appointment");
            }

            // Fetch entities
            User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));
            
            Physiotherapist physiotherapist = physiotherapistRepository.findById(request.getPhysiotherapistId())
                .orElseThrow(() -> new RuntimeException("Physiotherapist not found"));
            
            Appointment appointment = appointmentRepository.findById(request.getAppointmentId())
                .orElseThrow(() -> new RuntimeException("Appointment not found"));

            // Verify appointment is completed
            if (appointment.getStatus() != Appointment.Status.COMPLETED) {
                throw new RuntimeException("Can only rate completed appointments");
            }

            // Create and save rating
            Rating rating = new Rating();
            rating.setUser(user);
            rating.setPhysiotherapist(physiotherapist);
            rating.setAppointment(appointment);
            rating.setRating(request.getRating());
            rating.setFeedback(request.getFeedback());
            rating.setCreatedAt(LocalDateTime.now());

            ratingRepository.save(rating);
            return "Rating submitted successfully";

        } catch (Exception e) {
            throw new RuntimeException("Failed to submit rating: " + e.getMessage());
        }
    }

    public Page<RatingResponseDTO> getPhysiotherapistRatings(Long physiotherapistId, Pageable pageable) {
        Page<Rating> ratings = ratingRepository.findByPhysiotherapistIdOrderByCreatedAtDesc(physiotherapistId, pageable);
        return ratings.map(this::convertToDTO);
    }

    public Double getAverageRating(Long physiotherapistId) {
        return ratingRepository.getAverageRatingByPhysiotherapistId(physiotherapistId);
    }

    public Long getTotalRatings(Long physiotherapistId) {
        return ratingRepository.getTotalRatingsByPhysiotherapistId(physiotherapistId);
    }

    public RatingResponseDTO getUserRatingForAppointment(Long userId, Long appointmentId) {
        Optional<Rating> rating = ratingRepository.findByUserIdAndAppointmentId(userId, appointmentId);
        return rating.map(this::convertToDTO).orElse(null);
    }

    public String updateRating(Long ratingId, RatingRequestDTO request) {
        Optional<Rating> ratingOpt = ratingRepository.findById(ratingId);
        if (!ratingOpt.isPresent()) {
            throw new RuntimeException("Rating not found");
        }

        Rating rating = ratingOpt.get();
        rating.setRating(request.getRating());
        rating.setFeedback(request.getFeedback());
        rating.setCreatedAt(LocalDateTime.now());
        
        ratingRepository.save(rating);
        return "Rating updated successfully";
    }

    private RatingResponseDTO convertToDTO(Rating rating) {
        RatingResponseDTO dto = new RatingResponseDTO();
        dto.setId(rating.getId());
        dto.setRating(rating.getRating());
        dto.setFeedback(rating.getFeedback());
        dto.setCreatedAt(rating.getCreatedAt());

        if (rating.getUser() != null) {
            dto.setUserId(rating.getUser().getId());
            dto.setUserName(rating.getUser().getName());
        }

        if (rating.getPhysiotherapist() != null) {
            dto.setPhysiotherapistId(rating.getPhysiotherapist().getId());
            dto.setPhysiotherapistName(rating.getPhysiotherapist().getName());
        }

        if (rating.getAppointment() != null) {
            dto.setAppointmentId(rating.getAppointment().getId());
        }

        return dto;
    }
}