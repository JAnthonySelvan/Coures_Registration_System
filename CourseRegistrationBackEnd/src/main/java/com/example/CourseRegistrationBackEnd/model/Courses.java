package com.example.CourseRegistrationBackEnd.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@Entity
@AllArgsConstructor
public class Courses {
    @Id
    private int courseId;
    private String courseName;
    private  String mentor;

    public Courses() {

    }
}
