package com.dashboard.service;

import com.dashboard.model.Student;
import com.dashboard.repository.StudentRepository;
import com.dashboard.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class StudentService {

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private UserRepository userRepository;

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Student getStudentById(String id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Student not found"));
    }

    public Student updateStudent(String id, Student student) {
        Student existing = getStudentById(id);
        existing.setName(student.getName());
        existing.setEmail(student.getEmail());
        existing.setRollNo(student.getRollNo());
        existing.setDepartment(student.getDepartment());
        // Admin can update portfolio fields
        if (student.getMarks() != null) {
            existing.setMarks(student.getMarks());
        }
        if (student.getAttendance() != null) {
            existing.setAttendance(student.getAttendance());
        }
        if (student.getCourses() != null) {
            existing.setCourses(student.getCourses());
        }
        return studentRepository.save(existing);
    }

    public void deleteStudent(String id) {
        // Ensure student exists and capture email before deletion
        Student existing = studentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        // Remove student profile
        studentRepository.deleteById(id);

        // Also remove associated user to prevent login
        // Prefer deletion by id, but also guard via email in case ids are out of sync
        userRepository.deleteById(id);
        userRepository.findByEmail(existing.getEmail())
                .ifPresent(user -> userRepository.deleteById(user.getId()));
    }
}