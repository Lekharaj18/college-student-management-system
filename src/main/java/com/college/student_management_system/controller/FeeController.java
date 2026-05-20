package com.college.student_management_system.controller;

import com.college.student_management_system.entity.Fee;
import com.college.student_management_system.repository.FeeRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/fees")
@RequiredArgsConstructor

public class FeeController {

    private final FeeRepository feeRepository;

    @GetMapping
    public List<Fee> getFees() {

        return feeRepository.findAll();
    }

    @PostMapping
    public Fee addFee(
            @RequestBody Fee fee
    ) {

        fee.setDueAmount(
                fee.getTotalAmount()
                        - fee.getPaidAmount()
        );

        return feeRepository.save(fee);
    }

    @PutMapping("/{id}")
    public Fee updateFee(
            @PathVariable Long id,
            @RequestBody Fee fee
    ) {
        Fee oldFee = feeRepository.findById(id).orElseThrow();
        oldFee.setTotalAmount(fee.getTotalAmount());
        oldFee.setPaidAmount(fee.getPaidAmount());
        if (fee.getTotalAmount() != null && fee.getPaidAmount() != null) {
            oldFee.setDueAmount(fee.getTotalAmount() - fee.getPaidAmount());
        }
        oldFee.setPaymentStatus(fee.getPaymentStatus());
        if (fee.getStudent() != null) {
            oldFee.setStudent(fee.getStudent());
        }
        return feeRepository.save(oldFee);
    }

    @DeleteMapping("/{id}")
    public String deleteFee(
            @PathVariable Long id
    ) {
        feeRepository.deleteById(id);
        return "Fee Deleted";
    }
}