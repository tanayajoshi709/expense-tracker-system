package com.expensetracker;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * ExpenseTracker System
 * ----------------------
 * Entry point for the Spring Boot application.
 *
 * Once running (default port 8080):
 *  - REST API base URL : http://localhost:8080/api
 *  - Swagger UI         : http://localhost:8080/swagger-ui.html
 *  - H2 console         : http://localhost:8080/h2-console
 */
@SpringBootApplication
public class ExpenseTrackerApplication {

    public static void main(String[] args) {
        SpringApplication.run(ExpenseTrackerApplication.class, args);
    }
}
