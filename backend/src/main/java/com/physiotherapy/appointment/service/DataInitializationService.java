package com.physiotherapy.appointment.service;

import com.physiotherapy.appointment.entity.User;
import com.physiotherapy.appointment.entity.Physiotherapist;
import com.physiotherapy.appointment.entity.Appointment;
import com.physiotherapy.appointment.repository.UserRepository;
import com.physiotherapy.appointment.repository.PhysiotherapistRepository;
import com.physiotherapy.appointment.repository.AppointmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;

@Service
public class DataInitializationService implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private PhysiotherapistRepository physiotherapistRepository;
    
    @Autowired
    private AppointmentRepository appointmentRepository;

    @Override
    public void run(String... args) throws Exception {
        // Create sample users if they don't exist
        if (userRepository.count() == 0) {
            createSampleUsers();
        }
        
        if (physiotherapistRepository.count() == 0) {
            createSamplePhysiotherapists();
        }
    }
    
    private void createSampleUsers() {
        // Sample Patient 1
        User patient1 = new User();
        patient1.setName("John Doe");
        patient1.setEmail("john@email.com");
        patient1.setPassword("password123");
        patient1.setAge(30);
        patient1.setGender("Male");
        patient1.setContactNumber("+91-9876543210");
        patient1.setRole(User.Role.USER);
        patient1.setEmailVerified(true);
        userRepository.save(patient1);
        
        // Sample Patient 2
        User patient2 = new User();
        patient2.setName("Jane Smith");
        patient2.setEmail("jane@email.com");
        patient2.setPassword("password123");
        patient2.setAge(28);
        patient2.setGender("Female");
        patient2.setContactNumber("+91-9876543211");
        patient2.setRole(User.Role.USER);
        patient2.setEmailVerified(true);
        userRepository.save(patient2);
        
        System.out.println("Sample patients created successfully!");
    }
    
    private void createSamplePhysiotherapists() {
        // Sample Physiotherapist 1
        Physiotherapist physio1 = new Physiotherapist();
        physio1.setName("Dr. Sarah Johnson");
        physio1.setEmail("sarah@clinic.com");
        physio1.setPassword("password123");
        physio1.setQualification("MPT in Orthopedics");
        physio1.setSpecialization("Orthopedic");
        physio1.setClinicAddress("123 Health Street, Medical District, City");
        physio1.setFeesPerAppointment(new BigDecimal("800"));
        physio1.setContactNumber("+91-9876543220");
        physio1.setEmailVerified(true);
        physiotherapistRepository.save(physio1);
        
        // Sample Physiotherapist 2
        Physiotherapist physio2 = new Physiotherapist();
        physio2.setName("Dr. Michael Chen");
        physio2.setEmail("michael@clinic.com");
        physio2.setPassword("password123");
        physio2.setQualification("DPT in Neurology");
        physio2.setSpecialization("Neurological");
        physio2.setClinicAddress("456 Wellness Avenue, Health City");
        physio2.setFeesPerAppointment(new BigDecimal("950"));
        physio2.setContactNumber("+91-9876543221");
        physio2.setEmailVerified(true);
        physiotherapistRepository.save(physio2);
        
        // Sample Physiotherapist 3
        Physiotherapist physio3 = new Physiotherapist();
        physio3.setName("Dr. Emily Davis");
        physio3.setEmail("emily@clinic.com");
        physio3.setPassword("password123");
        physio3.setQualification("MPT in Sports Medicine");
        physio3.setSpecialization("Sports");
        physio3.setClinicAddress("789 Sports Complex, Athletic Zone");
        physio3.setFeesPerAppointment(new BigDecimal("1000"));
        physio3.setContactNumber("+91-9876543222");
        physio3.setEmailVerified(true);
        physiotherapistRepository.save(physio3);
        
        System.out.println("Sample physiotherapists created successfully!");
    }
}