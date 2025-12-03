package com.lab.serviceImpl;

import java.util.Arrays;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import com.lab.dto.PatientDTO;
import com.lab.service.PatientUIService;

@Service
public class PatientUIServiceImpl implements PatientUIService {

    @Autowired
    private RestTemplate restTemplate;

    private final String BASE_URL = "http://localhost:8080/api/patients";

    @Override
    public List<PatientDTO> getAllPatients() {
        PatientDTO[] response = restTemplate.getForObject(BASE_URL, PatientDTO[].class);
        return Arrays.asList(response);
    }

    @Override
    public PatientDTO getPatientById(Long id) {
        return restTemplate.getForObject(BASE_URL + "/" + id, PatientDTO.class);
    }

    @Override
    public PatientDTO addPatient(PatientDTO dto) {
        return restTemplate.postForObject(BASE_URL, dto, PatientDTO.class);
    }

    @Override
    public void deletePatient(Long id) {
        restTemplate.delete(BASE_URL + "/" + id);
    }
}
