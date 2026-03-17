import { useEffect, useState } from "react";
import { getMyPrescriptions, addPrescription } from "../services/prescriptionService";

function Prescriptions() {

  const [list, setList] = useState([]);
  const [formData, setFormData] = useState({
    appointmentId: "",
    text: ""
  });

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    try{
        const res = await getMyPrescriptions();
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

    try {

      await addPrescription(formData.appointmentId, { text: formData.text });

      alert("Added");
      load();

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="container mt-3">

      <h4>Prescriptions</h4>

      <form onSubmit={submit} className="mb-3">

        <input
          className="form-control mb-2"
          placeholder="Appointment ID"
          name="appointmentId"
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          placeholder="Prescription"
          name="text"
          onChange={handleChange}
        />

        <button className="btn btn-success">Add</button>

      </form>

      {list.map((p) => (
        <div key={p.id} className="card p-2 mb-2">
          {p.text}
        </div>
      ))}

    </div>
  );
}

export default Prescriptions;