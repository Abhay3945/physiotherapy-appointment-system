package com.physiotherapy.appointment.dto;

public class LoginResponse {
    private String message;
    private String role;
    private Long userId;
    private String name;
    private boolean success;
    
    public LoginResponse() {}
    
    public LoginResponse(String message, String role, Long userId, String name, boolean success) {
        this.message = message;
        this.role = role;
        this.userId = userId;
        this.name = name;
        this.success = success;
    }
    
    // Getters and Setters
    public String getMessage() {
        return message;
    }
    
    public void setMessage(String message) {
        this.message = message;
    }
    
    public String getRole() {
        return role;
    }
    
    public void setRole(String role) {
        this.role = role;
    }
    
    public Long getUserId() {
        return userId;
    }
    
    public void setUserId(Long userId) {
        this.userId = userId;
    }
    
    public String getName() {
        return name;
    }
    
    public void setName(String name) {
        this.name = name;
    }
    
    public boolean isSuccess() {
        return success;
    }
    
    public void setSuccess(boolean success) {
        this.success = success;
    }
}