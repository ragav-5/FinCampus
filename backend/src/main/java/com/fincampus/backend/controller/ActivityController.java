package com.fincampus.backend.controller;

import com.fincampus.backend.dto.ActivityResponse;
import com.fincampus.backend.service.ActivityService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/activity")
@CrossOrigin(origins = "http://localhost:5173")
public class ActivityController {
    private final ActivityService activityService;
    public ActivityController(ActivityService activityService) { this.activityService = activityService; }

    @GetMapping("/{studentId}")
    public ActivityResponse getActivity(@PathVariable Long studentId) {
        return activityService.getActivity(studentId);
    }

    @PostMapping("/{studentId}/check-in")
    public ActivityResponse checkIn(@PathVariable Long studentId) {
        return activityService.checkIn(studentId);
    }
}
