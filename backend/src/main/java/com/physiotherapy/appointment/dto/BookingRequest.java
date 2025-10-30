package com.physiotherapy.appointment.dto;

import java.time.LocalDate;
import java.time.LocalTime;

public class BookingRequest {
    private Long physiotherapistId;
    private LocalDate date;
    private LocalTime time;
    private Long userId;
    
    public BookingRequest() {}
    
    public BookingRequest(Long physiotherapistId, LocalDate date, LocalTime time, Long userId) {
        this.physiotherapistId = physiotherapistId;
        this.date = date;
        this.time = time;
        this.userId = userId;
    }
    
    // Getters and Setters
    public Long getPhysiotherapistId() {
        return physiotherapistId;
    }
    
    public void setPhysiotherapistId(Long physiotherapistId) {
        this.physiotherapistId = physiotherapistId;
    }
    
    public LocalDate getDate() {
        return date;
    }
    
    public void setDate(LocalDate date) {
        this.date = date;
    }
    
    public LocalTime getTime() {
        return time;
    }
    
    public void setTime(LocalTime time) {
        this.time = time;
    }
    
    public Long getUserId() {
        return userId;
    }
    
    public void setUserId(Long userId) {
        this.userId = userId;
    }
}