import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://127.0.0.1:5000/user";

export default function UsersTable() {

    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {

        loadUsers();

    }, []);

    const loadUsers = async () => {

        try {

            const res = await axios.get(API);

            setUsers(res.data);

        }

        catch (err) {

            console.log(err);

        }

    };

    const deleteUser = async (id) => {

        if (!window.confirm("Delete this user?")) {

            return;

        }

        try {

            await axios.delete(`${API}/${id}`);

            loadUsers();

        }

        catch (err) {

            console.log(err);

        }

    };

    const filteredUsers = users.filter((user) =>

        user.username.toLowerCase().includes(search.toLowerCase()) ||

        user.role.toLowerCase().includes(search.toLowerCase())

    );

    return (

        <div
            style={{
                background: "#fff",
                padding: "20px",
                borderRadius: "12px",
                boxShadow: "0 4px 10px rgba(0,0,0,.1)"
            }}
        >

            <h2>👥 User Management</h2>

            <input

                type="text"

                placeholder="Search User..."

                value={search}

                onChange={(e) => setSearch(e.target.value)}

                style={{

                    width: "100%",
                    padding: "10px",
                    marginBottom: "20px",
                    borderRadius: "8px",
                    border: "1px solid #ccc"

                }}

            />

            <table className="dashboard-table">

                <thead>

                    <tr>

                        <th>ID</th>

                        <th>Username</th>

                        <th>Role</th>

                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        filteredUsers.length === 0 ?

                            (

                                <tr>

                                    <td colSpan="4">

                                        No Users Found

                                    </td>

                                </tr>

                            )

                            :

                            (

                                filteredUsers.map((user) => (

                                    <tr key={user.id}>

                                        <td>{user.id}</td>

                                        <td>{user.username}</td>

                                        <td>

                                            <span
                                                style={{
                                                    fontWeight: "bold",
                                                    color:
                                                        user.role === "admin"
                                                            ? "#dc2626"
                                                            : user.role === "doctor"
                                                            ? "#16a34a"
                                                            : "#2563eb"
                                                }}
                                            >
                                                {user.role}
                                            </span>

                                        </td>

                                        <td>

                                            <button

                                                style={{

                                                    background: "#dc2626",
                                                    color: "#fff",
                                                    border: "none",
                                                    padding: "8px 14px",
                                                    borderRadius: "6px",
                                                    cursor: "pointer"

                                                }}

                                                onClick={() =>
                                                    deleteUser(user.id)
                                                }

                                            >

                                                Delete

                                            </button>

                                        </td>

                                    </tr>

                                ))

                            )

                    }

                </tbody>

            </table>

        </div>

    );

}