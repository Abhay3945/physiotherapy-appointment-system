package com.physiotherapy.appointment.service;

import com.physiotherapy.appointment.entity.Appointment;
import com.physiotherapy.appointment.entity.User;
import com.physiotherapy.appointment.entity.Physiotherapist;
import com.physiotherapy.appointment.entity.PhysiotherapistSchedule;
import com.physiotherapy.appointment.repository.AppointmentRepository;
import com.physiotherapy.appointment.repository.UserRepository;
import com.physiotherapy.appointment.repository.PhysiotherapistRepository;
import com.physiotherapy.appointment.repository.PhysiotherapistScheduleRepository;
import com.physiotherapy.appointment.dto.BookingRequest;
import com.physiotherapy.appointment.dto.AppointmentResponseDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.ArrayList;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class AppointmentService {
    
    @Autowired
    private AppointmentRepository appointmentRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private PhysiotherapistRepository physiotherapistRepository;
    
    @Autowired
    private PhysiotherapistScheduleRepository physiotherapistScheduleRepository;
    
    public String bookAppointment(BookingRequest request) {
        try {
            // Validate user exists
            var userOpt = userRepository.findById(request.getUserId());
            if (userOpt.isEmpty()) {
                return "User not found";
            }
            
            // Validate physiotherapist exists
            var physioOpt = physiotherapistRepository.findById(request.getPhysiotherapistId());
            if (physioOpt.isEmpty()) {
                return "Physiotherapist not found";
            }
            
            User user = userOpt.get();
            Physiotherapist physiotherapist = physioOpt.get();
            
            // Check if booking is for past time (for today's date only)
            if (request.getDate().equals(LocalDate.now())) {
                LocalTime currentTime = LocalTime.now();
                if (request.getTime().isBefore(currentTime) || request.getTime().equals(currentTime)) {
                    return "Cannot book appointments for past time. Current time is " + currentTime.toString().substring(0, 5);
                }
            }
            
            // Check if time slot is already booked by another patient
            List<Appointment> existingAppointments = appointmentRepository
                .findByPhysiotherapistIdAndDateAndTime(physiotherapist.getId(), request.getDate(), request.getTime());
            
            for (Appointment existingAppt : existingAppointments) {
                if (existingAppt.getStatus() == Appointment.Status.CONFIRMED) {
                    return "This time slot is already booked by another patient. Please choose a different time.";
                }
            }
            
            // Check if physiotherapist is available at the requested time
            List<PhysiotherapistSchedule> schedules = physiotherapistScheduleRepository
                .findByPhysiotherapistIdAndDate(physiotherapist.getId(), request.getDate());
            
            boolean isAvailable = false;
            for (PhysiotherapistSchedule schedule : schedules) {
                LocalTime requestTime = request.getTime();
                if (!requestTime.isBefore(schedule.getStartTime()) && 
                    requestTime.isBefore(schedule.getEndTime()) && 
                    Boolean.TRUE.equals(schedule.getIsAvailable())) {
                    isAvailable = true;
                    break;
                }
            }
            
            if (!isAvailable) {
                return "Physiotherapist is not available at the requested time";
            }
            
            // Create appointment
            Appointment appointment = new Appointment();
            appointment.setUser(user);
            appointment.setPhysiotherapist(physiotherapist);
            appointment.setDate(request.getDate());
            appointment.setTime(request.getTime());
            appointment.setStatus(Appointment.Status.CONFIRMED);
            appointment.setPaymentStatus(Appointment.PaymentStatus.PAID);
            
            appointmentRepository.save(appointment);
            
            // Mock email notifications
            mockEmailNotification(user.getEmail(), physiotherapist.getEmail(), appointment);
            
            return "Appointment booked successfully";
        } catch (Exception e) {
            return "Booking failed: " + e.getMessage();
        }
    }
    
    public List<AppointmentResponseDTO> getUserAppointments(Long userId) {
        List<Appointment> appointments = appointmentRepository.findUpcomingAppointmentsByUserId(userId, LocalDate.now());
        return appointments.stream().map(this::convertToDTO).collect(Collectors.toList());
    }
    
    public List<AppointmentResponseDTO> getPhysiotherapistAppointments(Long physiotherapistId) {
        List<Appointment> appointments = appointmentRepository.findByPhysiotherapistId(physiotherapistId);
        return appointments.stream().map(this::convertToDTO).collect(Collectors.toList());
    }
    
    public List<Physiotherapist> getAllPhysiotherapists() {
        return physiotherapistRepository.findAll();
    }
    
    private void mockEmailNotification(String userEmail, String physioEmail, Appointment appointment) {
        System.out.println("Mock: Confirmation email sent to " + userEmail);
        System.out.println("Mock: Appointment notification sent to " + physioEmail);
        System.out.println("Appointment details: " + appointment.getDate() + " at " + appointment.getTime());
    }
    
    private AppointmentResponseDTO convertToDTO(Appointment appointment) {
        AppointmentResponseDTO dto = new AppointmentResponseDTO();
        dto.setId(appointment.getId());
        dto.setDate(appointment.getDate());
        dto.setTime(appointment.getTime());
        dto.setStatus(appointment.getStatus().toString());
        dto.setPaymentStatus(appointment.getPaymentStatus().toString());
        
        if (appointment.getUser() != null) {
            dto.setUserId(appointment.getUser().getId());
            dto.setUserName(appointment.getUser().getName());
            dto.setUserContactNumber(appointment.getUser().getContactNumber());
        }
        
        if (appointment.getPhysiotherapist() != null) {
            dto.setPhysiotherapistId(appointment.getPhysiotherapist().getId());
            dto.setPhysiotherapistName(appointment.getPhysiotherapist().getName());
            dto.setPhysiotherapistSpecialization(appointment.getPhysiotherapist().getSpecialization());
            dto.setClinicAddress(appointment.getPhysiotherapist().getClinicAddress());
        }
        
        return dto;
    }
    
    public String updateAppointmentStatus(Long appointmentId, String status) {
        try {
            Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new RuntimeException("Appointment not found"));
            
            if ("COMPLETED".equals(status) || "MISSED".equals(status) || "CANCELLED".equals(status)) {
                appointment.setStatus(Appointment.Status.valueOf(status));
                appointmentRepository.save(appointment);
                return "Appointment status updated successfully";
            } else {
                throw new RuntimeException("Invalid status: " + status);
            }
        } catch (Exception e) {
            throw new RuntimeException("Failed to update appointment status: " + e.getMessage());
        }
    }
    
    public String updateAppointmentStatusesByTime() {
        try {
            LocalDate today = LocalDate.now();
            LocalTime currentTime = LocalTime.now();
            
            // Get all confirmed appointments for today
            List<Appointment> todaysAppointments = appointmentRepository.findByDateAndStatus(today, Appointment.Status.CONFIRMED);
            
            int updatedCount = 0;
            for (Appointment appointment : todaysAppointments) {
                LocalTime appointmentTime = appointment.getTime();
                
                // If current time is more than 30 minutes after appointment time, mark as MISSED
                if (currentTime.isAfter(appointmentTime.plusMinutes(30))) {
                    appointment.setStatus(Appointment.Status.MISSED);
                    appointmentRepository.save(appointment);
                    updatedCount++;
                }
            }
            
            return "Updated " + updatedCount + " appointments based on time";
        } catch (Exception e) {
            throw new RuntimeException("Failed to update appointment statuses: " + e.getMessage());
        }
    }
    
    public List<String> getAvailableSlots(Long physiotherapistId, String dateStr) {
        List<String> availableSlots = new ArrayList<>();
        LocalDate date = LocalDate.parse(dateStr);
        
        try {
            // Get physiotherapist's schedule for the given date
            List<PhysiotherapistSchedule> schedules = physiotherapistScheduleRepository
                .findByPhysiotherapistIdAndDate(physiotherapistId, date);
            
            if (schedules.isEmpty()) {
                return availableSlots; // No schedule defined for this date
            }
            
            // Get existing appointments for this physiotherapist on this date
            List<Appointment> existingAppointments = appointmentRepository
                .findByPhysiotherapistIdAndDate(physiotherapistId, date);
            
            // Collect all booked times
            Set<LocalTime> bookedTimes = existingAppointments.stream()
                .filter(apt -> apt.getStatus() == Appointment.Status.CONFIRMED)
                .map(Appointment::getTime)
                .collect(Collectors.toSet());
            
            LocalTime currentTime = LocalTime.now();
            boolean isToday = date.equals(LocalDate.now());
            
            // Generate time slots based on schedule
            for (PhysiotherapistSchedule schedule : schedules) {
                if (Boolean.TRUE.equals(schedule.getIsAvailable())) {
                    LocalTime startTime = schedule.getStartTime();
                    LocalTime endTime = schedule.getEndTime();
                    int slotDuration = schedule.getSlotDuration(); // in minutes
                    
                    LocalTime slotTime = startTime;
                    while (slotTime.isBefore(endTime)) {
                        // Skip past times for today
                        if (isToday && slotTime.isBefore(currentTime)) {
                            slotTime = slotTime.plusMinutes(slotDuration);
                            continue;
                        }
                        
                        // Skip already booked slots
                        if (!bookedTimes.contains(slotTime)) {
                            availableSlots.add(slotTime.toString().substring(0, 5)); // Format as HH:mm
                        }
                        
                        slotTime = slotTime.plusMinutes(slotDuration);
                    }
                }
            }
            
            return availableSlots;
        } catch (Exception e) {
            return availableSlots; // Return empty list on error
        }
    }
}