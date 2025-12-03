package com.lab.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;

import com.lab.dto.ReportDTO;
import com.lab.service.ReportUIService;

@Controller
@RequestMapping("/ui/report")
public class ReportUIController {

    @Autowired
    private ReportUIService service;

    @GetMapping("/patient/{id}")
    public String listReports(@PathVariable Long id, Model model) {
        model.addAttribute("reports", service.getReportsByPatient(id));
        return "report-list";
    }

    @GetMapping("/add")
    public String addForm(Model model) {
        model.addAttribute("report", new ReportDTO());
        return "report-add";
    }

    @PostMapping("/save")
    public String save(ReportDTO dto) {
        service.generateReport(dto);
        return "redirect:/ui/report/patient/" + dto.getPatientId();
    }
}
