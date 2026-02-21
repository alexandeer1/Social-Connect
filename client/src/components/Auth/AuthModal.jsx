import React, { useState } from 'react';
import LiveAnimatedBackground from './LiveAnimatedBackground';
import '../../styles/Auth.css';

export default function AuthModal({ onLogin }) {
    const [isLogin, setIsLogin] = useState(true);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (username.trim()) {
            // Create a deterministic avatar based on username initial or color
            onLogin({ username, avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${username}&backgroundColor=6366f1` });
        }
    };

    return (
        <div className="auth-wrapper animated-enter">
            <LiveAnimatedBackground />
            <div className="auth-modal glass-panel">
                <div className="auth-header">
                    <h2>{isLogin ? 'Welcome Back' : 'Join the Network'}</h2>
                    <p>{isLogin ? 'Enter your credentials to continue' : 'Create an account to connect with others'}</p>
                </div>

                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label>Username</label>
                        <input
                            type="text"
                            className="modern-input"
                            placeholder="johndoe"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Password</label>
                        <input
                            type="password"
                            className="modern-input"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ marginTop: '8px', padding: '14px' }}>
                        {isLogin ? 'Sign In' : 'Create Account'}
                    </button>
                </form>

                <div className="auth-switch">
                    {isLogin ? "Don't have an account?" : "Already have an account?"}
                    <button onClick={() => setIsLogin(!isLogin)} type="button">
                        {isLogin ? 'Sign Up' : 'Log In'}
                    </button>
                </div>
            </div>
        </div>
    );
}
