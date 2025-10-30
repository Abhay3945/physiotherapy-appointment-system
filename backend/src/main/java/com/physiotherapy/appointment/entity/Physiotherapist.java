package com.physiotherapy.appointment.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.math.BigDecimal;

@Entity
@Table(name = "physiotherapists")
@Data
@NoArgsConstructor
@AllArgsConstructor
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class Physiotherapist {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String name;
    
    @Column(nullable = false, unique = true)
    private String email;
    
    @Column(nullable = false)
    private String password;
    
    @Column(nullable = false)
    private String qualification;
    
    @Column(nullable = false)
    private String specialization;
    
    @Column(name = "clinic_address", nullable = false)
    private String clinicAddress;
    
    @Column(name = "fees_per_appointment", nullable = false)
    private BigDecimal feesPerAppointment;
    
    @Column(name = "contact_number", nullable = false)
    private String contactNumber;
    
    @Column(name = "email_verified", nullable = false)
    private Boolean emailVerified = false;
}