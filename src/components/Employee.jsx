
import React, { useEffect, useState } from 'react'


const Employee = () => {


    const SERVER_URL = "http://localhost/5173"


    const [employees, setEmployees] = useState([])

    const [employeeId, setEmployeeId] = useState("")

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        department: "",
        salary: "",
    })

    // FETCH EMPLOYEES
    const fetchEmployees = async () => {

        try {

            const response = await axios.get(API_URL)

            setEmployees(response.data.employees)

        }

        catch (error) {

            console.log(error)

        }

    }



    useEffect(() => {

        fetchEmployees()

    }, [])




    // HANDLE INPUT
    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })

    }




    // ADD OR UPDATE EMPLOYEE
    const handleSubmit = async (e) => {

        e.preventDefault()

        try {

            // UPDATE EMPLOYEE
            if (employeeId !== "") {

                await axios.put(
                    `${API_URL}/update/${employeeId}`,
                    formData
                )

                setEmployeeId("")

            }

            // ADD EMPLOYEE
            else {

                await axios.post(
                    `${API_URL}/add`,
                    formData
                )

            }



            setFormData({
                name: "",
                email: "",
                department: "",
                salary: "",
            })



            fetchEmployees()

        }

        catch (error) {

            alert(error.response.data.message)

        }

    }




    // EDIT EMPLOYEE
    const editEmployee = (employee) => {

        setEmployeeId(employee._id)

        setFormData({
            name: employee.name,
            email: employee.email,
            department: employee.department,
            salary: employee.salary,
        })

    }




    // DELETE EMPLOYEE
    const deleteEmployee = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete?"
        )

        if (!confirmDelete) {

            return

        }



        await axios.delete(
            `${API_URL}/delete/${id}`
        )



        fetchEmployees()

    }

    return (
        <div className="container py-5">

            <div className="card shadow-lg border-0">

                {/* HEADER */}
                <div className="card-header bg-dark text-white text-center py-4">

                    <h2>

                        <i className="fa-solid fa-users me-2"></i>

                        Employee Management System

                    </h2>

                </div>




                <div className="card-body">

                    {/* FORM */}
                    <form onSubmit={handleSubmit}>

                        <div className="row">

                            {/* NAME */}
                            <div className="col-md-6 mb-3">

                                <label className="form-label">
                                    Employee Name
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />

                            </div>




                            {/* EMAIL */}
                            <div className="col-md-6 mb-3">

                                <label className="form-label">
                                    Email
                                </label>

                                <input
                                    type="email"
                                    className="form-control"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />

                            </div>




                            {/* DEPARTMENT */}
                            <div className="col-md-6 mb-3">

                                <label className="form-label">
                                    Department
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="department"
                                    value={formData.department}
                                    onChange={handleChange}
                                    required
                                />

                            </div>




                            {/* SALARY */}
                            <div className="col-md-6 mb-3">

                                <label className="form-label">
                                    Salary
                                </label>

                                <input
                                    type="number"
                                    className="form-control"
                                    name="salary"
                                    value={formData.salary}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                        </div>




                        {/* BUTTON */}
                        <div className="text-center mt-3">

                            <button className="btn btn-success px-5">

                                {

                                    employeeId !== ""

                                        ?

                                        <>

                                            <i className="fa-solid fa-pen me-2"></i>

                                            Update Employee

                                        </>

                                        :

                                        <>

                                            <i className="fa-solid fa-plus me-2"></i>

                                            Add Employee

                                        </>

                                }

                            </button>

                        </div>

                    </form>




                    <hr className="my-5" />




                    {/* TABLE */}
                    <div className="table-responsive">

                        <table className="table table-bordered table-hover text-center align-middle">

                            <thead className="table-dark">

                                <tr>

                                    <th>#</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Department</th>
                                    <th>Salary</th>
                                    <th>Status</th>
                                    <th>Actions</th>

                                </tr>

                            </thead>




                            <tbody>

                                {

                                    employees.map((employee, index) => (

                                        <tr key={employee._id}>

                                            <td>{index + 1}</td>

                                            <td>{employee.name}</td>

                                            <td>{employee.email}</td>

                                            <td>{employee.department}</td>

                                            <td>{employee.salary}</td>

                                            <td>

                                                <span className="badge bg-success">

                                                    {employee.status}

                                                </span>

                                            </td>




                                            <td>

                                                {/* EDIT BUTTON */}
                                                <button
                                                    className="btn btn-primary btn-sm me-2"
                                                    onClick={() => editEmployee(employee)}
                                                >

                                                    <i className="fa-solid fa-pen me-1"></i>

                                                    Edit

                                                </button>




                                                {/* DELETE BUTTON */}
                                                <button
                                                    className="btn btn-danger btn-sm"
                                                    onClick={() => deleteEmployee(employee._id)}
                                                >

                                                    <i className="fa-solid fa-trash me-1"></i>

                                                    Delete

                                                </button>

                                            </td>

                                        </tr>

                                    ))

                                }

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </div>

    )

}




export default Employee