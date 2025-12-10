
import { protectedInstance } from "./instance"
const homeworkServices ={
    createHomework: async(formData)=>{
        return await protectedInstance.post('/homework/add', formData)
    },
    listHomework: async(params ={})=>{
        return await protectedInstance.get('/homework/all',{params});
    },
    submitHomework: async (homeworkId, formData) => {
    return await protectedInstance.post(
        `/homework/submit/${homeworkId}`,
        formData
    );
   },
    gradeHomework: async(homeworkId, data)=>{
        return await protectedInstance.post(`/homework/grade/${homeworkId}`, data);
    },
    updateHomework: async(homeworkId, data)=>{
        return await protectedInstance.put(`/homework/update/${homeworkId}`, data)
    },
    deleteHomework: async(homeworkId)=>{
        return await protectedInstance.delete(`/homework/delete/${homeworkId}`);
    }
}
export default homeworkServices;