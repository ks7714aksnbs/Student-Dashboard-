package com.dashboard.service;

import com.dashboard.dto.LoginRequest;
import com.dashboard.dto.LoginResponse;
import com.dashboard.dto.RegisterRequest;
import com.dashboard.model.Student;
import com.dashboard.model.User;
import com.dashboard.repository.StudentRepository;
import com.dashboard.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private StudentRepository studentRepository;

    public LoginResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Simple password check (in production, use BCrypt)
        if (!user.getPassword().equals(request.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }

        // Ensure student profile still exists if role is STUDENT.
        // This prevents login if the student record has been deleted by admin.
        if ("STUDENT".equalsIgnoreCase(user.getRole())
                && studentRepository.findById(user.getId()).isEmpty()) {
            throw new RuntimeException("User not found");
        }

        return new LoginResponse(user.getId(), user.getName(),
                user.getEmail(), user.getRole());
    }

    public LoginResponse register(RegisterRequest request) {
        // Check if user already exists
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new RuntimeException("User with this email already exists");
        }

        // Create new User
        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(request.getPassword());
        user.setRole("STUDENT");
        user = userRepository.save(user);

        // Create blank Student record with empty portfolio
        Student student = new Student();
        student.setId(user.getId());
        student.setName(request.getName());
        student.setEmail(request.getEmail());
        student.setRollNo(request.getRollNo());
        student.setDepartment(request.getDepartment());
        // Portfolio fields (marks, attendance, courses) remain null/empty
        student.setMarks(null);
        student.setAttendance(null);
        student.setCourses(null);
        studentRepository.save(student);

        return new LoginResponse(user.getId(), user.getName(),
                user.getEmail(), user.getRole());
    }
}