package com.lab.service;

import java.util.List;

import com.lab.dto.TestDTO;

public interface TestUIService {
    List<TestDTO> getAllTests();
    TestDTO addTest(TestDTO dto);
}
