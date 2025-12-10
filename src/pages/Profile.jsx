import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import CardContainer from "../components/CardContainer";
import studentServices from "../services/studentServices";
import homeworkServices from "../services/homeworkServices";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

const Profile = () => {
  const { user } = useAuth();
  const [student, setStudent] = useState(null);
  const [homeworks, setHomeworks] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        
        const res = await studentServices.getMyProfile(); 
        setStudent(res.data);

       
        const hwRes = await homeworkServices.listHomework(); 
        const all = hwRes.data || [];
        setHomeworks(all.filter(hw => hw.className === res.data.className));
      } catch (e) {
        setStudent(null);
      }
    })();
  }, [user]);

  if (!user) return null;

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <CardContainer title="My Profile">
          {student ? (
            <>
              <p><strong>Name:</strong> {student.name}</p>
              <p><strong>Class:</strong> {student.className}</p>
              <p><strong>Roll:</strong> {student.rollNumber}</p>

              <h5 className="mt-4">Your Homework</h5>
              <table className="table">
                <thead>
                  <tr><th>Title</th><th>Due</th><th>Action</th></tr>
                </thead>
                <tbody>
                  {homeworks.map(hw => (
                    <tr key={hw._id}>
                      <td>{hw.title}</td>
                      <td>{hw.dueDate ? new Date(hw.dueDate).toLocaleDateString() : "-"}</td>
                      <td>
                        <Link to={`/homework/submit/${hw._id}`} className="btn btn-sm btn-success">Submit</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          ) : (
            <p>No profile found</p>
          )}
        </CardContainer>
      </div>
    </>
  );
};

export default Profile;
