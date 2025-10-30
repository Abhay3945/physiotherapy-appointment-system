package com.physiotherapy.appointment.dto;

import java.time.LocalDateTime;

public class RatingRequestDTO {
    private Long userId;
    private Long physiotherapistId;
    private Long appointmentId;
    private Integer rating;
    private String feedback;

    // Default constructor
    public RatingRequestDTO() {}

    // Getters and Setters
    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public Long getPhysiotherapistId() {
        return physiotherapistId;
    }

    public void setPhysiotherapistId(Long physiotherapistId) {
        this.physiotherapistId = physiotherapistId;
    }

    public Long getAppointmentId() {
        return appointmentId;
    }

    public void setAppointmentId(Long appointmentId) {
        this.appointmentId = appointmentId;
    }

    public Integer getRating() {
        return rating;
    }

    public void setRating(Integer rating) {
        this.rating = rating;
    }

    public String getFeedback() {
        return feedback;
    }

    public void setFeedback(String feedback) {
        this.feedback = feedback;
    }
}