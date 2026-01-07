import React from 'react'
import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import Home from './Home';
import { RiFileEditLine } from "react-icons/ri";
import { AiTwotoneDelete } from "react-icons/ai";
import axios from 'axios';
import Swal from "sweetalert2";
function RegisteredStudents() {
  let [students, setStudents] = useState([]);
    let [keys, setKeys] = useState([]);
    let navigate = useNavigate()
  
    useEffect(() => {
      let fetchCourse = async () => {
        try {
          let response = await fetch(
            "http://localhost:8080/registeredstudents"
          );
          if (response.ok) {
            console.log("response ok");
            let data = await response.json();
            setStudents(data);
          }
        } catch (err) {
          console.log("error");
        }
      };
      fetchCourse();
    }, []);
    useEffect(() => {
      if (students.length > 0) {
        console.log(students[0]);
        let keyss = Object.keys(students[0]);
        setKeys(keyss);
      }
    }, [students]);
  
    console.log(keys);
    console.log(students);
    const handleDelete = (id) => {
      Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!",
      }).then((result) => {
        if (result.isConfirmed) {
          axios
            .delete(`http://localhost:8080/registeredstudents/${id}`)
            .then((res) => {
              Swal.fire({
                title: "Deleted!",
                text: res.data,
                icon: "success",
              });

              // ✅ Update local state to trigger re-render
              setStudents((prevStudents) =>
                prevStudents.filter((student) => student.id !== id)
              );
            })
            .catch((err) => {
              Swal.fire("Error!", "Could not delete student", "error");
            });
        }
      });
    };

  
    return (
      <>
        <header>
          <h1 style={{ textAlign: "center", marginBottom: "20px" }}>Registered Students</h1>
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
              {students.map((student, index) => {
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
                      {student.id}
                    </td>
                    <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                      {student.name}
                    </td>
                    <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                      {student.email}
                    </td>
                    <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                      {student.selected_course}
                    </td>
                    <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                      <button
                        onClick={() => {
                          navigate("/update", {
                            state: {
                              id: student.id,
                            },
                          });
                        }}
                      >
                        <RiFileEditLine />
                      </button>
                    </td>
                    <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                      <button
                        onClick={() => {
                          handleDelete(student.id)
                        }}
                      >
                        <AiTwotoneDelete />
                      </button>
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

export default RegisteredStudents