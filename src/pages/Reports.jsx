import { useEffect, useState } from "react";
import { getMyReports,addReport } from "../services/reportService";

function Reports() {

  const [list, setList] = useState([]);
  const [formData, setFormData] = useState({
    appointmentId: "",
    report: ""
  });

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    try{
        const res = await getMyReports();
        setList(res.data);
    }
    catch (err) {
        console.log(err);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const submit = async (e) => {
    e.preventDefault();

    await addReport(formData.appointmentId, { report: formData.report });

    loadReports();
  };

  return (
    <div className="container mt-3">

      <h4>Reports</h4>

      <form onSubmit={submit} className="mb-3">

        <input
          className="form-control mb-2"
          name="appointmentId"
          placeholder="Appointment ID"
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          name="report"
          placeholder="Report"
          onChange={handleChange}
        />

        <button className="btn btn-warning">Add</button>

      </form>

      {list.map((r) => (
        <div key={r.id} className="card p-2 mb-2">
          {r.report}
        </div>
      ))}

    </div>
  );
}

export default Reports;