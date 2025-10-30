package com.physiotherapy.appointment.controller;

import com.physiotherapy.appointment.dto.BookingRequest;
import com.physiotherapy.appointment.dto.AppointmentResponseDTO;
import com.physiotherapy.appointment.entity.Physiotherapist;
import com.physiotherapy.appointment.service.AppointmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/appointments")
@CrossOrigin(origins = "http://localhost:5173")
public class AppointmentController {
    
    @Autowired
    private AppointmentService appointmentService;
    
    @PostMapping("/book")
    public ResponseEntity<String> bookAppointment(@RequestBody BookingRequest request) {
        try {
            String result = appointmentService.bookAppointment(request);
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Booking failed: " + e.getMessage());
        }
    }
    
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<AppointmentResponseDTO>> getUserAppointments(@PathVariable Long userId) {
        try {
            List<AppointmentResponseDTO> appointments = appointmentService.getUserAppointments(userId);
            return ResponseEntity.ok(appointments);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @GetMapping("/physio/{physioId}")
    public ResponseEntity<List<AppointmentResponseDTO>> getPhysiotherapistAppointments(@PathVariable Long physioId) {
        try {
            List<AppointmentResponseDTO> appointments = appointmentService.getPhysiotherapistAppointments(physioId);
            return ResponseEntity.ok(appointments);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @GetMapping("/physiotherapists")
    public ResponseEntity<List<Physiotherapist>> getAllPhysiotherapists() {
        try {
            List<Physiotherapist> physiotherapists = appointmentService.getAllPhysiotherapists();
            return ResponseEntity.ok(physiotherapists);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @PutMapping("/{appointmentId}/status")
    public ResponseEntity<String> updateAppointmentStatus(@PathVariable Long appointmentId, @RequestParam String status) {
        try {
            String result = appointmentService.updateAppointmentStatus(appointmentId, status);
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Status update failed: " + e.getMessage());
        }
    }
    
    @PostMapping("/update-statuses")
    public ResponseEntity<String> updateAppointmentStatusesByTime() {
        try {
            String result = appointmentService.updateAppointmentStatusesByTime();
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Status update failed: " + e.getMessage());
        }
    }
    
    @GetMapping("/available-slots/{physiotherapistId}")
    public ResponseEntity<List<String>> getAvailableSlots(@PathVariable Long physiotherapistId, @RequestParam String date) {
        try {
            List<String> availableSlots = appointmentService.getAvailableSlots(physiotherapistId, date);
            return ResponseEntity.ok(availableSlots);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
}