package com.physiotherapy.appointment.service;

import com.physiotherapy.appointment.entity.PhysiotherapistSchedule;
import com.physiotherapy.appointment.entity.Physiotherapist;
import com.physiotherapy.appointment.repository.PhysiotherapistScheduleRepository;
import com.physiotherapy.appointment.repository.PhysiotherapistRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.ArrayList;

@Service
@Transactional
public class PhysiotherapistScheduleService {
    
    @Autowired
    private PhysiotherapistScheduleRepository scheduleRepository;
    
    @Autowired
    private PhysiotherapistRepository physiotherapistRepository;
    
    public List<PhysiotherapistSchedule> getScheduleByPhysiotherapistAndDate(Long physiotherapistId, LocalDate date) {
        return scheduleRepository.findByPhysiotherapistIdAndDate(physiotherapistId, date);
    }
    
    public List<PhysiotherapistSchedule> getAvailableScheduleByPhysiotherapistAndDate(Long physiotherapistId, LocalDate date) {
        return scheduleRepository.findAvailableSchedulesByPhysiotherapistAndDate(physiotherapistId, date);
    }
    
    public PhysiotherapistSchedule createSchedule(PhysiotherapistSchedule schedule) {
        return scheduleRepository.save(schedule);
    }
    
    public List<PhysiotherapistSchedule> createDailySchedule(Long physiotherapistId, LocalDate date, 
                                                           LocalTime startTime, LocalTime endTime, 
                                                           Integer slotDuration) {
        // Check if physiotherapist exists
        Physiotherapist physiotherapist = physiotherapistRepository.findById(physiotherapistId)
            .orElseThrow(() -> new RuntimeException("Physiotherapist not found"));
        
        // Delete existing schedule for the date
        if (scheduleRepository.existsByPhysiotherapistIdAndDate(physiotherapistId, date)) {
            scheduleRepository.deleteByPhysiotherapistIdAndDate(physiotherapistId, date);
        }
        
        List<PhysiotherapistSchedule> schedules = new ArrayList<>();
        LocalTime currentTime = startTime;
        
        // Create time slots
        while (currentTime.isBefore(endTime)) {
            LocalTime slotEndTime = currentTime.plusMinutes(slotDuration);
            if (slotEndTime.isAfter(endTime)) {
                break;
            }
            
            PhysiotherapistSchedule schedule = new PhysiotherapistSchedule();
            schedule.setPhysiotherapist(physiotherapist);
            schedule.setDate(date);
            schedule.setStartTime(currentTime);
            schedule.setEndTime(slotEndTime);
            schedule.setSlotDuration(slotDuration);
            schedule.setIsAvailable(true);
            schedule.setMaxAppointments(1);
            schedule.setScheduleType(PhysiotherapistSchedule.ScheduleType.DAILY);
            
            schedules.add(scheduleRepository.save(schedule));
            currentTime = slotEndTime;
        }
        
        return schedules;
    }
    
    public List<PhysiotherapistSchedule> getSchedulesForWeek(Long physiotherapistId, LocalDate startDate) {
        LocalDate endDate = startDate.plusDays(6);
        return scheduleRepository.findByPhysiotherapistIdAndDateBetween(physiotherapistId, startDate, endDate);
    }
    
    public void updateScheduleAvailability(Long scheduleId, Boolean isAvailable) {
        PhysiotherapistSchedule schedule = scheduleRepository.findById(scheduleId)
            .orElseThrow(() -> new RuntimeException("Schedule not found"));
        schedule.setIsAvailable(isAvailable);
        scheduleRepository.save(schedule);
    }
    
    public void deleteSchedule(Long scheduleId) {
        scheduleRepository.deleteById(scheduleId);
    }
    
    public void deleteSchedulesByDate(Long physiotherapistId, LocalDate date) {
        scheduleRepository.deleteByPhysiotherapistIdAndDate(physiotherapistId, date);
    }
    
    public List<String> getAvailableTimeSlots(Long physiotherapistId, LocalDate date) {
        List<PhysiotherapistSchedule> availableSchedules = getAvailableScheduleByPhysiotherapistAndDate(physiotherapistId, date);
        List<String> timeSlots = new ArrayList<>();
        
        for (PhysiotherapistSchedule schedule : availableSchedules) {
            timeSlots.add(schedule.getStartTime().toString());
        }
        
        return timeSlots;
    }
}