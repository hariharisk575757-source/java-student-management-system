package com.studentmanagement;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initDatabase() {
        return args -> {
            System.out.println("Student Management System initialized successfully!");
            System.out.println("Application running on: http://localhost:8080");
            System.out.println("Login credentials:");
            System.out.println("  Admin: admin / admin123");
            System.out.println("  User: user / user123");
        };
    }
}
