package com.college.student_management_system.controller;

import com.college.student_management_system.entity.*;
import com.college.student_management_system.repository.UserRepository;
import com.college.student_management_system.security.JwtService;

import lombok.RequiredArgsConstructor;

import org.springframework.security.crypto.password.
PasswordEncoder;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor

public class AuthController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    @PostMapping("/register")

    public String register(@RequestBody User user) {

        user.setPassword(
                passwordEncoder.encode(user.getPassword())
        );

        userRepository.save(user);

        return "User Registered";
    }

    @PostMapping("/login")

    public String login(@RequestBody User request) {

        User user = userRepository
                .findByEmail(request.getEmail())
                .orElseThrow();

        if(passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            return jwtService.generateToken(
                    user.getEmail(),
                    user.getFullName(),
                    user.getRole() != null ? user.getRole().name() : ""
            );
        }

        return "Invalid Credentials";
    }
}