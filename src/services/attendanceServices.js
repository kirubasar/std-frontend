
import { protectedInstance } from "./instance";

const attendanceServices ={
    markAttendance: async(data)=>{
        return await protectedInstance.post('/attendance/mark', data);
    },
    getMonthlyReport: async(studentId, month, year)=>{
        return await protectedInstance.get(`/attendance/report/${studentId}?month=${month}&year=${year}`);
    },
    getDailyAttendance: async (year, month, day) => {
        return await protectedInstance.get(`/attendance/daily?year=${year}&month=${month}&day=${day}`);
},

    updateAttendance: async(attendanceId, data)=>{
        return await protectedInstance.put(`/attendance/update/${attendanceId}`, data);
    },
    deleteAttendance: async(attendanceId)=>{
        return await protectedInstance.delete(`/attendance/delete/${attendanceId}`);
    }
}
export default attendanceServices;