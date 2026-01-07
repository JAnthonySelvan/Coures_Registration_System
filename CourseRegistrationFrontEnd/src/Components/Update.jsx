import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import axios from "axios";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";

function Update() {
  const [course, setCourse] = useState([]);
  const[student,setStudent] = useState({})
  let navigate = useNavigate();
  let location = useLocation();
  let {id} = location.state || {}
  console.log(id)

  useEffect(() => {
    const fetchCourse = async () => {
      const response = await axios.get("http://localhost:8080/courses");
      setCourse(response.data);
    };
    fetchCourse();
  }, []);
  useEffect(() => {
    const fetchStudent = async () => {
      const response = await axios.get(
        `http://localhost:8080/registeredstudents/${id}`
      );
      setStudent(response.data);
    };
    fetchStudent();
  }, []);
  console.log(student)

  // Yup schema
  const schema = yup.object().shape({
    name: yup
      .string()
      .required("Name is required")
      .min(3, "Minimum 3 chars")
      .max(50),
    email: yup.string().required("Email is required").email("Invalid email"),
    course: yup.string().required("Please select a course"),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({
    resolver: yupResolver(schema),
  });
  useEffect(()=>{
    reset({
      name: student.name,
      email: student.email,
      course: student.selected_course,
    });
  },[student])
  
  const onSubmit = (data) => {
    axios
      .put("http://localhost:8080/registeredstudents", {
        id: id,
        name: data.name,
        email: data.email,
        selected_course: data.course,
      })
      .then((res) => {
        Swal.fire({
          title: res.data,
          icon: "success",
          draggable: true,
        });
      })
      .then(() => {
        navigate("/");
      })
      .catch((err) => console.error(err.response?.data || err.message));
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        minHeight: "100vh",
        backgroundColor: "#f4f7f9",
      }}
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        style={{
          backgroundColor: "white",
          padding: "30px",
          borderRadius: "10px",
          width: "350px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        }}
      >
        <h2
          style={{ textAlign: "center", marginBottom: "20px", color: "#333" }}
        >
          Update
        </h2>

        {/* Name */}
        <div style={{ marginBottom: "15px" }}>
          <label
            style={{
              display: "block",
              marginBottom: "5px",
              fontWeight: "bold",
            }}
          >
            Name
          </label>
          <input
            {...register("name")}
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "5px",
              border: "1px solid #ccc",
              outline: "none",
            }}
          />
          <p style={{ color: "red", fontSize: "14px" }}>
            {errors.name?.message}
          </p>
        </div>

        {/* Email */}
        <div style={{ marginBottom: "15px" }}>
          <label
            style={{
              display: "block",
              marginBottom: "5px",
              fontWeight: "bold",
            }}
          >
            Email
          </label>
          <input
            {...register("email")}
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "5px",
              border: "1px solid #ccc",
              outline: "none",
            }}
          />
          <p style={{ color: "red", fontSize: "14px" }}>
            {errors.email?.message}
          </p>
        </div>

        {/* Course */}
        <div style={{ marginBottom: "20px" }}>
          <label
            style={{
              display: "block",
              marginBottom: "5px",
              fontWeight: "bold",
            }}
          >
            Course
          </label>
          <select
            {...register("course")}
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "5px",
              border: "1px solid #ccc",
              outline: "none",
              backgroundColor: "white",
            }}
          >
            <option value="">Select a course</option>
            {course.map((c) => (
              <option key={c.courseId} value={c.courseName}>
                {c.courseName}
              </option>
            ))}
          </select>
          <p style={{ color: "red", fontSize: "14px" }}>
            {errors.course?.message}
          </p>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "#4CAF50",
            color: "white",
            fontWeight: "bold",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
            transition: "background 0.3s",
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#45a049")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#4CAF50")}
        >
          Update
        </button>
      </form>
      <button
        onClick={() => {
          navigate("/");
        }}
        style={{
          backgroundColor: "#4CAF50",
          color: "white",
          padding: "10px 20px",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontSize: "16px",
          fontWeight: "bold",
          margin: "20px",
          boxShadow: "0 4px 6px rgba(0,0,0,0.2)",
          transition: "all 0.3s ease",
        }}
        onMouseOver={(e) => {
          e.target.style.backgroundColor = "#45a049";
        }}
        onMouseOut={(e) => {
          e.target.style.backgroundColor = "#4CAF50";
        }}
      >
        ⬅ Back
      </button>
    </div>
  );
}

export default Update;
