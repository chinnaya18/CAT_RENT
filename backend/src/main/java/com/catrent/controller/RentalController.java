package com.catrent.controller;

import com.catrent.constants.AppConstants;
import com.catrent.dto.RentalDTO;
import com.catrent.service.RentalService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping(AppConstants.API_BASE_PATH + "/rentals")
@RequiredArgsConstructor
@Tag(name = "Rental API", description = "Equipment Booking & Rental Management Operations")
public class RentalController {

    private final RentalService rentalService;

    @GetMapping
    @Operation(summary = "Get all rentals")
    public ResponseEntity<List<RentalDTO>> getAllRentals() {
        return ResponseEntity.ok(rentalService.getAllRentals());
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get rental details by ID")
    public ResponseEntity<RentalDTO> getRentalById(@PathVariable Long id) {
        return ResponseEntity.ok(rentalService.getRentalById(id));
    }

    @PostMapping
    @Operation(summary = "Create new rental booking")
    public ResponseEntity<RentalDTO> createRental(@RequestBody RentalDTO rentalDTO) {
        return ResponseEntity.ok(rentalService.createRental(rentalDTO));
    }

    @PatchMapping("/{id}/status")
    @Operation(summary = "Update rental status")
    public ResponseEntity<RentalDTO> updateRentalStatus(@PathVariable Long id, @RequestParam String status) {
        return ResponseEntity.ok(rentalService.updateRentalStatus(id, status));
    }
}
