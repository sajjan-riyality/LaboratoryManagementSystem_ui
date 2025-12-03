package com.lab.dto;

import lombok.Data;

@Data
public class PatientDTO {
    private Long id;
    private String name;
    private String gender;
    private int age;
    private String mobile;
    private String address;
}
