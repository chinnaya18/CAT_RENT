package com.catrent.service.impl;

import com.catrent.dto.AuthRequest;
import com.catrent.dto.AuthResponse;
import com.catrent.dto.RegisterRequest;
import com.catrent.service.AuthService;
import org.springframework.stereotype.Service;

@Service
public class AuthServiceImpl implements AuthService {

    @Override
    public AuthResponse login(AuthRequest request) {
        // Boilerplate placeholder: Implement JWT authentication logic
        return AuthResponse.builder()
                .accessToken("sample_jwt_token_placeholder")
                .username(request.getUsernameOrEmail())
                .build();
    }

    @Override
    public AuthResponse register(RegisterRequest request) {
        // Boilerplate placeholder: Implement User, Role, and Profile creation logic
        return AuthResponse.builder()
                .accessToken("sample_jwt_token_placeholder")
                .username(request.getUsername())
                .email(request.getEmail())
                .build();
    }
}
