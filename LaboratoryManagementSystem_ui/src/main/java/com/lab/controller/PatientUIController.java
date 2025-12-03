package com.lab.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;

import com.lab.dto.PatientDTO;
import com.lab.service.PatientUIService;

@Controller
public class PatientUIController {

    @Autowired
    private PatientUIService service;
    
    @GetMapping("/patientForm")
    public String Pateint(Model model) {
       
        return "Patient/patient";
    }

    @GetMapping("/patientlist")
    public String list(Model model) {
        model.addAttribute("patients", service.getAllPatients());
        return "Patient/patientList";
    }

    @GetMapping("/add")
    public String addForm(Model model) {
        model.addAttribute("patient", new PatientDTO());
        return "patient-add";
    }

    @PostMapping("/savePatient")
    public String save(@ModelAttribute PatientDTO dto) {
        service.addPatient(dto);
        return "redirect:/list";
    }

    @GetMapping("/delete/{id}")
    public String delete(@PathVariable Long id) {
        service.deletePatient(id);
        return "redirect:/ui/patient/list";
    }
}
