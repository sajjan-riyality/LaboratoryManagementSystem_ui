package com.lab.service;

import javax.servlet.http.HttpSession;

import org.springframework.http.ResponseEntity;

public interface ApiCallService {

    ResponseEntity<String> callApiWithAuth(String url, HttpSession session);
}
