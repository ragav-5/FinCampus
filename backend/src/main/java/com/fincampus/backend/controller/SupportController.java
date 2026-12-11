package com.fincampus.backend.controller;

import com.fincampus.backend.dto.SupportRequest;
import com.fincampus.backend.entity.SupportTicket;
import com.fincampus.backend.service.SupportService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/support")
@CrossOrigin(origins = "http://localhost:5173")
public class SupportController {
    private final SupportService supportService;
    public SupportController(SupportService supportService) { this.supportService = supportService; }

    @PostMapping
    public SupportTicket create(@Valid @RequestBody SupportRequest request) {
        return supportService.create(request);
    }

    @GetMapping("/{studentId}")
    public List<SupportTicket> history(@PathVariable Long studentId) {
        return supportService.history(studentId);
    }
}
