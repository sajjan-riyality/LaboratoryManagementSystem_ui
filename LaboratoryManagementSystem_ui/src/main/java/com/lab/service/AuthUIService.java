package com.lab.service;

import com.lab.dto.AuthResponse;
import com.lab.dto.LoginRequest;
import com.lab.dto.LoginResponseDTO;
import com.lab.dto.RegisterRequest;

public interface AuthUIService {

    LoginResponseDTO login(LoginRequest loginRequest);

    boolean register(RegisterRequest registerRequest);

	String getRoleByUsername(String username);
}
