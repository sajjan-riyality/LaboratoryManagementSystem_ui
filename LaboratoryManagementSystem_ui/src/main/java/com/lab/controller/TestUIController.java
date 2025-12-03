package com.lab.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;

import com.lab.dto.TestDTO;
import com.lab.service.TestUIService;

@Controller
@RequestMapping("/ui/tests")
public class TestUIController {

    @Autowired
    private TestUIService service;

    @GetMapping("/list")
    public String list(Model model) {
        model.addAttribute("tests", service.getAllTests());
        return "test-list";
    }

    @GetMapping("/add")
    public String addForm(Model model) {
        model.addAttribute("test", new TestDTO());
        return "test-add";
    }

    @PostMapping("/save")
    public String save(@ModelAttribute TestDTO dto) {
        service.addTest(dto);
        return "redirect:/ui/tests/list";
    }
}
