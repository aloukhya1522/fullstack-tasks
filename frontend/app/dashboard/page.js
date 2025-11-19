// frontend/app/dashboardpage.js
import React from "react";
import "./style.css"; // import the CSS

export default function DashboardPage() {
    return (
        <div className="container">
            {/* Header */}
            <div className="header">
                <h1>Welcome to My Fullstack Portfolio</h1>
                <p>Explore my work, skills, and projects in one place</p>
            </div>

            {/* Grid for buttons */}
            <div className="grid">
                <div className="card">
                    <h3>Login</h3>
                    <button onClick={() => window.location.href="/loginpage"}>Go to Login</button>
                </div>

                <div className="card">
                    <h3>Register</h3>
                    <button onClick={() => window.location.href="/registerpage"}>Go to Register</button>
                </div>
            </div>

            {/* Footer */}
            <div className="footer">
                <span>Name: Aloukhya</span>
                <span>Email: aloukhya1522@gmail.com</span>
                <span>Contact: +91 6305805559</span>
            </div>
        </div>
    );
}
