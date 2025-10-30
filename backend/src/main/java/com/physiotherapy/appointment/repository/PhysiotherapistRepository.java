package com.physiotherapy.appointment.repository;

import com.physiotherapy.appointment.entity.Physiotherapist;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface PhysiotherapistRepository extends JpaRepository<Physiotherapist, Long> {
    Optional<Physiotherapist> findByEmail(String email);
    boolean existsByEmail(String email);
    List<Physiotherapist> findBySpecialization(String specialization);
    List<Physiotherapist> findByEmailVerified(Boolean emailVerified);
}