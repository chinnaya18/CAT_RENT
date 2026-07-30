package com.catrent.service;

import com.catrent.dto.AuthRequest;
import com.catrent.dto.AuthResponse;
import com.catrent.dto.RegisterRequest;

public interface AuthService {
    AuthResponse login(AuthRequest request);
    AuthResponse register(RegisterRequest request);
}
