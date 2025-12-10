import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import CardContainer from '../components/CardContainer';
import studentServices from "../services/studentServices";
import homeworkServices from "../services/homeworkServices";
import attendanceServices from "../services/attendanceServices";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user } = useAuth();

  const [studentsCount, setStudentsCount] = useState(0);
  const [homeworkCount, setHomeworkCount] = useState(0);
  const [attendanceToday, setAttendanceToday] = useState(0);

  useEffect(() => {
    if (!user) return;

    if (user.role === "teacher" || user.role === "admin") {
      loadTeacherDashboard();
    } else if (user.role === "student") {
      loadStudentDashboard();
    }
  }, [user]);

  // -------------------------------------------------------
  // TEACHER DASHBOARD DATA
  // -------------------------------------------------------
  const loadTeacherDashboard = async () => {
    try {
      // Students count
      const studentRes = await studentServices.getAllStudents();
      setStudentsCount(studentRes.data.students?.length ?? 0);

      // Homework count
      const homeworkRes = await homeworkServices.listHomework();
      setHomeworkCount(homeworkRes.data.homework?.length ?? 0);

      // Attendance today
      const today = new Date();
      const year = today.getFullYear();
      const month = today.getMonth() + 1;
      const day = today.getDate();

      const attendanceRes = await attendanceServices.getDailyAttendance(
        year, month, day
      );

      setAttendanceToday(attendanceRes.data?.count ?? 0);

    } catch (error) {
      console.log("Teacher Dashboard Error:", error);
    }
  };

  // -------------------------------------------------------
  // STUDENT DASHBOARD DATA
  // -------------------------------------------------------
  const loadStudentDashboard = async () => {
    try {
      // Students do NOT load student list or attendance!!

      const homeworkRes = await homeworkServices.listHomework();
      setHomeworkCount(homeworkRes.data.homework?.length ?? 0);

      // Students will always see 0 for these
      setStudentsCount(null);
      setAttendanceToday(null);

    } catch (error) {
      console.log("Student Dashboard Error:", error);
    }
  };

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <CardContainer title="Overview">
          <div className="row">
            
            {user?.role !== "student" && (
              <div className="col-md-3">
                <div className="card p-3 text-center">
                  <h6>Total Students</h6>
                  <h3>{studentsCount}</h3>
                </div>
              </div>
            )}

            <div className="col-md-3">
              <div className="card p-3 text-center">
                <h6>Homework</h6>
                <h3>{homeworkCount}</h3>
              </div>
            </div>

            {user?.role !== "student" && (
              <div className="col-md-3">
                <div className="card p-3 text-center">
                  <h6>Attendance Today</h6>
                  <h3>{attendanceToday}</h3>
                </div>
              </div>
            )}

          </div>
        </CardContainer>
      </div>
    </>
  );
};

export default Dashboard;
