package com.lab.serviceImpl;

import java.util.Arrays;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import com.lab.dto.TestDTO;
import com.lab.service.TestUIService;

@Service
public class TestUIServiceImpl implements TestUIService {

    @Autowired
    private RestTemplate restTemplate;

    private final String BASE_URL = "http://localhost:8080/api/tests";

    @Override
    public List<TestDTO> getAllTests() {
        TestDTO[] response = restTemplate.getForObject(BASE_URL, TestDTO[].class);
        return Arrays.asList(response);
    }

    @Override
    public TestDTO addTest(TestDTO dto) {
        return restTemplate.postForObject(BASE_URL, dto, TestDTO.class);
    }
}
