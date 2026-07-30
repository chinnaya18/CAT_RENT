package com.catrent.controller;

import com.catrent.constants.AppConstants;
import com.catrent.dto.GeminiChatRequest;
import com.catrent.dto.GeminiChatResponse;
import com.catrent.service.GeminiService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping(AppConstants.API_BASE_PATH + "/ai")
@RequiredArgsConstructor
@Tag(name = "AI Insights API", description = "Google Gemini AI Integration for Predictive Maintenance & Insights")
public class AIController {

    private final GeminiService geminiService;

    @PostMapping("/insight")
    @Operation(summary = "Generate AI insight or chat query response")
    public ResponseEntity<GeminiChatResponse> getInsight(@RequestBody GeminiChatRequest request) {
        return ResponseEntity.ok(geminiService.generateRentalInsight(request));
    }

    @GetMapping("/predictive-maintenance/{equipmentId}")
    @Operation(summary = "Get AI predictive maintenance forecast for equipment asset")
    public ResponseEntity<GeminiChatResponse> getPredictiveMaintenance(@PathVariable Long equipmentId) {
        return ResponseEntity.ok(geminiService.predictEquipmentMaintenance(equipmentId));
    }
}
