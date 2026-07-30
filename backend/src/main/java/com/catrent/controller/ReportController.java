package com.catrent.controller;

import com.catrent.constants.AppConstants;
import com.catrent.dto.RentalSummaryDTO;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping(AppConstants.API_BASE_PATH + "/reports")
@Tag(name = "Report API", description = "Rental Fleet Analytics & Summary Reports")
public class ReportController {

    @GetMapping("/rental/{rentalId}/summary")
    @Operation(summary = "Get rental billing and efficiency summary")
    public ResponseEntity<RentalSummaryDTO> getRentalSummary(@PathVariable Long rentalId) {
        return ResponseEntity.ok(new RentalSummaryDTO());
    }
}
