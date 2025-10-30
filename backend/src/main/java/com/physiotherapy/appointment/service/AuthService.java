package com.physiotherapy.appointment.service;

import com.physiotherapy.appointment.entity.User;
import com.physiotherapy.appointment.entity.Physiotherapist;
import com.physiotherapy.appointment.repository.UserRepository;
import com.physiotherapy.appointment.repository.PhysiotherapistRepository;
import com.physiotherapy.appointment.dto.SignupRequest;
import com.physiotherapy.appointment.dto.LoginRequestDTO;
import com.physiotherapy.appointment.dto.LoginResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private PhysiotherapistRepository physiotherapistRepository;
    
    public String signup(SignupRequest request) {
        try {
            if (request.getRole() == User.Role.USER) {
                // Check if email already exists
                if (userRepository.existsByEmail(request.getEmail())) {
                    return "Email already exists";
                }
                
                // Create new user
                User user = new User();
                user.setName(request.getName());
                user.setEmail(request.getEmail());
                user.setPassword(request.getPassword()); // In production, hash this
                user.setAge(request.getAge());
                user.setGender(request.getGender());
                user.setContactNumber(request.getContactNumber());
                user.setRole(User.Role.USER);
                user.setEmailVerified(true); // Mock verification for demo
                
                userRepository.save(user);
                mockEmailVerification(request.getEmail());
                return "User registered successfully. Please verify your email.";
                
            } else if (request.getRole() == User.Role.PHYSIOTHERAPIST) {
                // Check if email already exists
                if (physiotherapistRepository.existsByEmail(request.getEmail())) {
                    return "Email already exists";
                }
                
                // Create new physiotherapist
                Physiotherapist physio = new Physiotherapist();
                physio.setName(request.getName());
                physio.setEmail(request.getEmail());
                physio.setPassword(request.getPassword()); // In production, hash this
                physio.setQualification(request.getQualification());
                physio.setSpecialization(request.getSpecialization());
                physio.setClinicAddress(request.getClinicAddress());
                physio.setFeesPerAppointment(request.getFeesPerAppointment());
                physio.setContactNumber(request.getContactNumber());
                physio.setEmailVerified(true); // Mock verification for demo
                
                physiotherapistRepository.save(physio);
                mockEmailVerification(request.getEmail());
                return "Physiotherapist registered successfully. Please verify your email.";
            }
            
            return "Invalid role specified";
        } catch (Exception e) {
            return "Registration failed: " + e.getMessage();
        }
    }
    
    public LoginResponse login(LoginRequestDTO request) {
        try {
            // Try to find user first
            var userOpt = userRepository.findByEmail(request.getEmail());
            if (userOpt.isPresent()) {
                User user = userOpt.get();
                if (user.getPassword().equals(request.getPassword()) && user.getEmailVerified()) {
                    return new LoginResponse("Login successful", "USER", user.getId(), user.getName(), true);
                }
            }
            
            // Try to find physiotherapist
            var physioOpt = physiotherapistRepository.findByEmail(request.getEmail());
            if (physioOpt.isPresent()) {
                Physiotherapist physio = physioOpt.get();
                if (physio.getPassword().equals(request.getPassword()) && physio.getEmailVerified()) {
                    return new LoginResponse("Login successful", "PHYSIOTHERAPIST", physio.getId(), physio.getName(), true);
                }
            }
            
            return new LoginResponse("Invalid credentials or email not verified", null, null, null, false);
        } catch (Exception e) {
            return new LoginResponse("Login failed: " + e.getMessage(), null, null, null, false);
        }
    }
    
    private void mockEmailVerification(String email) {
        System.out.println("Mock: Verification email sent to " + email);
        // In a real application, you would integrate with an email service
    }
}