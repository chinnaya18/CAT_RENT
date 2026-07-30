package com.catrent.controller;

import com.catrent.constants.AppConstants;
import com.catrent.dto.NotificationDTO;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Collections;
import java.util.List;

@RestController
@RequestMapping(AppConstants.API_BASE_PATH + "/notifications")
@Tag(name = "Notification API", description = "System Alerts & User Notifications")
public class NotificationController {

    @GetMapping
    @Operation(summary = "Get notifications for current user")
    public ResponseEntity<List<NotificationDTO>> getNotifications() {
        return ResponseEntity.ok(Collections.emptyList());
    }
}
