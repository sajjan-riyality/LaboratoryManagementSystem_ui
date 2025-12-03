package com.lab.service;

import java.util.List;

import com.lab.dto.ReportDTO;

public interface ReportUIService {
    List<ReportDTO> getReportsByPatient(Long patientId);
    ReportDTO generateReport(ReportDTO dto);
}
