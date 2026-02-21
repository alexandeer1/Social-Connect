import React, { useState } from 'react';
import AmbientBackground from './AmbientBackground';
import { MessageSquare, Users, Settings, LogOut, User } from 'lucide-react';
import SettingsModal from '../Modals/SettingsModal';
import ProfileModal from '../Modals/ProfileModal';
import '../../styles/Layout.css';

export default function AppLayout({ children, user, onLogout }) {
    const [activeModal, setActiveModal] = useState(null);

    const closeModals = () => setActiveModal(null);
    return (
        <>
            <AmbientBackground />
            <div className="app-container">
                <aside className="sidebar glass-panel">
                    <div className="logo-container">
                        <div className="logo-icon"></div>
                    </div>
                    <nav className="nav-links animated-enter">
                        <button className={`nav-btn ${!activeModal ? 'active' : ''}`} onClick={closeModals} title="Chat">
                            <MessageSquare size={24} />
                        </button>
                        <button className={`nav-btn ${activeModal === 'profile' ? 'active' : ''}`} onClick={() => setActiveModal('profile')} title="Profile">
                            <User size={24} />
                        </button>
                        <button className={`nav-btn ${activeModal === 'settings' ? 'active' : ''}`} onClick={() => setActiveModal('settings')} title="Settings">
                            <Settings size={24} />
                        </button>
                    </nav>
                    <div className="sidebar-footer animated-enter" style={{ animationDelay: '0.1s' }}>
                        <button className="nav-btn" onClick={onLogout} title="Logout">
                            <LogOut size={24} />
                        </button>
                    </div>
                </aside>
                <main className="main-content">
                    {children}
                </main>
            </div>

            {activeModal === 'settings' && <SettingsModal onClose={closeModals} />}
            {activeModal === 'profile' && <ProfileModal user={user} onClose={closeModals} />}
        </>
    );
}
