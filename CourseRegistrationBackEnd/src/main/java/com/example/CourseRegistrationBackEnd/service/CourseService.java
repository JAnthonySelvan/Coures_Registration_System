package com.example.CourseRegistrationBackEnd.service;

import com.example.CourseRegistrationBackEnd.model.Courses;
import com.example.CourseRegistrationBackEnd.model.RegiterStudent;
import com.example.CourseRegistrationBackEnd.repository.Courserepo;
import com.example.CourseRegistrationBackEnd.repository.RegisterRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CourseService {
    @Autowired
    Courserepo courserepo;
    @Autowired
    RegisterRepo registerRepo;
    public List<Courses> availableCourses() {
        return courserepo.findAll();
    }

    public List<RegiterStudent> regiterStudents() {
        return registerRepo.findAll();
    }

    public void register(String name, String email, String selectedCourse) {
        RegiterStudent student = new RegiterStudent(name,email,selectedCourse);
        registerRepo.save(student);
    }

    public RegiterStudent regiterStudentsId(int id) {
        return registerRepo.findById(id).orElse(new RegiterStudent());
    }

    public void updateStudent(RegiterStudent student) {
        registerRepo.save(student);
    }

    public void deleteStudent(int id) {
        registerRepo.deleteById(id);
    }
}
