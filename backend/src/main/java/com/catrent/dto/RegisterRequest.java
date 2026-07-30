package com.catrent.dto;

import com.catrent.enums.RoleName;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class RegisterRequest {

    @NotBlank(message = "Username is required")
    @Size(min = 3, max = 50)
    private String username;

    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email address format")
    private String email;

    @NotBlank(message = "Password is required")
    @Size(min = 6, max = 100)
    private String password;

    private String firstName;
    private String lastName;
    private String phone;

    private RoleName role = RoleName.ROLE_CUSTOMER;

    // Optional fields based on role
    private String companyName;
    private String taxId;
    private String dealershipName;
    private String dealerCode;
}
