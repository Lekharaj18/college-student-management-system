package com.college.student_management_system.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor

public class Fee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Double totalAmount;

    private Double paidAmount;

    private Double dueAmount;

    private String paymentStatus;

    @ManyToOne
    @JoinColumn(name = "student_id")
    private Student student;
}