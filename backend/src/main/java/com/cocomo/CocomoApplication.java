package com.cocomo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class CocomoApplication {
    public static void main(String[] args) {
        SpringApplication.run(CocomoApplication.class, args);
        System.out.println("\n==========================================");
        System.out.println("  COCOMO Estimator Backend is RUNNING");
        System.out.println("  API: http://localhost:8082/api");
        System.out.println("==========================================\n");
    }
}
