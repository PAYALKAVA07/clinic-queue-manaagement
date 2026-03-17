import { useEffect, useState } from "react";
import { getCinicInfo,getUserInfo, addUser } from "../services/adminService";

function AdminUsers() {
    const [users, setUsers] = useState([]);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        role: "",
        phone: "",
        createdAt: Date.now(),
    });

    useEffect(() => {
        loadUsers();
    }, []);

    const loadUsers = async () => {
        try {
            const res = await getUserInfo();
            setUsers(res.data);
        } catch (error) {
            console.log(error); 
        }
    }

    const  handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await addUser(formData);
            loadUsers();
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div className="container mt-3">
            <h4>Users</h4>
            <form onSubmit={handleSubmit}>
                <div className="form-group mb-2">
                    <input
                        type="text"
                        className="form-control"
                        name="name"
                        placeholder="Name"
                        value={formData.name}
                        onChange={handleChange}
                    />
                </div>
                <div className="form-group mb-2">
                    <input
                        type="email"
                        className="form-control"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                    />
                </div>
                <div className="form-group mb-2">
                    <input
                        type="password"
                        className="form-control"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                    />
                </div>
                <div className="form-group mb-2">
                    <input
                        type="text"
                        className="form-control"
                        name="role"
                        placeholder="Role"
                        value={formData.role}
                        onChange={handleChange}
                    />
                </div>
                <div className="form-group mb-2">
                    <input
                        type="text"
                        className="form-control"
                        name="phone"
                        placeholder="Phone"
                        value={formData.phone}
                        onChange={handleChange}
                    />
                </div>
                <button type="submit" className="btn btn-primary ">
                    Add User
                </button>
            </form>

            {users.map((user) => (
                <div key={user.id} className="card p-2 mb-2">
                    <b>{user.name} - {user.role}</b>
                </div>
            ))}
        </div>
    );
}

export default AdminUsers;