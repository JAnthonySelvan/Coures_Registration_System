package com.example.CourseRegistrationBackEnd.repository;

import com.example.CourseRegistrationBackEnd.model.Courses;
import jakarta.persistence.criteria.CriteriaBuilder;
import org.springframework.data.jpa.repository.JpaRepository;

public interface Courserepo extends JpaRepository<Courses, Integer> {
}
