package com.physiotherapy.appointment.dto;

import java.time.LocalDate;
import java.time.LocalTime;

public class AppointmentResponseDTO {
    private Long id;
    private LocalDate date;
    private LocalTime time;
    private String status;
    private String paymentStatus;
    private Long userId;
    private String userName;
    private String userContactNumber;
    private Long physiotherapistId;
    private String physiotherapistName;
    private String physiotherapistSpecialization;
    private String clinicAddress;

    // Default constructor
    public AppointmentResponseDTO() {}

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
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

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getPaymentStatus() {
        return paymentStatus;
    }

    public void setPaymentStatus(String paymentStatus) {
        this.paymentStatus = paymentStatus;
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

    public String getUserContactNumber() {
        return userContactNumber;
    }

    public void setUserContactNumber(String userContactNumber) {
        this.userContactNumber = userContactNumber;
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

    public String getPhysiotherapistSpecialization() {
        return physiotherapistSpecialization;
    }

    public void setPhysiotherapistSpecialization(String physiotherapistSpecialization) {
        this.physiotherapistSpecialization = physiotherapistSpecialization;
    }

    public String getClinicAddress() {
        return clinicAddress;
    }

    public void setClinicAddress(String clinicAddress) {
        this.clinicAddress = clinicAddress;
    }
}