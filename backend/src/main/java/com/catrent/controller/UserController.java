package com.catrent.controller;

import com.catrent.constants.AppConstants;
import com.catrent.dto.UserDTO;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping(AppConstants.API_BASE_PATH + "/users")
@Tag(name = "User API", description = "User Profile & Account Operations")
public class UserController {

    @GetMapping("/me")
    @Operation(summary = "Get currently logged in user profile")
    public ResponseEntity<UserDTO> getCurrentUser() {
        return ResponseEntity.ok(new UserDTO());
    }
}
