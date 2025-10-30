package com.physiotherapy.appointment.controller;

import com.physiotherapy.appointment.entity.PhysiotherapistSchedule;
import com.physiotherapy.appointment.service.PhysiotherapistScheduleService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.Map;
import java.util.HashMap;

@RestController
@RequestMapping("/api/schedules")
@CrossOrigin(origins = "http://localhost:5173")
public class PhysiotherapistScheduleController {
    
    @Autowired
    private PhysiotherapistScheduleService scheduleService;
    
    @GetMapping("/physiotherapist/{physiotherapistId}/date/{date}")
    public ResponseEntity<List<PhysiotherapistSchedule>> getScheduleByDate(
            @PathVariable Long physiotherapistId,
            @PathVariable String date) {
        try {
            LocalDate scheduleDate = LocalDate.parse(date);
            List<PhysiotherapistSchedule> schedules = scheduleService.getScheduleByPhysiotherapistAndDate(physiotherapistId, scheduleDate);
            return ResponseEntity.ok(schedules);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @GetMapping("/physiotherapist/{physiotherapistId}/available/{date}")
    public ResponseEntity<List<String>> getAvailableTimeSlots(
            @PathVariable Long physiotherapistId,
            @PathVariable String date) {
        try {
            LocalDate scheduleDate = LocalDate.parse(date);
            List<String> availableSlots = scheduleService.getAvailableTimeSlots(physiotherapistId, scheduleDate);
            return ResponseEntity.ok(availableSlots);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @PostMapping("/physiotherapist/{physiotherapistId}/create-daily")
    public ResponseEntity<?> createDailySchedule(
            @PathVariable Long physiotherapistId,
            @RequestBody CreateScheduleRequest request) {
        try {
            LocalDate date = LocalDate.parse(request.getDate());
            LocalTime startTime = LocalTime.parse(request.getStartTime());
            LocalTime endTime = LocalTime.parse(request.getEndTime());
            
            List<PhysiotherapistSchedule> schedules = scheduleService.createDailySchedule(
                physiotherapistId, date, startTime, endTime, request.getSlotDuration());
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Schedule created successfully");
            response.put("schedules", schedules);
            response.put("totalSlots", schedules.size());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", "Failed to create schedule: " + e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }
    
    @PutMapping("/{scheduleId}/availability")
    public ResponseEntity<?> updateScheduleAvailability(
            @PathVariable Long scheduleId,
            @RequestBody Map<String, Boolean> request) {
        try {
            Boolean isAvailable = request.get("isAvailable");
            scheduleService.updateScheduleAvailability(scheduleId, isAvailable);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Schedule availability updated");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", "Failed to update availability: " + e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }
    
    @DeleteMapping("/{scheduleId}")
    public ResponseEntity<?> deleteSchedule(@PathVariable Long scheduleId) {
        try {
            scheduleService.deleteSchedule(scheduleId);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Schedule deleted successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", "Failed to delete schedule: " + e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }
    
    @DeleteMapping("/physiotherapist/{physiotherapistId}/date/{date}")
    public ResponseEntity<?> deleteSchedulesByDate(
            @PathVariable Long physiotherapistId,
            @PathVariable String date) {
        try {
            LocalDate scheduleDate = LocalDate.parse(date);
            scheduleService.deleteSchedulesByDate(physiotherapistId, scheduleDate);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "All schedules for the date deleted successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", "Failed to delete schedules: " + e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }
    
    @GetMapping("/physiotherapist/{physiotherapistId}/week/{startDate}")
    public ResponseEntity<List<PhysiotherapistSchedule>> getWeekSchedule(
            @PathVariable Long physiotherapistId,
            @PathVariable String startDate) {
        try {
            LocalDate start = LocalDate.parse(startDate);
            List<PhysiotherapistSchedule> schedules = scheduleService.getSchedulesForWeek(physiotherapistId, start);
            return ResponseEntity.ok(schedules);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    // Inner class for request body
    public static class CreateScheduleRequest {
        private String date;
        private String startTime;
        private String endTime;
        private Integer slotDuration = 30;
        
        // Getters and setters
        public String getDate() { return date; }
        public void setDate(String date) { this.date = date; }
        public String getStartTime() { return startTime; }
        public void setStartTime(String startTime) { this.startTime = startTime; }
        public String getEndTime() { return endTime; }
        public void setEndTime(String endTime) { this.endTime = endTime; }
        public Integer getSlotDuration() { return slotDuration; }
        public void setSlotDuration(Integer slotDuration) { this.slotDuration = slotDuration; }
    }
}