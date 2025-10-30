package com.physiotherapy.appointment.dto;

import java.time.LocalDateTime;

public class RatingResponseDTO {
    private Long id;
    private Long userId;
    private String userName;
    private Long physiotherapistId;
    private String physiotherapistName;
    private Long appointmentId;
    private Integer rating;
    private String feedback;
    private LocalDateTime createdAt;

    // Default constructor
    public RatingResponseDTO() {}

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getUserName() {
        return userName;
    }

    public void setUserName(String userName) {
        this.userName = userName;
    }

    public Long getPhysiotherapistId() {
        return physiotherapistId;
    }

    public void setPhysiotherapistId(Long physiotherapistId) {
        this.physiotherapistId = physiotherapistId;
    }

    public String getPhysiotherapistName() {
        return physiotherapistName;
    }

    public void setPhysiotherapistName(String physiotherapistName) {
        this.physiotherapistName = physiotherapistName;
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

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}