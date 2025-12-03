package com.lab.dto;

import lombok.Data;

@Data
public class ReportDTO {
    private Long id;
    private Long patientId;
    private Long testId;
    private String result;
    private String remarks;
    private String date;  // ISO format date: “2025-12-01”
}
