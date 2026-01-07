package com.example.CourseRegistrationBackEnd.repository;

import com.example.CourseRegistrationBackEnd.model.RegiterStudent;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface RegisterRepo extends JpaRepository<RegiterStudent,Integer> {
}
