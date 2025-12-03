package com.lab.serviceImpl;

import javax.servlet.http.HttpSession;

import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import com.lab.service.ApiCallService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ApiCallServiceImpl implements ApiCallService {

    private final RestTemplate restTemplate = new RestTemplate();

    @Override
    public ResponseEntity<String> callApiWithAuth(String url, HttpSession session) {

        String token = (String) session.getAttribute("token");

        HttpHeaders headers = new HttpHeaders();
        headers.set("Authorization", "Bearer " + token);

        HttpEntity<String> entity = new HttpEntity<>(headers);

        return restTemplate.exchange(
                url,
                HttpMethod.GET,
                entity,
                String.class
        );
    }
}
