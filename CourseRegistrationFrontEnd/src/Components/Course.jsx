import React, { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

function Course() {
  let [courses, setCourses] = useState([]);
  let [keys, setKeys] = useState([]);
  let navigate = useNavigate()

  useEffect(() => {
    let fetchCourse = async () => {
      try {
        let response = await fetch("http://localhost:8080/courses");
        if (response.ok) {
          console.log("response ok");
          let data = await response.json();
          setCourses(data);
        }
      } catch (err) {
        console.log("error");
      }
    };
    fetchCourse();
  }, []);

  useEffect(() => {
    if (courses.length > 0) {
      console.log(courses[0]);
      let keyss = Object.keys(courses[0]);
      setKeys(keyss);
    }
  }, [courses]);

  console.log(keys);
  console.log(courses);

  return (
    <>
      <header>
        <h1 style={{ textAlign: "center", marginBottom: "20px" }}>Courses</h1>
      </header>
      <div
        style={{
          display: "flex",
          flexDirection:"column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <table
          style={{
            width: "70vw",
            borderCollapse: "collapse",
            textAlign: "center",
            backgroundColor: "#f9f9f9",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            borderRadius: "10px",
            overflow: "hidden",
          }}
        >
          <thead style={{ backgroundColor: "#4CAF50", color: "white" }}>
            <tr>
              {keys.map((key, index) => {
                return (
                  <th
                    key={index}
                    style={{
                      padding: "12px",
                      border: "1px solid #ddd",
                      fontSize: "16px",
                    }}
                  >
                    {key}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {courses.map((course, index) => {
              return (
                <tr
                  key={index}
                  style={{
                    backgroundColor: index % 2 === 0 ? "#ffffff" : "#f2f2f2",
                    cursor: "pointer",
                  }}
                  onMouseOver={(e) =>
                    (e.currentTarget.style.backgroundColor = "#d1e7dd")
                  }
                  onMouseOut={(e) =>
                    (e.currentTarget.style.backgroundColor =
                      index % 2 === 0 ? "#ffffff" : "#f2f2f2")
                  }
                >
                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                    {course.courseId}
                  </td>
                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                    {course.courseName}
                  </td>
                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                    {course.mentor}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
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
    </>
  );
}

export default Course;
