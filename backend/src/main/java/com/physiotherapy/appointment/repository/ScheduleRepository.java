package com.physiotherapy.appointment.repository;

import com.physiotherapy.appointment.entity.Schedule;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface ScheduleRepository extends JpaRepository<Schedule, Long> {
    List<Schedule> findByPhysiotherapistId(Long physiotherapistId);
    Optional<Schedule> findByPhysiotherapistIdAndAvailableDate(Long physiotherapistId, LocalDate availableDate);
    List<Schedule> findByPhysiotherapistIdAndIsAvailable(Long physiotherapistId, Boolean isAvailable);
}