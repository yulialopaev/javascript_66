import './App.css'
import {useState} from "react";
import StudentStatistics from "./components/StudentStatistics.jsx";
import Header from "./components/Header.jsx";
import StudentList from "./components/StudentList.jsx";
import {initialStudents} from "./data/students.js";
import Footer from "./components/Footer.jsx";

function App() {
    // const [students, setStudents] = useState([
    //     {id: 1, name: 'Anna', isActive: false},
    //     {id: 2, name: 'Bob', isActive: true}
    // ]);
    const [students, setStudents] = useState(initialStudents);

    function addStudent() {
        const newStudent = {
            id: crypto.randomUUID(),
            name: "New Student",
            age: 20,
            group: "React",
            isActive: true
        }

        setStudents([...students, newStudent])
    }

    function deleteStudent(id) {
        setStudents(students.filter(student => student.id !== id))
    }

    function toggleStudentStatus(id) {
        setStudents(students.map(student => {
            if (student.id === id) {
                return {...student, isActive: !student.isActive}
            }
            return student;
        }))
    }

    function clearStudents() {
        setStudents([]);
    }

    const studentsCount = students.length;
    const activeCount = students.filter(
        student => student.isActive
    ).length;

    return (
        <>
            <Header/>
            {/*<StudentInfo/>*/}
            {/*<StudentList1 students={students} setStudents={setStudents}/>*/}
            <button className="btn btn-add" onClick={addStudent}>Добавить студента</button>
            <button className="btn btn-clear" onClick={clearStudents}>Очистить список</button>
            <StudentList students={students} onDelete={deleteStudent} onToggle={toggleStudentStatus}/>
            <StudentStatistics totalCount={studentsCount} activeCount={activeCount}/>
            <Footer/>
        </>
    )
}

export default App
