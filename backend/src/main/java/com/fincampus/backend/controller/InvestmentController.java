
package com.fincampus.backend.controller;

import com.fincampus.backend.dto.InvestmentRequest;
import com.fincampus.backend.entity.InvestmentTransaction;
import com.fincampus.backend.service.InvestmentService;

import jakarta.validation.Valid;

import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/investments")
@CrossOrigin(origins = "http://localhost:5173")
public class InvestmentController {

    private final InvestmentService investmentService;

    public InvestmentController(InvestmentService investmentService) {
        this.investmentService = investmentService;
    }

    @GetMapping("/{studentId}")
    public Map<String, Object> getPortfolio(
            @PathVariable Long studentId) {

        return investmentService.getPortfolio(studentId);
    }

    @PostMapping("/transaction")
    public InvestmentTransaction makeTransaction(
            @Valid @RequestBody InvestmentRequest request) {

        return investmentService.makeTransaction(request);
    }
}
