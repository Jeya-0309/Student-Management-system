
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {

    const [students, setStudents] = useState([]);

    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [course, setCourse] = useState("MERN Stack");

    const [filterCourse, setFilterCourse] = useState("");

    const API = "https://student-management-system-h8ad.onrender.com/students";

    // Fetch all students
    function getStudents() {
        axios.get(API)
            .then((response) => {
                setStudents(response.data);
            })
            .catch((error) => {
                console.log(error);
            });
    }

    useEffect(() => {
        getStudents();
    }, []);

    // Add student
    function addStudent() {

        if (!name || !age || !course) {
            alert("Please fill all fields");
            return;
        }

        axios.post(API, {
            name: name,
            age: Number(age),
            course: course,
            status: "enrolled"
        })
        .then(() => {
            getStudents();

            setName("");
            setAge("");
            setCourse("MERN Stack");
        })
        .catch((error) => {
            console.log(error);
        });
    }

    // Filter students by course
    function searchStudents() {

        if (!filterCourse) {
            getStudents();
            return;
        }

        axios.get(`${API}/course/${encodeURIComponent(filterCourse)}`)
            .then((response) => {
                setStudents(response.data);
            })
            .catch((error) => {
                console.log(error);
            });
    }

    // Update student status
    function updateStudent(id) {

        axios.patch(`${API}/${id}`, {
            status: "completed"
        })
        .then(() => {
            getStudents();
        })
        .catch((error) => {
            console.log(error);
        });
    }

    // Delete student
    function deleteStudent(id) {

        axios.delete(`${API}/${id}`)
            .then(() => {
                getStudents();
            })
            .catch((error) => {
                console.log(error);
            });
    }

 
return (
    <div className="container">

        <h1>Student Management System</h1>

        {/* Add Student */}
        <div className="section">
            <h2>Add Student</h2>

            <div className="form-group">
                <input
                    type="text"
                    placeholder="Enter student name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Enter age"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                />

                <select
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                >
                    <option value="MERN Stack">MERN Stack</option>
                    <option value="Java">Java</option>
                    <option value="Python">Python</option>
                    <option value="React">React</option>
                </select>

                <button onClick={addStudent}>
                    + Add Student
                </button>
            </div>
        </div>

        {/* Search Students */}
        <div className="section">
            <h2>Search Students</h2>

            <div className="search-group">
                <select
                    value={filterCourse}
                    onChange={(e) => setFilterCourse(e.target.value)}
                >
                    <option value="">All Courses</option>
                    <option value="MERN Stack">MERN Stack</option>
                    <option value="Java">Java</option>
                    <option value="Python">Python</option>
                    <option value="React">React</option>
                </select>

                <button onClick={searchStudents}>
                    Search
                </button>

                <button className="secondary-btn" onClick={getStudents}>
                    Show All
                </button>
            </div>
        </div>

        {/* Student List */}
        <div className="section">
            <h2>Student List</h2>

            {students.length === 0 ? (
                <p className="empty-message">No students found.</p>
            ) : (
                <div className="student-grid">
                    {students.map((student) => (
                        <div className="student-card" key={student._id}>

                            <h3>{student.name}</h3>

                            <p>Age: {student.age}</p>

                            <p>Course: {student.course}</p>

                            <p>
                                Status: {' '}
                                <span className={`status ${student.status === 'completed' ? 'completed' : ''}`}>
                                    {student.status}
                                </span>
                            </p>

                            <div className="card-actions">
                                <button
                                    disabled={student.status === "completed"}
                                    onClick={() => updateStudent(student._id)}
                                >
                                    Complete
                                </button>

                                <button
                                    className="delete-btn"
                                    onClick={() => deleteStudent(student._id)}
                                >
                                    Delete
                                </button>
                            </div>

                        </div>
                    ))}
                </div>
            )}
        </div>

    </div>
);

}

export default App;
