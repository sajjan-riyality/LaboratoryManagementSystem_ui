package com.lab.service;

import java.util.List;

import com.lab.dto.PatientDTO;

public interface PatientUIService {
    List<PatientDTO> getAllPatients();
    PatientDTO getPatientById(Long id);
    PatientDTO addPatient(PatientDTO dto);
    void deletePatient(Long id);
}
