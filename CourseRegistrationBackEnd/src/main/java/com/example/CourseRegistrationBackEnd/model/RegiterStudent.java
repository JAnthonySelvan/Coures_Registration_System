package com.example.CourseRegistrationBackEnd.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.Data;

@Entity
@Data
public class RegiterStudent {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    private String name;
    private String email;
    private String selected_course;
    public RegiterStudent(String name, String email, String selected_course) {
        this.name = name;
        this.email = email;
        this.selected_course = selected_course;
    }

    public RegiterStudent() {
    }
}
