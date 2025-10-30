package com.physiotherapy.appointment.repository;

import com.physiotherapy.appointment.entity.Rating;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface RatingRepository extends JpaRepository<Rating, Long> {
    List<Rating> findByPhysiotherapistId(Long physiotherapistId);
    
    Page<Rating> findByPhysiotherapistIdOrderByCreatedAtDesc(Long physiotherapistId, Pageable pageable);
    
    Optional<Rating> findByUserIdAndAppointmentId(Long userId, Long appointmentId);
    
    @Query("SELECT AVG(r.rating) FROM Rating r WHERE r.physiotherapist.id = :physiotherapistId")
    Double getAverageRatingByPhysiotherapistId(@Param("physiotherapistId") Long physiotherapistId);
    
    @Query("SELECT COUNT(r) FROM Rating r WHERE r.physiotherapist.id = :physiotherapistId")
    Long getTotalRatingsByPhysiotherapistId(@Param("physiotherapistId") Long physiotherapistId);
}