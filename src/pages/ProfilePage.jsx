// pages/ProfilePage.js - ПОЛНАЯ ВЕРСИЯ С РЕДАКТИРОВАНИЕМ
import React, { useState } from 'react';
import { 
  User, Calendar, Star, Clock, CreditCard, Settings, Gift,
  CheckCircle, XCircle, Eye, Save, X, Edit, Mail, Phone
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const ProfilePage = () => {
  const { user, bookings, navigate, updateUser, cancelBooking } = useApp();
  const [activeTab, setActiveTab] = useState('overview');
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editData, setEditData] = useState({
    email: user?.email || '',
    phone: user?.phone || ''
  });
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    smsNotifications: true,
    promoNotifications: true
  });

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <User size={40} className="text-white" />
            </div>
            <h2 className="text-2xl font-bold mb-4 text-red-400">Доступ запрещен</h2>
            <p className="text-gray-300 mb-8">
              Для просмотра профиля необходимо войти в систему
            </p>
            <button 
              onClick={() => navigate('login')}
              className="bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors"
            >
              Войти в систему
            </button>
          </div>
        </div>
      </div>
    );
  }

  const userBookings = bookings.filter(booking => booking.userId === user.id);
  const completedBookings = userBookings.filter(booking => booking.status === 'completed');
  const totalSpent = completedBookings.reduce((sum, booking) => sum + booking.totalPrice, 0);

  const tabs = [
    { id: 'overview', name: 'Обзор', icon: User },
    { id: 'bookings', name: 'Бронирования', icon: Calendar },
    { id: 'bonuses', name: 'Бонусы', icon: Gift },
    { id: 'settings', name: 'Настройки', icon: Settings }
  ];

  const getStatusBadge = (status) => {
    const badges = {
      'pending': { bg: 'bg-yellow-600', text: 'Ожидает', icon: Clock },
      'confirmed': { bg: 'bg-blue-600', text: 'Подтверждено', icon: CheckCircle },
      'completed': { bg: 'bg-green-600', text: 'Завершено', icon: CheckCircle },
      'cancelled': { bg: 'bg-red-600', text: 'Отменено', icon: XCircle }
    };
    return badges[status] || { bg: 'bg-gray-600', text: 'Неизвестно', icon: Clock };
  };

  const getBonusLevel = (points) => {
    if (points >= 1000) return { level: 'Platinum', color: 'text-purple-400', next: null };
    if (points >= 500) return { level: 'Gold', color: 'text-yellow-400', next: 1000 };
    if (points >= 200) return { level: 'Silver', color: 'text-gray-400', next: 500 };
    return { level: 'Bronze', color: 'text-amber-600', next: 200 };
  };

  const bonusLevel = getBonusLevel(user.bonusPoints);

  // Обработка редактирования профиля
  const handleEditChange = (e) => {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value
    });
  };

  const handleSaveProfile = async () => {
    setIsSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      await updateUser({
        ...user,
        email: editData.email,
        phone: editData.phone
      });
      setIsEditing(false);
      alert('Профиль успешно обновлен!');
    } catch (error) {
      alert('Ошибка при сохранении: ' + error.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancelEdit = () => {
    setEditData({
      email: user.email,
      phone: user.phone
    });
    setIsEditing(false);
  };

  // Обработка отмены бронирования
  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Вы уверены, что хотите отменить это бронирование?')) return;
    
    try {
      await cancelBooking(bookingId);
      alert('Бронирование успешно отменено');
    } catch (error) {
      alert('Ошибка при отмене: ' + error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white py-8">
      <div className="container mx-auto px-4">
        {/* Profile Header */}
        <div className="bg-gradient-to-r from-cyan-900 to-blue-900 rounded-xl p-8 mb-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-24 h-24 bg-gradient-to-br from-cyan-400 to-blue-400 rounded-full 
                          flex items-center justify-center text-gray-900 text-3xl font-bold">
              {user.username.charAt(0).toUpperCase()}
            </div>
            <div className="text-center md:text-left flex-1">
              <h1 className="text-3xl font-bold mb-2">{user.username}</h1>
              <p className="text-cyan-200 mb-2">{user.email}</p>
              <div className="flex flex-col sm:flex-row gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Star className={bonusLevel.color} size={16} />
                  <span>Статус: <span className={bonusLevel.color + ' font-semibold'}>{bonusLevel.level}</span></span>
                </div>
                <div className="flex items-center gap-2">
                  <Gift className="text-cyan-400" size={16} />
                  <span>Бонусы: <span className="text-cyan-400 font-semibold">{user.bonusPoints}</span></span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="text-cyan-400" size={16} />
                  <span>Член с: {new Date(user.registrationDate || Date.now()).toLocaleDateString('ru-RU')}</span>
                </div>
              </div>
            </div>
            {user.role === 'admin' && (
              <div className="bg-red-600 px-4 py-2 rounded-lg">
                <span className="font-semibold">Администратор</span>
              </div>
            )}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <Calendar className="text-cyan-400" size={24} />
              <span className="text-2xl font-bold text-cyan-400">{userBookings.length}</span>
            </div>
            <p className="text-gray-400">Всего бронирований</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <CheckCircle className="text-green-400" size={24} />
              <span className="text-2xl font-bold text-green-400">{completedBookings.length}</span>
            </div>
            <p className="text-gray-400">Завершенных сеансов</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <CreditCard className="text-purple-400" size={24} />
              <span className="text-2xl font-bold text-purple-400">{totalSpent}₽</span>
            </div>
            <p className="text-gray-400">Потрачено всего</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <Gift className="text-yellow-400" size={24} />
              <span className="text-2xl font-bold text-yellow-400">{user.bonusPoints}</span>
            </div>
            <p className="text-gray-400">Бонусных баллов</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-700">
            <nav className="flex space-x-8 overflow-x-auto">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-2 border-b-2 font-medium text-sm whitespace-nowrap flex items-center gap-2 ${
                    activeTab === tab.id
                      ? 'border-cyan-400 text-cyan-400'
                      : 'border-transparent text-gray-400 hover:text-gray-300'
                  }`}
                >
                  <tab.icon size={16} />
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <div>
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <h3 className="text-xl font-bold mb-4">Последняя активность</h3>
                {userBookings.length > 0 ? (
                  <div className="space-y-4">
                    {userBookings.slice(-3).reverse().map(booking => {
                      const badge = getStatusBadge(booking.status);
                      return (
                        <div key={booking.id} className="flex items-center justify-between p-4 bg-gray-900 rounded-lg">
                          <div>
                            <h4 className="font-semibold">{booking.computerName}</h4>
                            <p className="text-sm text-gray-400">
                              {new Date(booking.date).toLocaleDateString('ru-RU')} в {booking.startTime}
                            </p>
                          </div>
                          <div className="text-right">
                            <div className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-semibold ${badge.bg}`}>
                              <badge.icon size={12} />
                              {badge.text}
                            </div>
                            <p className="text-sm text-cyan-400 mt-1">{booking.totalPrice}₽</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-400">
                    <Calendar size={48} className="mx-auto mb-4 opacity-50" />
                    <p>У вас пока нет бронирований</p>
                    <button 
                      onClick={() => navigate('booking')}
                      className="mt-4 bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-2 rounded-lg transition-colors"
                    >
                      Создать бронирование
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'bookings' && (
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold">Мои бронирования</h3>
                <button 
                  onClick={() => navigate('booking')}
                  className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  Новое бронирование
                </button>
              </div>
              
              {userBookings.length > 0 ? (
                <div className="space-y-4">
                  {userBookings.map(booking => {
                    const badge = getStatusBadge(booking.status);
                    return (
                      <div key={booking.id} className="bg-gray-900 rounded-lg p-6">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h4 className="font-bold text-lg">{booking.computerName}</h4>
                              <div className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-semibold ${badge.bg}`}>
                                <badge.icon size={12} />
                                {badge.text}
                              </div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm text-gray-400">
                              <div>📅 {new Date(booking.date).toLocaleDateString('ru-RU')}</div>
                              <div>⏰ {booking.startTime} ({booking.duration}ч)</div>
                              <div>💰 {booking.totalPrice}₽</div>
                            </div>
                            <div className="text-xs text-gray-500 mt-2">
                              ID: #{booking.id} • Создано: {new Date(booking.createdAt).toLocaleDateString('ru-RU')}
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <button className="flex items-center gap-1 px-3 py-1 bg-gray-700 hover:bg-gray-600 rounded text-sm transition-colors">
                              <Eye size={14} />
                              Подробнее
                            </button>
                            {booking.status === 'confirmed' && (
                              <button 
                                onClick={() => handleCancelBooking(booking.id)}
                                className="px-3 py-1 bg-red-600 hover:bg-red-700 rounded text-sm transition-colors"
                              >
                                Отменить
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-12 text-gray-400">
                  <Calendar size={64} className="mx-auto mb-4 opacity-50" />
                  <h4 className="text-lg font-semibold mb-2">Нет бронирований</h4>
                  <p className="mb-6">Вы еще не создавали бронирований в нашем клубе</p>
                  <button 
                    onClick={() => navigate('booking')}
                    className="bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-3 rounded-lg transition-colors"
                  >
                    Создать первое бронирование
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'bonuses' && (
            <div className="space-y-6">
              {/* Bonus Progress */}
              <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <h3 className="text-xl font-bold mb-4">Бонусная программа</h3>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className={`text-2xl font-bold ${bonusLevel.color}`}>{bonusLevel.level}</h4>
                    <p className="text-gray-400">Текущий статус</p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-cyan-400">{user.bonusPoints}</div>
                    <p className="text-gray-400">Баллов на счету</p>
                  </div>
                </div>
                
                {bonusLevel.next && (
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Прогресс до следующего уровня</span>
                      <span>{user.bonusPoints} / {bonusLevel.next}</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-cyan-400 to-blue-400 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${(user.bonusPoints / bonusLevel.next) * 100}%` }}
                      ></div>
                    </div>
                    <p className="text-sm text-gray-400 mt-2">
                      До следующего уровня: {bonusLevel.next - user.bonusPoints} баллов
                    </p>
                  </div>
                )}
              </div>

              {/* How to earn */}
              <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <h3 className="text-xl font-bold mb-4">Как получать бонусы</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-gray-900 p-4 rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                        <Calendar size={16} />
                      </div>
                      <h4 className="font-semibold">За игровое время</h4>
                    </div>
                    <p className="text-sm text-gray-400">1 балл за каждые 10₽ потраченных</p>
                  </div>
                  
                  <div className="bg-gray-900 p-4 rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                        <User size={16} />
                      </div>
                      <h4 className="font-semibold">За регистрацию</h4>
                    </div>
                    <p className="text-sm text-gray-400">100 баллов при создании аккаунта</p>
                  </div>
                  
                  <div className="bg-gray-900 p-4 rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                        <Gift size={16} />
                      </div>
                      <h4 className="font-semibold">Спецпредложения</h4>
                    </div>
                    <p className="text-sm text-gray-400">Бонусы в дни рождения и акции</p>
                  </div>
                  
                  <div className="bg-gray-900 p-4 rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 bg-yellow-600 rounded-full flex items-center justify-center">
                        <Star size={16} />
                      </div>
                      <h4 className="font-semibold">За отзывы</h4>
                    </div>
                    <p className="text-sm text-gray-400">50 баллов за честный отзыв</p>
                  </div>
                </div>
              </div>

              {/* Level Benefits */}
              <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <h3 className="text-xl font-bold mb-4">Преимущества уровней</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-900 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-amber-600 rounded-full"></div>
                      <span className="font-semibold text-amber-600">Bronze (0-199)</span>
                    </div>
                    <span className="text-sm text-gray-400">Базовые возможности</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gray-900 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                      <span className="font-semibold text-gray-400">Silver (200-499)</span>
                    </div>
                    <span className="text-sm text-gray-400">Скидка 5% на все услуги</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gray-900 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                      <span className="font-semibold text-yellow-400">Gold (500-999)</span>
                    </div>
                    <span className="text-sm text-gray-400">Скидка 10% + приоритет брони</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gray-900 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-purple-400 rounded-full"></div>
                      <span className="font-semibold text-purple-400">Platinum (1000+)</span>
                    </div>
                    <span className="text-sm text-gray-400">Скидка 15% + VIP обслуживание</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold">Настройки профиля</h3>
                {!isEditing && (
                  <button 
                    onClick={() => setIsEditing(true)}
                    className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-700 px-4 py-2 rounded-lg transition-colors"
                  >
                    <Edit size={16} />
                    Редактировать
                  </button>
                )}
              </div>

              <div className="space-y-6">
                {/* Personal Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Имя пользователя</label>
                    <input 
                      type="text" 
                      value={user.username}
                      disabled
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-gray-400 cursor-not-allowed"
                    />
                    <p className="text-xs text-gray-500 mt-1">Имя пользователя нельзя изменить</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                      <input 
                        type="email" 
                        name="email"
                        value={isEditing ? editData.email : user.email}
                        onChange={handleEditChange}
                        disabled={!isEditing}
                        className={`w-full bg-gray-700 border border-gray-600 rounded-lg pl-12 pr-4 py-3 text-white
                                 ${!isEditing ? 'cursor-not-allowed' : 'focus:ring-2 focus:ring-cyan-500 focus:border-transparent'}`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Телефон</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                      <input 
                        type="tel" 
                        name="phone"
                        value={isEditing ? editData.phone : user.phone}
                        onChange={handleEditChange}
                        disabled={!isEditing}
                        className={`w-full bg-gray-700 border border-gray-600 rounded-lg pl-12 pr-4 py-3 text-white
                                 ${!isEditing ? 'cursor-not-allowed' : 'focus:ring-2 focus:ring-cyan-500 focus:border-transparent'}`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Дата регистрации</label>
                    <input 
                      type="text" 
                      value={new Date(user.registrationDate || Date.now()).toLocaleDateString('ru-RU')}
                      disabled
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-gray-400 cursor-not-allowed"
                    />
                  </div>
                </div>

                {/* Notifications */}
                <div className="border-t border-gray-700 pt-6">
                  <h4 className="font-semibold mb-4">Уведомления</h4>
                  <div className="space-y-3">
                    <label className="flex items-center">
                      <input 
                        type="checkbox" 
                        checked={notifications.emailNotifications}
                        onChange={(e) => setNotifications({...notifications, emailNotifications: e.target.checked})}
                        className="mr-3" 
                      />
                      <span>Email уведомления о бронированиях</span>
                    </label>
                    <label className="flex items-center">
                      <input 
                        type="checkbox" 
                        checked={notifications.smsNotifications}
                        onChange={(e) => setNotifications({...notifications, smsNotifications: e.target.checked})}
                        className="mr-3" 
                      />
                      <span>SMS напоминания</span>
                    </label>
                    <label className="flex items-center">
                      <input 
                        type="checkbox" 
                        checked={notifications.promoNotifications}
                        onChange={(e) => setNotifications({...notifications, promoNotifications: e.target.checked})}
                        className="mr-3" 
                      />
                      <span>Уведомления о турнирах и акциях</span>
                    </label>
                  </div>
                </div>

                {/* Action Buttons */}
                {isEditing && (
                  <div className="flex gap-4 pt-6 border-t border-gray-700">
                    <button 
                      onClick={handleSaveProfile}
                      disabled={isSaving}
                      className="flex items-center gap-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white px-6 py-2 rounded-lg transition-colors"
                    >
                      {isSaving ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          Сохранение...
                        </>
                      ) : (
                        <>
                          <Save size={16} />
                          Сохранить изменения
                        </>
                      )}
                    </button>
                    <button 
                      onClick={handleCancelEdit}
                      disabled={isSaving}
                      className="flex items-center gap-2 border border-gray-600 text-gray-300 hover:border-gray-500 px-6 py-2 rounded-lg transition-colors"
                    >
                      <X size={16} />
                      Отменить
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;