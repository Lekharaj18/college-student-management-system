package com.college.student_management_system.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor

public class Marks {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String subject;

    private Integer marksObtained;

    private Integer maxMarks;

    private Integer semester;

    @ManyToOne
    @JoinColumn(name = "student_id")
    private Student student;
}