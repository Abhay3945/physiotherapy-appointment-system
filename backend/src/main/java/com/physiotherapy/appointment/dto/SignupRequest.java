package com.physiotherapy.appointment.dto;

import com.physiotherapy.appointment.entity.User.Role;
import java.math.BigDecimal;

public class SignupRequest {
    private String name;
    private String email;
    private String password;
    private Role role;
    
    // User specific fields
    private Integer age;
    private String gender;
    private String contactNumber;
    
    // Physiotherapist specific fields
    private String qualification;
    private String specialization;
    private String clinicAddress;
    private BigDecimal feesPerAppointment;
    
    // Constructors
    public SignupRequest() {}
    
    public SignupRequest(String name, String email, String password, Role role) {
        this.name = name;
        this.email = email;
        this.password = password;
        this.role = role;
    }
    
    // Getters and Setters
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
    
    public Role getRole() { return role; }
    public void setRole(Role role) { this.role = role; }
    
    public Integer getAge() { return age; }
    public void setAge(Integer age) { this.age = age; }
    
    public String getGender() { return gender; }
    public void setGender(String gender) { this.gender = gender; }
    
    public String getContactNumber() { return contactNumber; }
    public void setContactNumber(String contactNumber) { this.contactNumber = contactNumber; }
    
    public String getQualification() { return qualification; }
    public void setQualification(String qualification) { this.qualification = qualification; }
    
    public String getSpecialization() { return specialization; }
    public void setSpecialization(String specialization) { this.specialization = specialization; }
    
    public String getClinicAddress() { return clinicAddress; }
    public void setClinicAddress(String clinicAddress) { this.clinicAddress = clinicAddress; }
    
    public BigDecimal getFeesPerAppointment() { return feesPerAppointment; }
    public void setFeesPerAppointment(BigDecimal feesPerAppointment) { this.feesPerAppointment = feesPerAppointment; }
}