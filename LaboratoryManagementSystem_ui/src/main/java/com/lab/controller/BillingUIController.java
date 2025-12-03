package com.lab.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;

import com.lab.dto.BillingDTO;
import com.lab.service.BillingUIService;

@Controller
@RequestMapping("/ui/billing")
public class BillingUIController {

    @Autowired
    private BillingUIService service;

    @GetMapping("/add")
    public String billingForm(org.springframework.ui.Model model) {
        model.addAttribute("bill", new BillingDTO());
        return "billing-add";
    }

    @PostMapping("/generate")
    public String generateBill(@ModelAttribute BillingDTO dto,
                               org.springframework.ui.Model model) {
        BillingDTO response = service.generateBill(dto);
        model.addAttribute("bill", response);
        return "billing-result";
    }
}
