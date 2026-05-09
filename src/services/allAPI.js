import commonAPI from "./commonAPI";
import SERVER_URL from "./serverURL";

//add employee
export const addEmployeeAPI = async(reqBody)=>{
  return await commonAPI("POST",`${SERVER_URL}/add-employee`,reqBody)
}

//fetch emplyee by id
export const fetchEmployeeAPI = async(id)=>{
  return await commonAPI("GET",`${SERVER_URL}/${id}/getemployeeid`,{})
}


//fetch all active employees
export const allActiveEmployeeAPI = async()=>{
  return await commonAPI("GET",`${SERVER_URL}/${id}/allactiveemployees`,{})
}

//update employee
export const updateEmployeeAPI = async(id,reqBody)=>{
  return await commonAPI("PUT",`${SERVER_URL}/${id}/edit-employee`,reqBody)
}

//delete employee
export const deleteEmployeeAPI = async(id,reqBody)=>{
  return await commonAPI("DELETE",`${SERVER_URL}/${id}/delete-employee`,reqBody)
}
