package com.college.student_management_system.controller;

import com.college.student_management_system.entity.Marks;
import com.college.student_management_system.repository.MarksRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/teacher/marks")
@RequiredArgsConstructor

public class MarksController {

    private final MarksRepository marksRepository;

    @GetMapping
    public List<Marks> getMarks() {

        return marksRepository.findAll();
    }

    @PostMapping
    public Marks addMarks(
            @RequestBody Marks marks
    ) {

        return marksRepository.save(marks);
    }

    @PutMapping("/{id}")
    public Marks updateMarks(
            @PathVariable Long id,
            @RequestBody Marks marks
    ) {
        Marks oldMarks = marksRepository.findById(id).orElseThrow();
        oldMarks.setSubject(marks.getSubject());
        oldMarks.setMarksObtained(marks.getMarksObtained());
        oldMarks.setMaxMarks(marks.getMaxMarks());
        oldMarks.setSemester(marks.getSemester());
        if (marks.getStudent() != null) {
            oldMarks.setStudent(marks.getStudent());
        }
        return marksRepository.save(oldMarks);
    }

    @DeleteMapping("/{id}")
    public String deleteMarks(
            @PathVariable Long id
    ) {
        marksRepository.deleteById(id);
        return "Marks Deleted";
    }
}