import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Users() {

    const [users, setUsers] = useState([]);

    const [form, setForm] = useState({
        username: "",
        password: "",
        role: "patient"
    });

    const API = "http://127.0.0.1:5000/user";

    useEffect(() => {
        loadUsers();
    }, []);

    const loadUsers = async () => {

        try {

            const res = await axios.get(API);
            setUsers(res.data);

        } catch (err) {

            console.log(err);

        }
    };

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };

    const addUser = async () => {

        try {

            await axios.post(API, form);

            setForm({
                username: "",
                password: "",
                role: "patient"
            });

            loadUsers();

        } catch (err) {

            console.log(err);

        }

    };

    const deleteUser = async (id) => {

        try {

            await axios.delete(`${API}/${id}`);

            loadUsers();

        } catch (err) {

            console.log(err);

        }

    };

    return (

        <div style={{ padding: "30px" }}>

            <h1>👥 User Management</h1>

            <div style={{
                background: "#fff",
                padding: "20px",
                borderRadius: "12px",
                marginBottom: "20px"
            }}>

                <h3>Add User</h3>

                <input
                    name="username"
                    placeholder="Username"
                    value={form.username}
                    onChange={handleChange}
                />

                <input
                    name="password"
                    type="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={handleChange}
                />

                <select
                    name="role"
                    value={form.role}
                    onChange={handleChange}
                >

                    <option value="patient">Patient</option>
                    <option value="doctor">Doctor</option>
                    <option value="admin">Admin</option>

                </select>

                <button onClick={addUser}>
                    Create User
                </button>

            </div>

            <div style={{
                background: "#fff",
                padding: "20px",
                borderRadius: "12px"
            }}>

                <h3>All Users</h3>

                <table style={{ width: "100%" }}>

                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Username</th>
                            <th>Role</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>

                        {users.map((u) => (

                            <tr key={u.id}>

                                <td>{u.id}</td>
                                <td>{u.username}</td>
                                <td>{u.role}</td>

                                <td>

                                    <button
                                        style={{ background: "red", color: "#fff" }}
                                        onClick={() => deleteUser(u.id)}
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </div>

    );

}