import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #4CAF50, #2E8B57)", // green gradient
        color: "white",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          fontSize: "3rem",
          marginBottom: "60px",
          textShadow: "2px 2px 6px rgba(0,0,0,0.3)",
        }}
      >
        Course Registration System
      </h1>

      <div
        style={{
          display: "flex",
          flexDirection: "row",
          gap: "60px",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Link to="/courses">
          <button
            style={{
              padding: "20px 40px",
              borderRadius: "12px",
              fontSize: "1.5rem",
              cursor: "pointer",
              border: "none",
              backgroundColor: "white",
              color: "#2E8B57",
              fontWeight: "bold",
              boxShadow: "0 6px 12px rgba(0,0,0,0.2)",
              transition: "all 0.3s ease",
            }}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = "#f0f0f0";
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = "white";
            }}
          >
            Courses
          </button>
        </Link>

        <Link to="/register">
          <button
            style={{
              padding: "20px 40px",
              borderRadius: "12px",
              fontSize: "1.5rem",
              cursor: "pointer",
              border: "none",
              backgroundColor: "white",
              color: "#2E8B57",
              fontWeight: "bold",
              boxShadow: "0 6px 12px rgba(0,0,0,0.2)",
              transition: "all 0.3s ease",
            }}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = "#f0f0f0";
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = "white";
            }}
          >
            Register
          </button>
        </Link>

        <Link to="/registeredstudent">
          <button
            style={{
              padding: "20px 40px",
              borderRadius: "12px",
              fontSize: "1.5rem",
              cursor: "pointer",
              border: "none",
              backgroundColor: "white",
              color: "#2E8B57",
              fontWeight: "bold",
              boxShadow: "0 6px 12px rgba(0,0,0,0.2)",
              transition: "all 0.3s ease",
            }}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = "#f0f0f0";
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = "white";
            }}
          >
            Registered Students
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Home;
