import React, { useContext } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { LanguageContext } from '../context/LanguageContext';
import { FaHome, FaBookOpen, FaMusic, FaBookReader, FaPuzzlePiece, FaRobot, FaMicrophone, FaChartLine, FaUsers, FaCog } from 'react-icons/fa';

const Sidebar = () => {
  const { t } = useContext(LanguageContext);
  const location = useLocation();

  const isParentSection = location.pathname.startsWith('/parent');

  const childNavItems = [
    { path: '/child/dashboard', label: t('home'), icon: <FaHome size={20} /> },
    { path: '/learn', label: t('learn'), icon: <FaBookOpen size={20} /> },
    { path: '/rhymes', label: t('rhymes'), icon: <FaMusic size={20} /> },
    { path: '/stories', label: t('stories'), icon: <FaBookReader size={20} /> },
    { path: '/quiz', label: t('quiz'), icon: <FaPuzzlePiece size={20} /> },
    { path: '/ai-tutor', label: t('aiTutor'), icon: <FaRobot size={20} /> },
    { path: '/voice-assistant', label: t('voiceAssistant'), icon: <FaMicrophone size={20} /> },
    { path: '/parent/progress', label: t('progress'), icon: <FaChartLine size={20} /> },
  ];

  const parentNavItems = [
    { path: '/parent/dashboard', label: 'Dashboard', icon: <FaHome size={20} /> },
    { path: '/parent/children', label: 'Manage Children', icon: <FaUsers size={20} /> },
    { path: '/parent/progress', label: 'Child Progress', icon: <FaChartLine size={20} /> },
    { path: '/child/dashboard', label: 'Child View 👧', icon: <FaBookOpen size={20} /> },
  ];

  const navItems = isParentSection ? parentNavItems : childNavItems;

  return (
    <div className="glass-card p-3 mb-4 h-100 d-flex flex-column" style={{ minWidth: '220px' }}>
      <div className="text-uppercase small fw-bold px-3 py-2 text-muted tracking-wider">
        {isParentSection ? 'Parent Portal' : 'Child Learning'}
      </div>
      <div className="nav flex-column gap-2 mt-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `nav-link d-flex align-items-center gap-3 px-3 py-2.5 rounded-3 text-decoration-none transition-all ${
                isActive
                  ? 'bg-purple text-white fw-bold glow-purple'
                  : 'text-light opacity-75 hover-opacity-100'
              }`
            }
            style={({ isActive }) => ({
              background: isActive
                ? 'linear-gradient(135deg, #7C5CFC 0%, #A55EEA 100%)'
                : 'transparent',
            })}
          >
            <span className="d-flex align-items-center">{item.icon}</span>
            <span style={{ fontSize: '1.05rem', fontFamily: 'Fredoka' }}>{item.label}</span>
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
