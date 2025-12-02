import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FaGlobe } from 'react-icons/fa';

const LanguageSelector = () => {
    const { i18n } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    const languages = [
        { code: 'pt', name: 'PT', flag: '🇧🇷' },
        { code: 'en', name: 'EN', flag: '🇺🇸' },
        { code: 'es', name: 'ES', flag: '🇪🇸' },
        { code: 'id', name: 'ID', flag: '🇮🇩' },
        { code: 'fr', name: 'FR', flag: '🇫🇷' },
        { code: 'hi', name: 'HI', flag: '🇮🇳' },
        { code: 'ur', name: 'UR', flag: '🇵🇰' },
        { code: 'bn', name: 'BN', flag: '🇧🇩' }
    ];

    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
        localStorage.setItem('language', lng);
        setIsOpen(false);
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen]);

    const currentLang = languages.find(lang => lang.code === i18n.language) || languages[0];

    return (
        <div className="language-selector" ref={dropdownRef}>
            <div className="language-dropdown">
                <button 
                    className="language-button"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <FaGlobe />
                    <span>{currentLang.name}</span>
                </button>
                <div className={`language-menu ${isOpen ? 'open' : ''}`}>
                    {languages.map((lang) => (
                        <button
                            key={lang.code}
                            className={`language-option ${i18n.language === lang.code ? 'active' : ''}`}
                            onClick={() => changeLanguage(lang.code)}
                        >
                            <span className="language-flag">{lang.flag}</span>
                            <span>{lang.name}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default LanguageSelector;

