package com.example.network2;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

@SpringBootApplication
public class Network2Application {

    public static void main(String[] args) {
        System.out.println("YOUR NEW HASH: " + new BCryptPasswordEncoder().encode("library123"));
        SpringApplication.run(Network2Application.class, args);
    }
}