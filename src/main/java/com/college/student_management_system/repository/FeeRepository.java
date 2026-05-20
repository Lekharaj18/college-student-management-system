package com.college.student_management_system.repository;

import com.college.student_management_system.entity.Fee;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FeeRepository
        extends JpaRepository<Fee, Long> {
}