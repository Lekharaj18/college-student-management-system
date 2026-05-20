package com.college.student_management_system.controller;

import com.college.student_management_system.repository.*;

import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor

public class DashboardController {

    private final StudentRepository studentRepository;
    private final FeeRepository feeRepository;
    private final MarksRepository marksRepository;

    @GetMapping

    public Map<String, Object> getDashboard() {

        Map<String, Object> map = new HashMap<>();

        map.put(
                "totalStudents",
                studentRepository.count()
        );

        map.put(
                "totalFees",
                feeRepository.count()
        );

        map.put(
                "totalMarksEntries",
                marksRepository.count()
        );

        return map;
    }
}