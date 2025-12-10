
import { protectedInstance } from "./instance"

const studentServices ={
    createStudent: async(data)=>{
        return await protectedInstance.post('/students/add', data);
    },
    getAllStudents: async()=>{
        return await protectedInstance.get('/students/all');
    },
    getStudentsByClass: async(className)=>{
        return await protectedInstance.get(`/students/class/${className}`);
    },
    getMyProfile: async()=>{
        return await protectedInstance.get('/students/me');
    },
    getStudent(id) {
        return protectedInstance.get(`/students/${id}`);
    },
    updateStudent: async(id, data)=>{
        return await protectedInstance.put(`/students/${id}`,data);
    },
    deleteStudent: async(id)=>{
        return await protectedInstance.delete(`/students/delete/${id}`);
    }
}
export default studentServices;