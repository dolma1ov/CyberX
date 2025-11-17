import React, { useState } from 'react';
import { 
  User, 
  LogOut, 
  Home, 
  Gamepad2, 
  BookOpen, 
  Coffee, 
  Phone, 
  Shield, 
  Monitor, 
  Calendar,
  Menu,
  X,
  Save
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const Header = () => {
  const { user, logout, navigate, currentPage } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
  };

  const handleNavigate = (page) => {
    navigate(page);
    setMobileMenuOpen(false);
  };

  const NavLink = ({ to, children, icon: Icon }) => (
    <button
      onClick={() => handleNavigate(to)}
      className={`hover:text-cyan-400 transition-colors flex items-center gap-2 ${
        currentPage === to ? 'text-cyan-400' : ''
      }`}
    >
      <Icon size={16} />
      {children}
    </button>
  );

  const MobileNavLink = ({ to, children, icon: Icon }) => (
    <button
      onClick={() => handleNavigate(to)}
      className={`w-full text-left hover:text-cyan-400 transition-colors flex items-center gap-2 py-2 ${
        currentPage === to ? 'text-cyan-400' : ''
      }`}
    >
      <Icon size={16} />
      {children}
    </button>
  );

  return (
    <header className="bg-gray-900 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => handleNavigate('home')}
            className="text-2xl font-bold text-cyan-400 flex items-center gap-2 hover:text-cyan-300 transition-colors"
          >
            <Gamepad2 />
            CyberX
          </button>
          
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-6">
            <NavLink to="home" icon={Home}>Главная</NavLink>
            <NavLink to="computers" icon={Monitor}>Компьютеры</NavLink>
            <NavLink to="booking" icon={Calendar}>Бронирование</NavLink>
            <NavLink to="services" icon={Coffee}>Услуги</NavLink>
            <NavLink to="about" icon={BookOpen}>О нас</NavLink>
            <NavLink to="contacts" icon={Phone}>Контакты</NavLink>
          </nav>

          {/* Desktop User Menu */}
          <div className="hidden lg:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-3">
                <button 
                  onClick={() => handleNavigate('profile')}
                  className={`flex items-center space-x-2 hover:text-cyan-400 transition-colors ${
                    currentPage === 'profile' ? 'text-cyan-400' : ''
                  }`}
                >
                  <User size={20} />
                  <span>{user.username}</span>
                </button>
                {user.role === 'admin' && (
                  <button 
                    onClick={() => handleNavigate('admin')}
                    className="flex items-center space-x-1 bg-red-600 px-3 py-1 rounded hover:bg-red-700 transition-colors"
                  >
                    <Shield size={16} />
                    <span>Админ</span>
                  </button>
                )}
                <button 
                  onClick={handleLogout}
                  className="flex items-center space-x-1 hover:text-red-400 transition-colors"
                  title="Выйти"
                >
                  <LogOut size={16} />
                </button>
              </div>
            ) : (
              <button 
                onClick={() => handleNavigate('login')}
                className="bg-cyan-600 hover:bg-cyan-700 px-4 py-2 rounded transition-colors"
              >
                Войти
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-700">
            <div className="pt-4 space-y-2">
              <MobileNavLink to="home" icon={Home}>Главная</MobileNavLink>
              <MobileNavLink to="computers" icon={Monitor}>Компьютеры</MobileNavLink>
              <MobileNavLink to="booking" icon={Calendar}>Бронирование</MobileNavLink>
              <MobileNavLink to="services" icon={Coffee}>Услуги</MobileNavLink>
              <MobileNavLink to="about" icon={BookOpen}>О нас</MobileNavLink>
              <MobileNavLink to="contacts" icon={Phone}>Контакты</MobileNavLink>
              
              <div className="border-t border-gray-700 pt-2 mt-2">
                {user ? (
                  <div className="space-y-2">
                    <MobileNavLink to="profile" icon={User}>
                      Профиль ({user.username})
                    </MobileNavLink>
                    {user.role === 'admin' && (
                      <MobileNavLink to="admin" icon={Shield}>Админ-панель</MobileNavLink>
                    )}
                    <button 
                      onClick={handleLogout}
                      className="w-full text-left flex items-center gap-2 py-2 hover:text-red-400 transition-colors"
                    >
                      <LogOut size={16} />
                      Выйти
                    </button>
                  </div>
                ) : (
                  <button 
                    onClick={() => handleNavigate('login')}
                    className="w-full bg-cyan-600 hover:bg-cyan-700 px-4 py-2 rounded transition-colors"
                  >
                    Войти
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;