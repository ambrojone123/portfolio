import './SignUp.css';
import { useState } from 'react';
import axios from 'axios';


export function SignPage() {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');



    const addAdmin = async () => {
        try {
            await axios.post('http://localhost:3000/addAdmin', {
                username,
                email,
                password
            });
            console.log('Admin added:');
        } catch (error) {
            console.error('Error adding admin:', error);
        }
    };





    return (
        <div className="signup-container">
            <form className="signup-form">
                <h2>Sign Up</h2>

                <label htmlFor="username">Username</label>
                <input
                    type="text"
                    name="username"
                    id="username"
                    onChange={(e) => { setUsername(e.target.value) }}
                />

                <label htmlFor="email">Email</label>
                <input
                    type="email"
                    name="email"
                    id="email"
                    onChange={(e) => { setEmail(e.target.value) }}
                />

                <label htmlFor="password">Password</label>
                <input
                    type="password"
                    name="password"
                    id="password"
                    onChange={(e) => { setPassword(e.target.value) }}
                />

                <button onClick={addAdmin} type="button">Register</button>
            </form>
        </div>
    );
}
