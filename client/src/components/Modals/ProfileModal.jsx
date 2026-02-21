import React from 'react';
import { X, Mail, Shield } from 'lucide-react';
import '../../styles/Modals.css';

export default function ProfileModal({ user, onClose }) {
    if (!user) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content glass-panel" onClick={e => e.stopPropagation()}>
                <button className="modal-close-btn" onClick={onClose}>
                    <X size={20} />
                </button>

                <div className="modal-header" style={{ textAlign: 'center' }}>
                    <img src={user.avatar} alt={user.username} className="profile-avatar-large" />
                    <h2 className="modal-title">{user.username}</h2>
                    <p className="modal-subtitle" style={{ color: 'var(--primary)' }}>Premium Member</p>
                </div>

                <div className="settings-list" style={{ marginTop: '32px' }}>
                    <div className="setting-item">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <Mail size={20} color="var(--primary)" />
                            <div className="setting-info">
                                <span className="setting-name">Email Address</span>
                                <span className="setting-desc">{user.username}@premium.net</span>
                            </div>
                        </div>
                    </div>

                    <div className="setting-item">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <Shield size={20} color="var(--primary)" />
                            <div className="setting-info">
                                <span className="setting-name">Security Status</span>
                                <span className="setting-desc">Fully Secured connection</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
