package com.catrent.controller;

import com.catrent.constants.AppConstants;
import com.catrent.dto.EquipmentLogDTO;
import com.catrent.dto.FuelLogDTO;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Collections;
import java.util.List;

@RestController
@RequestMapping(AppConstants.API_BASE_PATH + "/telemetry")
@Tag(name = "Telemetry API", description = "IoT Telemetry & Fuel Logging Operations")
public class TelemetryController {

    @GetMapping("/equipment/{id}/logs")
    @Operation(summary = "Get telemetry logs for an equipment asset")
    public ResponseEntity<List<EquipmentLogDTO>> getEquipmentLogs(@PathVariable Long id) {
        return ResponseEntity.ok(Collections.emptyList());
    }

    @GetMapping("/equipment/{id}/fuel")
    @Operation(summary = "Get fuel logs for an equipment asset")
    public ResponseEntity<List<FuelLogDTO>> getFuelLogs(@PathVariable Long id) {
        return ResponseEntity.ok(Collections.emptyList());
    }
}
