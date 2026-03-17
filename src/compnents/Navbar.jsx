import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <span className="navbar-brand">Clinic Queue Management</span>

      <div className="ms-auto">
        <Link to="/appointments" className="btn btn-sm text-white me-2">
          Appointments
        </Link>
        
        <Link to="/queue" className="btn btn-sm text-white me-2">
          Queue
        </Link>

        <Link to="/prescriptions" className="btn btn-sm text-white me-2">
          Prescriptions
        </Link>

        <Link to="/reports" className="btn btn-sm text-white me-2">
          Reports
        </Link>

        <Link to="/admin" className="btn btn-sm text-white">
          Admin
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
