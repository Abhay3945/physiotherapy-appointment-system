package com.physiotherapy.appointment.repository;

import com.physiotherapy.appointment.entity.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    List<Appointment> findByUserId(Long userId);
    List<Appointment> findByPhysiotherapistId(Long physiotherapistId);
    
    @Query("SELECT a FROM Appointment a WHERE a.physiotherapist.id = :physiotherapistId AND a.date = :date")
    List<Appointment> findByPhysiotherapistIdAndDate(@Param("physiotherapistId") Long physiotherapistId, @Param("date") LocalDate date);
    
    @Query("SELECT a FROM Appointment a WHERE a.user.id = :userId AND a.date >= :currentDate ORDER BY a.date ASC, a.time ASC")
    List<Appointment> findUpcomingAppointmentsByUserId(@Param("userId") Long userId, @Param("currentDate") LocalDate currentDate);
    
    @Query("SELECT a FROM Appointment a WHERE a.date = :date AND a.status = :status")
    List<Appointment> findByDateAndStatus(@Param("date") LocalDate date, @Param("status") Appointment.Status status);
    
    @Query("SELECT a FROM Appointment a WHERE a.physiotherapist.id = :physiotherapistId AND a.date = :date AND a.time = :time")
    List<Appointment> findByPhysiotherapistIdAndDateAndTime(@Param("physiotherapistId") Long physiotherapistId, @Param("date") LocalDate date, @Param("time") java.time.LocalTime time);
}