package com.physiotherapy.appointment.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;
import java.util.List;

@Entity
@Table(name = "schedules")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Schedule {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "physiotherapist_id", nullable = false)
    private Long physiotherapistId;
    
    @Column(name = "available_date", nullable = false)
    private LocalDate availableDate;
    
    @ElementCollection
    @CollectionTable(name = "available_time_slots", joinColumns = @JoinColumn(name = "schedule_id"))
    @Column(name = "time_slot")
    private List<String> availableTimeSlots;
    
    @Column(name = "is_available", nullable = false)
    private Boolean isAvailable = true;
}