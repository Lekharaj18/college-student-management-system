package com.college.student_management_system.dto;

import com.college.student_management_system.entity.Role;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter

public class RegisterRequest {

    private String fullName;
    private String email;
    private String password;
    private Role role;
}