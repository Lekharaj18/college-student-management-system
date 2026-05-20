package com.college.student_management_system.controller;

import com.college.student_management_system.entity.Student;
import com.college.student_management_system.repository.StudentRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/teacher/students")
@RequiredArgsConstructor

public class StudentController {

    private final StudentRepository studentRepository;

    @GetMapping
    public List<Student> getAllStudents() {

        return studentRepository.findAll();
    }

    @PostMapping
    public Student addStudent(
            @RequestBody Student student
    ) {

        return studentRepository.save(student);
    }

    @PutMapping("/{id}")
    public Student updateStudent(
            @PathVariable Long id,
            @RequestBody Student student
    ) {

        Student oldStudent =
                studentRepository.findById(id).orElseThrow();

        oldStudent.setName(student.getName());
        oldStudent.setDepartment(student.getDepartment());
        oldStudent.setEmail(student.getEmail());
        oldStudent.setPhone(student.getPhone());
        oldStudent.setAddress(student.getAddress());

        return studentRepository.save(oldStudent);
    }

    @DeleteMapping("/{id}")

    public String deleteStudent(
            @PathVariable Long id
    ) {

        studentRepository.deleteById(id);

        return "Student Deleted";
    }
}