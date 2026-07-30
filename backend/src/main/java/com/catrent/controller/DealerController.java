package com.catrent.controller;

import com.catrent.constants.AppConstants;
import com.catrent.dto.DealerDTO;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping(AppConstants.API_BASE_PATH + "/dealers")
@Tag(name = "Dealer API", description = "Dealer Specific Operations")
public class DealerController {

    @GetMapping("/profile")
    @Operation(summary = "Get Dealer dealership profile details")
    public ResponseEntity<DealerDTO> getDealerProfile() {
        return ResponseEntity.ok(new DealerDTO());
    }
}
