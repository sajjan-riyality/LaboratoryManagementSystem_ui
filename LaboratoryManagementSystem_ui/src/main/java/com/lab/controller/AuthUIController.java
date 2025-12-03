package com.lab.controller;

import javax.servlet.http.HttpSession;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;

import com.lab.dto.LoginRequest;
import com.lab.dto.LoginResponseDTO;
import com.lab.dto.RegisterRequest;
import com.lab.service.AuthUIService;

import lombok.RequiredArgsConstructor;

@Controller
@RequiredArgsConstructor
public class AuthUIController {

    private final AuthUIService authUIService;

    @GetMapping("/login")
    public String loginPage() {
        return "LoginUser";
    }

    @PostMapping("/login")
    public String login(@ModelAttribute LoginRequest request, HttpSession session, Model model) {

        try {
            System.out.println("Login Controller Called");
            System.out.println("USER: " + request.getUsername() + " | PASS: " + request.getPassword());

            // 🔥 1. CALL BACKEND (Returns LoginResponseDTO)
            LoginResponseDTO response = authUIService.login(request);

            if (response == null || response.getToken() == null) {
                model.addAttribute("error", "Invalid Username or Password");
                return "redirect:/login";
            }

            // 🔥 2. EXTRACT VALUES
            String token = response.getToken();
            String username = response.getUsername();
            String role = response.getRoles();  // ROLE_ADMIN or ROLE_USER

            System.out.println("TOKEN: " + token);
            System.out.println("USERNAME: " + username);
            System.out.println("ROLE: " + role);

            // 🔥 3. SAVE IN SESSION
            session.setAttribute("token", token);
            session.setAttribute("user", username);
            session.setAttribute("role", role);


            if ("ROLE_ADMIN".equalsIgnoreCase(role)) {
                return "redirect:/adminDashboard";
            } else {
                return "redirect:/user/dashboard";
            }

        } catch (Exception e) {
            e.printStackTrace();
            model.addAttribute("error", "Something went wrong!");
            return "redirect:/login";
        }
    }

    
    @GetMapping("/adminDashboard")
    public String adminDashboard(HttpSession session, Model model) {
        String user = (String) session.getAttribute("user");
        String role = (String) session.getAttribute("role");

        System.out.println("Accessing Admin Dashboard");
        System.out.println("USER: " + user + " | ROLE: " + role);

        // 🔒 Only allow admin
        if (user == null || role == null || !"ROLE_ADMIN".equalsIgnoreCase(role)) {
            return "redirect:/login";
        }

        model.addAttribute("userName", user);
        return "index";
    }



    @GetMapping("/register")
    public String registerPage() {
        return "register";
    }

    @PostMapping("/register")
    public String register(RegisterRequest request, Model model) {

        boolean res = authUIService.register(request);

        if (!res) {
            model.addAttribute("error", "Email already exists!");
            return "register";
        }

        return "redirect:/login";
    }
    
   


    @GetMapping("/user/dashboard")
    public String userDashboard(HttpSession session, Model model) {
        String user = (String) session.getAttribute("user");
        String role = (String) session.getAttribute("role");

        if (user == null || !role.equals("ROLE_USER")) {
            return "redirect:/login";
        }

        model.addAttribute("userName", user);
        return "index";  
    }


    @RequestMapping("/dashboard")
    public String dashboard(HttpSession session, Model model) {
      

        System.out.println("Username in session: " + session.getAttribute("user"));
        System.out.println("Token in session: " + session.getAttribute("token"));

        
        return "index";
    }


    @GetMapping("/logout")
    public String logout(HttpSession session) {
        session.invalidate();
        return "redirect:/ui/auth/login";
    }
}
