import React, { useState, useEffect } from 'react';
import { User, Mail, Phone, Lock, Eye, EyeOff, UserPlus, LogIn, AlertCircle, CheckCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

const LoginPage = () => {
  const { login, register, navigate, user } = useApp();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    email: '',
    phone: ''
  });

  const [fieldErrors, setFieldErrors] = useState({
    username: '',
    password: '',
    email: '',
    phone: ''
  });

  useEffect(() => {
    if (user) {
      if (user.role === 'admin') {
        navigate('admin');
      } else {
        navigate('profile');
      }
    }
  }, [user, navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (error) setError('');
    if (fieldErrors[name]) {
      setFieldErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateUsername = (username) => {
    if (!username) return 'Имя пользователя обязательно';
    if (username.length < 3) return 'Минимум 3 символа';
    if (username.length > 20) return 'Максимум 20 символов';
    if (!/^[a-zA-Z0-9_]+$/.test(username)) return 'Только буквы, цифры и _';
    return '';
  };

  const validatePassword = (password) => {
    if (!password) return 'Пароль обязателен';
    if (password.length < 6) return 'Минимум 6 символов';
    return '';
  };

  const validateEmail = (email) => {
    if (!email) return 'Email обязателен';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return 'Некорректный email';
    return '';
  };

  const validatePhone = (phone) => {
    if (!phone) return 'Телефон обязателен';
    const phoneRegex = /^\+?[0-9]{10,15}$/;
    const cleanPhone = phone.replace(/[\s\-()]/g, '');
    if (!phoneRegex.test(cleanPhone)) return 'Некорректный номер';
    return '';
  };

  const validateForm = () => {
    const errors = {
      username: validateUsername(formData.username),
      password: validatePassword(formData.password),
      email: isLogin ? '' : validateEmail(formData.email),
      phone: isLogin ? '' : validatePhone(formData.phone)
    };

    setFieldErrors(errors);
    return !Object.values(errors).some(error => error !== '');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!validateForm()) {
      setError('Пожалуйста, исправьте ошибки в форме');
      return;
    }

    setLoading(true);

    try {
      if (isLogin) {
        const loggedUser = await login({
          username: formData.username.trim(),
          password: formData.password
        });

        setSuccess('Успешный вход! Перенаправление...');
        
        setTimeout(() => {
          if (loggedUser.role === 'admin') {
            navigate('admin');
          } else {
            navigate('profile');
          }
        }, 1000);

      } else {
        await register({
          username: formData.username.trim(),
          password: formData.password,
          email: formData.email.trim(),
          phone: formData.phone.trim()
        });

        setSuccess('Регистрация успешна! Получено 100 бонусных баллов. Перенаправление...');
        
        setTimeout(() => {
          navigate('profile');
        }, 1500);
      }
    } catch (err) {
      setError(err.message || 'Произошла ошибка');
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setError('');
    setSuccess('');
    setFieldErrors({
      username: '',
      password: '',
      email: '',
      phone: ''
    });
    setFormData({
      username: '',
      password: '',
      email: '',
      phone: ''
    });
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-br from-cyan-600 to-blue-600 rounded-full 
                          flex items-center justify-center mx-auto mb-6">
              {isLogin ? <LogIn size={40} /> : <UserPlus size={40} />}
            </div>
            <h1 className="text-3xl font-bold mb-2 text-cyan-400">
              {isLogin ? 'Вход в систему' : 'Регистрация'}
            </h1>
            <p className="text-gray-400">
              {isLogin 
                ? 'Войдите в свой аккаунт для доступа к бронированию' 
                : 'Создайте аккаунт и получите 100 бонусных баллов'
              }
            </p>
          </div>

          {/* {isLogin && (
            <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4 mb-6">
              <h3 className="font-semibold mb-2 text-blue-300">Демо-данные для входа:</h3>
              <div className="text-sm text-blue-200 space-y-1">
                <p><strong>Администратор:</strong> admin / admin</p>
                <p><strong>Пользователь:</strong> создайте новый аккаунт</p>
              </div>
            </div>
          )} */}

          <div className="bg-gray-800 rounded-xl p-8 border border-gray-700">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">
                  Имя пользователя *
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleInputChange}
                    className={`w-full bg-gray-700 border ${fieldErrors.username ? 'border-red-500' : 'border-gray-600'} rounded-lg pl-12 pr-4 py-3 text-white
                             placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent`}
                    placeholder="Введите имя пользователя"
                    required
                  />
                </div>
                {fieldErrors.username && (
                  <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
                    <AlertCircle size={14} />
                    {fieldErrors.username}
                  </p>
                )}
              </div>

              {!isLogin && (
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">
                    Email *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full bg-gray-700 border ${fieldErrors.email ? 'border-red-500' : 'border-gray-600'} rounded-lg pl-12 pr-4 py-3 text-white
                               placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent`}
                      placeholder="example@email.com"
                      required
                    />
                  </div>
                  {fieldErrors.email && (
                    <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
                      <AlertCircle size={14} />
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              )}

              {!isLogin && (
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">
                    Телефон *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`w-full bg-gray-700 border ${fieldErrors.phone ? 'border-red-500' : 'border-gray-600'} rounded-lg pl-12 pr-4 py-3 text-white
                               placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent`}
                      placeholder="+7 (999) 123-45-67"
                      required
                    />
                  </div>
                  {fieldErrors.phone && (
                    <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
                      <AlertCircle size={14} />
                      {fieldErrors.phone}
                    </p>
                  )}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">
                  Пароль *
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className={`w-full bg-gray-700 border ${fieldErrors.password ? 'border-red-500' : 'border-gray-600'} rounded-lg pl-12 pr-12 py-3 text-white
                             placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent`}
                    placeholder="Введите пароль"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-300"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                {fieldErrors.password && (
                  <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
                    <AlertCircle size={14} />
                    {fieldErrors.password}
                  </p>
                )}
              </div>

              {success && (
                <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="text-green-400 flex-shrink-0" size={20} />
                    <span className="text-green-200 text-sm">{success}</span>
                  </div>
                </div>
              )}

              {error && (
                <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-4">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="text-red-400 flex-shrink-0" size={20} />
                    <span className="text-red-200 text-sm">{error}</span>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 
                         disabled:from-gray-600 disabled:to-gray-600 text-white py-3 rounded-lg font-semibold 
                         transition-all duration-300 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    {isLogin ? 'Вход...' : 'Регистрация...'}
                  </>
                ) : (
                  <>
                    {isLogin ? <LogIn size={20} /> : <UserPlus size={20} />}
                    {isLogin ? 'Войти' : 'Зарегистрироваться'}
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-gray-700 text-center">
              <p className="text-gray-400 mb-4">
                {isLogin 
                  ? 'Еще нет аккаунта?' 
                  : 'Уже есть аккаунт?'
                }
              </p>
              <button
                onClick={toggleMode}
                className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors"
              >
                {isLogin ? 'Создать аккаунт' : 'Войти в существующий'}
              </button>
            </div>

            {!isLogin && (
              <div className="mt-6 pt-6 border-t border-gray-700">
                <h4 className="font-semibold mb-3 text-cyan-400">Преимущества регистрации:</h4>
                <ul className="text-sm text-gray-300 space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
                    100 бонусных баллов при регистрации
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
                    Накопительная система скидок
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
                    История бронирований
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
                    Уведомления о турнирах и акциях
                  </li>
                </ul>
              </div>
            )}
          </div>

          <div className="text-center mt-6">
            <button
              onClick={() => navigate('home')}
              className="text-gray-400 hover:text-cyan-400 transition-colors"
            >
              ← Вернуться на главную
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;