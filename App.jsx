import { useState } from "react";

const App = () => {

  // Object
  const [student, setStudent] = useState({
    name: "Pranesh",
    age: 21,
    city: "Chennai"
  });

  // Array
  const [fruits, setFruits] = useState([
    "Apple",
    "Mango",
    "Orange"
  ]);

  // Array of Objects
  const [employees, setEmployees] = useState([
    {
      id: 1,
      name: "Rahul",
      salary: 25000
    },
    {
      id: 2,
      name: "Karthik",
      salary: 30000
    },
    {
      id: 3,
      name: "Vijay",
      salary: 35000
    }
  ]);

  // Update Object
  const updateStudent = () => {
    setStudent({
      ...student,
      name: "Surya",
      city: "Coimbatore"
    });
  };

  // Update Array
  const addFruit = () => {
    setFruits([...fruits, "Banana"]);
  };

  // Update Array of Objects
  const updateSalary = () => {
    const updatedEmployees = employees.map((emp) =>
      emp.id === 1
        ? { ...emp, salary: 50000 }
        : emp
    );

    setEmployees(updatedEmployees);
  };

  return (
    <div style={{ padding: "20px" }}>

      <h1>useState Examples</h1>

      {/* Object */}
      <h2>Object Example</h2>

      <p>Name : {student.name}</p>
      <p>Age : {student.age}</p>
      <p>City : {student.city}</p>

      <button onClick={updateStudent}>
        Update Student
      </button>

      <hr />

      {/* Array */}
      <h2>Array Example</h2>

      {
        fruits.map((fruit, index) => (
          <p key={index}>{fruit}</p>
        ))
      }

      <button onClick={addFruit}>
        Add Fruit
      </button>

      <hr />

      {/* Array of Objects */}
      <h2>Array of Objects Example</h2>

      {
        employees.map((emp) => (
          <div key={emp.id}>
            <p>ID : {emp.id}</p>
            <p>Name : {emp.name}</p>
            <p>Salary : {emp.salary}</p>
            <hr />
          </div>
        ))
      }

      <button onClick={updateSalary}>
        Update Salary
      </button>

    </div>
  );
};

export default App;