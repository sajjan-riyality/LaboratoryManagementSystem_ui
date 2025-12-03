package com.lab.serviceImpl;

import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import com.lab.dto.LoginRequest;
import com.lab.dto.LoginResponseDTO;
import com.lab.dto.RegisterRequest;
import com.lab.service.AuthUIService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthUIServiceImpl implements AuthUIService {

    private final RestTemplate restTemplate = new RestTemplate();

    private final String BASE_URL = "http://localhost:8080/api/auth";

    @Override
    public LoginResponseDTO login(LoginRequest loginRequest) {
        try {
        	ResponseEntity<LoginResponseDTO> response =
                    restTemplate.postForEntity(
                            BASE_URL + "/login",
                            loginRequest,
                            LoginResponseDTO.class
                    );

            return response.getBody(); 
        } catch (Exception e) {
            System.out.println("LOGIN FAILED: " + e.getMessage());
            return null;
        }
    }

    @Override
    public boolean register(RegisterRequest registerRequest) {
        try {
            restTemplate.postForEntity(
                    BASE_URL + "/register",
                    registerRequest,
                    String.class
            );
            return true;
        } catch (Exception e) {
            System.out.println("REGISTER FAILED: " + e.getMessage());
            return false;
        }
    }

    public String getRoleByUsername(String username) {

        String url = BASE_URL + "/users/role/" + username;

        ResponseEntity<String> response = restTemplate.getForEntity(url, String.class);

        return response.getBody(); 
    }

    
    
    
}
