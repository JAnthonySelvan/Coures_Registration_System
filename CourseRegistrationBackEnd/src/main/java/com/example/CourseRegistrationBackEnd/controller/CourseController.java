package com.example.CourseRegistrationBackEnd.controller;

import com.example.CourseRegistrationBackEnd.model.Courses;
import com.example.CourseRegistrationBackEnd.model.RegiterStudent;
import com.example.CourseRegistrationBackEnd.service.CourseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173/")
public class CourseController {
    @Autowired
    CourseService courseService;
    @GetMapping("courses")
    public List<Courses> availableCourses(){
       return courseService.availableCourses();
    }
    @GetMapping("registeredstudents")
    public  List<RegiterStudent> regiterStudents(){
        return courseService.regiterStudents();
    }
    @GetMapping("registeredstudents/{id}")
    public RegiterStudent regiterStudentId(@PathVariable int id){
        return courseService.regiterStudentsId(id);
    }
    @PostMapping("course/register")
    public String register(@RequestParam("name") String name,@RequestParam("email") String email,@RequestParam("selected_course") String selected_course){
        courseService.register(name,email,selected_course);
        return name+" your course "+selected_course+ " added successfully!";
    }
    @PutMapping("registeredstudents")
    public String updateStudent(@RequestBody RegiterStudent student){
        courseService.updateStudent(student);
        return "Updated Successfully!";
    }
    @DeleteMapping("registeredstudents/{id}")
    public String deleteStudent(@PathVariable int id){
        courseService.deleteStudent(id);
        return "Deleted Successfully!";
    }
}
