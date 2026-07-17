import React, { useState } from "react";
import axios from "axios";

const API = "http://127.0.0.1:5000/user";

export default function UserForm({ refreshUsers }) {

    const [form, setForm] = useState({

        username: "",
        password: "",
        role: "patient"

    });

    const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });

    };

    const addUser = async () => {

        if (
            form.username === "" ||
            form.password === ""
        ) {

            alert("Please fill all fields");

            return;

        }

        try {

            await axios.post(API, form);

            alert("User Created Successfully");

            setForm({

                username: "",
                password: "",
                role: "patient"

            });

            if (refreshUsers) {

                refreshUsers();

            }

        }

        catch (err) {

            console.log(err);

            alert("Unable to create user");

        }

    };

    return (

        <div className="patient-form">

            <h2>➕ Add User</h2>

            <input

                type="text"

                name="username"

                placeholder="Username"

                value={form.username}

                onChange={handleChange}

            />

            <input

                type="password"

                name="password"

                placeholder="Password"

                value={form.password}

                onChange={handleChange}

            />

            <select

                name="role"

                value={form.role}

                onChange={handleChange}

            >

                <option value="patient">
                    Patient
                </option>

                <option value="doctor">
                    Doctor
                </option>

                <option value="admin">
                    Admin
                </option>

            </select>

            <button onClick={addUser}>

                Create User

            </button>

        </div>

    );

}