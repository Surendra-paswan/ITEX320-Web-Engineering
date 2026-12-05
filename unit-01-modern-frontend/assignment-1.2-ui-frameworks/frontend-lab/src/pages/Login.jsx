
import React from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom';

export default function Login() {
 const {login}= useAuth();
 const navigate = useNavigate();
  const handleSubmit = (e) => {
   
    e.preventDefault();
      const formData = new FormData(e.currentTarget);

  const email = formData.get('email');
  const password = formData.get('password');

  const loginData = {
    email,
    password,
  };

  console.log(loginData);

   login(loginData.email);
   navigate("/profile");
  }

  return (
    <div className="login-container">
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
            required
          />
        </div>

        <div>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Enter your password"
            required
          />
        </div>

        <button type="submit">Login</button>
      </form>
    </div>
  )
}
