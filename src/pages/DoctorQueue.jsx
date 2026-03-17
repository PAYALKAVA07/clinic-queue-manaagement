import { useState, useEffect } from "react";
import { getDoctorQueue } from "../services/doctorService";

function DoctorQueue() {
  const [queue, setQueue] = useState([]);

  useEffect(() => {
    loadDoctorQueue();
  }, []);

  const loadDoctorQueue = async () => {
    try {
        const res = await getDoctorQueue();
        setQueue(res.data);
    }
    catch (error) {
        console.log(error); 
    }
  };

  return (
    <div className="container mt-5">
      <h4>Doctor Queue</h4>

      {queue.map((item) => (
        <div key={item.id} className="card p-2 mb-2 shadow-sm">
          {item.patientName}
        </div>
      ))}
    </div>
  );

}
export default DoctorQueue;
