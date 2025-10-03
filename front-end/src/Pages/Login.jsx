import { useState } from 'react'
import './Login.css'
import axios from 'axios'

export function Login() {
    const [type, setType] = useState('password')
    const [Email, setEmail] = useState('')
    const [Password, setPassword] = useState('')
    function Adminlogin() {
        try {
            axios.post('http://localhost:3000/loginAdmin', {
                Email,
                password: Password // ✅ key must be "password" to match backend
            }).then((res) => {
                if (res.data.status === true) { // ✅ use strict equality
                    localStorage.setItem('adminId', res.data.message._id); // ✅ fixed typo: "admiId" → "adminId", "massege" → "message"
                    alert('Login successful'); 
                    window.location='/'
                } else {
                    alert('false');
                }
            }).catch((err) => {
                alert('false');
            });

        } catch (error) {
            console.error('Error login admin:', error);
        }
    }

    return (
        <div className="mainSection">
            <div class="login-container">
                <h2>Login</h2>
                <form>
                    <div class="input-group">
                        {/* <label htmlFor="">Username:-</label> */}
                        <input type="email" placeholder="Email Address" onChange={(e) => { setEmail(e.target.value) }} />
                    </div>

                    <div class="input-group">
                        {/* <label htmlFor="">Password:-</label> */}
                        <input type={type} placeholder="Password" onChange={(e) => { setPassword(e.target.value) }} />
                        <i class="bi bi-eye-fill" onClick={() => { type == 'password' ? setType('text') : setType('password') }}></i>
                    </div>

                    <div class="login-options">

                        <a href="#">Forgot password?</a>
                    </div>

                    <button type="button" class="login-btn" onClick={Adminlogin}>Login</button>

                </form>
            </div>
        </div>
    )
}