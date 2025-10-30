package com.physiotherapy.appointment.repository;

import com.physiotherapy.appointment.entity.PhysiotherapistSchedule;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface PhysiotherapistScheduleRepository extends JpaRepository<PhysiotherapistSchedule, Long> {
    
    List<PhysiotherapistSchedule> findByPhysiotherapistIdAndDate(Long physiotherapistId, LocalDate date);
    
    List<PhysiotherapistSchedule> findByPhysiotherapistIdAndDateBetween(Long physiotherapistId, LocalDate startDate, LocalDate endDate);
    
    @Query("SELECT ps FROM PhysiotherapistSchedule ps WHERE ps.physiotherapist.id = :physiotherapistId AND ps.date = :date AND ps.isAvailable = true")
    List<PhysiotherapistSchedule> findAvailableSchedulesByPhysiotherapistAndDate(@Param("physiotherapistId") Long physiotherapistId, @Param("date") LocalDate date);
    
    void deleteByPhysiotherapistIdAndDate(Long physiotherapistId, LocalDate date);
    
    boolean existsByPhysiotherapistIdAndDate(Long physiotherapistId, LocalDate date);
}