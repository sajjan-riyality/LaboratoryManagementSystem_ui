package com.lab.dto;

import lombok.Data;

@Data
public class AuthResponse {
    private String token;
    private String username;
}
