package com.catrent.controller;

import com.catrent.constants.AppConstants;
import com.catrent.dto.CustomerDTO;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping(AppConstants.API_BASE_PATH + "/customers")
@Tag(name = "Customer API", description = "Customer Specific Operations")
public class CustomerController {

    @GetMapping("/profile")
    @Operation(summary = "Get Customer profile details")
    public ResponseEntity<CustomerDTO> getCustomerProfile() {
        return ResponseEntity.ok(new CustomerDTO());
    }
}
