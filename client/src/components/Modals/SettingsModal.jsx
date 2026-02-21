import React, { useState } from 'react';
import { X } from 'lucide-react';
import '../../styles/Modals.css';

export default function SettingsModal({ onClose }) {
    const [settings, setSettings] = useState({
        darkMode: true,
        fluidAnimations: true,
        messageFormatting: true
    });

    const handleToggle = (key) => {
        setSettings(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content glass-panel" onClick={e => e.stopPropagation()}>
                <button className="modal-close-btn" onClick={onClose}>
                    <X size={20} />
                </button>

                <div className="modal-header">
                    <h2 className="modal-title">Preferences</h2>
                    <p className="modal-subtitle">Customize your network experience</p>
                </div>

                <div className="settings-list">
                    <div className="setting-item">
                        <div className="setting-info">
                            <span className="setting-name">Deep Dark Mode</span>
                            <span className="setting-desc">Maximum contrast for premium feel</span>
                        </div>
                        <label className="toggle-switch">
                            <input
                                type="checkbox"
                                className="toggle-input"
                                checked={settings.darkMode}
                                onChange={() => handleToggle('darkMode')}
                            />
                            <span className="toggle-slider"></span>
                        </label>
                    </div>

                    <div className="setting-item">
                        <div className="setting-info">
                            <span className="setting-name">Fluid Animations</span>
                            <span className="setting-desc">Enable high refresh rate UI transitions</span>
                        </div>
                        <label className="toggle-switch">
                            <input
                                type="checkbox"
                                className="toggle-input"
                                checked={settings.fluidAnimations}
                                onChange={() => handleToggle('fluidAnimations')}
                            />
                            <span className="toggle-slider"></span>
                        </label>
                    </div>

                    <div className="setting-item">
                        <div className="setting-info">
                            <span className="setting-name">Message Formatting</span>
                            <span className="setting-desc">Allow rich markdown in chat</span>
                        </div>
                        <label className="toggle-switch">
                            <input
                                type="checkbox"
                                className="toggle-input"
                                checked={settings.messageFormatting}
                                onChange={() => handleToggle('messageFormatting')}
                            />
                            <span className="toggle-slider"></span>
                        </label>
                    </div>
                </div>
            </div>
        </div>
    );
}
