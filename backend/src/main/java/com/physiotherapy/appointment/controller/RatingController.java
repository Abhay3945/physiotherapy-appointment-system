package com.physiotherapy.appointment.controller;

import com.physiotherapy.appointment.dto.RatingRequestDTO;
import com.physiotherapy.appointment.dto.RatingResponseDTO;
import com.physiotherapy.appointment.service.RatingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ratings")
@CrossOrigin(origins = "http://localhost:5173")
public class RatingController {

    @Autowired
    private RatingService ratingService;

    @PostMapping("/submit")
    public ResponseEntity<String> submitRating(@RequestBody RatingRequestDTO request) {
        try {
            String result = ratingService.submitRating(request);
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/physiotherapist/{physiotherapistId}")
    public ResponseEntity<Page<RatingResponseDTO>> getPhysiotherapistRatings(
            @PathVariable Long physiotherapistId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            Page<RatingResponseDTO> ratings = ratingService.getPhysiotherapistRatings(physiotherapistId, pageable);
            return ResponseEntity.ok(ratings);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/physiotherapist/{physiotherapistId}/average")
    public ResponseEntity<Double> getAverageRating(@PathVariable Long physiotherapistId) {
        try {
            Double average = ratingService.getAverageRating(physiotherapistId);
            return ResponseEntity.ok(average != null ? average : 0.0);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/physiotherapist/{physiotherapistId}/total")
    public ResponseEntity<Long> getTotalRatings(@PathVariable Long physiotherapistId) {
        try {
            Long total = ratingService.getTotalRatings(physiotherapistId);
            return ResponseEntity.ok(total != null ? total : 0L);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/user/{userId}/appointment/{appointmentId}")
    public ResponseEntity<RatingResponseDTO> getUserRatingForAppointment(
            @PathVariable Long userId, 
            @PathVariable Long appointmentId) {
        try {
            RatingResponseDTO rating = ratingService.getUserRatingForAppointment(userId, appointmentId);
            if (rating != null) {
                return ResponseEntity.ok(rating);
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PutMapping("/{ratingId}")
    public ResponseEntity<String> updateRating(@PathVariable Long ratingId, @RequestBody RatingRequestDTO request) {
        try {
            String result = ratingService.updateRating(ratingId, request);
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}