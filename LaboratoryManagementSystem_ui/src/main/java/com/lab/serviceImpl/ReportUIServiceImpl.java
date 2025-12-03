package com.lab.serviceImpl;

import java.util.Arrays;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import com.lab.dto.ReportDTO;
import com.lab.service.ReportUIService;

@Service
public class ReportUIServiceImpl implements ReportUIService {

    @Autowired
    private RestTemplate restTemplate;

    private final String BASE_URL = "http://localhost:8080/api/reports";

    @Override
    public List<ReportDTO> getReportsByPatient(Long patientId) {
        ReportDTO[] response =
                restTemplate.getForObject(BASE_URL + "/patient/" + patientId, ReportDTO[].class);
        return Arrays.asList(response);
    }

    @Override
    public ReportDTO generateReport(ReportDTO dto) {
        return restTemplate.postForObject(BASE_URL, dto, ReportDTO.class);
    }
}
