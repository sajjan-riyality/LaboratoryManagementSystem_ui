package com.lab.serviceImpl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import com.lab.dto.BillingDTO;
import com.lab.service.BillingUIService;

@Service
public class BillingUIServiceImpl implements BillingUIService {

    @Autowired
    private RestTemplate restTemplate;

    private final String BASE_URL = "http://localhost:8080/api/billing";

    @Override
    public BillingDTO generateBill(BillingDTO dto) {
        return restTemplate.postForObject(BASE_URL, dto, BillingDTO.class);
    }
}
