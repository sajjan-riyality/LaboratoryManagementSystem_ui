package com.lab.controller;

import javax.servlet.http.HttpSession;

import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

import com.lab.service.ApiCallService;
import lombok.RequiredArgsConstructor;

@Controller
@RequiredArgsConstructor
public class DashboardController {

    private final ApiCallService apiCallService;

    @GetMapping("/dashboard")
    public String dashboard(HttpSession session, Model model) {

        ResponseEntity<String> response =
                apiCallService.callApiWithAuth(
                        "http://localhost:8081/test", session
                );

        model.addAttribute("backendData", response.getBody());

        return "index";
    }
}
