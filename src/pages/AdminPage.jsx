import React, { useState } from 'react';
import { 
  BarChart3, 
  Users, 
  Monitor, 
  Calendar, 
  Settings,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  XCircle,
  Clock,
  DollarSign,
  Eye,
  Edit,
  Trash2
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const AdminPage = () => {
  const { user, bookings, users, computers, navigate } = useApp();
  const [activeTab, setActiveTab] = useState('dashboard');

  // Проверка прав доступа
  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertCircle size={40} className="text-white" />
            </div>
            <h2 className="text-2xl font-bold mb-4 text-red-400">Доступ запрещен</h2>
            <p className="text-gray-300 mb-8">
              У вас нет прав для доступа к административной панели
            </p>
            <button 
              onClick={() => navigate('home')}
              className="bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors"
            >
              Вернуться на главную
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Статистика
  const totalBookings = bookings.length;
  const totalRevenue = bookings.reduce((sum, booking) => sum + (booking.totalPrice || 0), 0);
  const totalUsers = users.length;
  const activeComputers = computers.filter(c => c.status === 'available').length;
  const occupiedComputers = computers.filter(c => c.status === 'occupied').length;

  const todayBookings = bookings.filter(booking => {
    const bookingDate = new Date(booking.date);
    const today = new Date();
    return bookingDate.toDateString() === today.toDateString();
  });

  const tabs = [
    { id: 'dashboard', name: 'Панель управления', icon: BarChart3 },
    { id: 'bookings', name: 'Бронирования', icon: Calendar },
    { id: 'users', name: 'Пользователи', icon: Users },
    { id: 'computers', name: 'Компьютеры', icon: Monitor },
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

  return (
    <div className="min-h-screen bg-gray-900 text-white py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4 text-red-400">Административная панель</h1>
          <p className="text-gray-400 text-lg">
            Добро пожаловать, {user.username}! Здесь вы можете управлять клубом.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <Calendar className="text-blue-400" size={24} />
              <span className="text-2xl font-bold text-blue-400">{totalBookings}</span>
            </div>
            <p className="text-gray-400">Всего бронирований</p>
            <p className="text-xs text-green-400 mt-1">+{todayBookings.length} сегодня</p>
          </div>

          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <DollarSign className="text-green-400" size={24} />
              <span className="text-2xl font-bold text-green-400">{totalRevenue.toLocaleString()}₽</span>
            </div>
            <p className="text-gray-400">Общая выручка</p>
            <p className="text-xs text-green-400 mt-1">За все время</p>
          </div>

          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <Users className="text-purple-400" size={24} />
              <span className="text-2xl font-bold text-purple-400">{totalUsers}</span>
            </div>
            <p className="text-gray-400">Зарегистрированных пользователей</p>
          </div>

          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <Monitor className="text-cyan-400" size={24} />
              <span className="text-2xl font-bold text-cyan-400">{activeComputers}/{computers.length}</span>
            </div>
            <p className="text-gray-400">Доступных компьютеров</p>
            <p className="text-xs text-red-400 mt-1">{occupiedComputers} занято</p>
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
                      ? 'border-red-400 text-red-400'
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
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              {/* Recent Activity */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                  <h3 className="text-xl font-bold mb-4">Последние бронирования</h3>
                  {bookings.length > 0 ? (
                    <div className="space-y-3">
                      {bookings.slice(-5).reverse().map(booking => {
                        const badge = getStatusBadge(booking.status);
                        const user = users.find(u => u.id === booking.userId) || { username: 'Гость' };
                        return (
                          <div key={booking.id} className="flex items-center justify-between p-3 bg-gray-900 rounded-lg">
                            <div>
                              <p className="font-semibold">{booking.computerName}</p>
                              <p className="text-sm text-gray-400">{user.username} • {booking.totalPrice}₽</p>
                            </div>
                            <div className={`px-2 py-1 rounded text-xs font-semibold ${badge.bg}`}>
                              {badge.text}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="text-gray-400 text-center py-8">Нет бронирований</p>
                  )}
                </div>

                <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                  <h3 className="text-xl font-bold mb-4">Статус компьютеров</h3>
                  <div className="space-y-3">
                    {computers.map(computer => (
                      <div key={computer.id} className="flex items-center justify-between p-3 bg-gray-900 rounded-lg">
                        <div>
                          <p className="font-semibold">{computer.name}</p>
                          <p className="text-sm text-gray-400">{computer.category.toUpperCase()}</p>
                        </div>
                        <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          computer.status === 'available' ? 'bg-green-600' :
                          computer.status === 'occupied' ? 'bg-red-600' : 'bg-yellow-600 text-black'
                        }`}>
                          {computer.status === 'available' ? 'Свободно' :
                           computer.status === 'occupied' ? 'Занято' : 'Обслуживание'}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Charts placeholder */}
              <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <h3 className="text-xl font-bold mb-4">Аналитика</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-400 mb-2">
                      {Math.round((totalRevenue / totalBookings) || 0)}₽
                    </div>
                    <p className="text-gray-400">Средний чек</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-400 mb-2">
                      {Math.round(((activeComputers / computers.length) * 100) || 0)}%
                    </div>
                    <p className="text-gray-400">Загрузка</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-400 mb-2">
                      {todayBookings.length}
                    </div>
                    <p className="text-gray-400">Сегодня</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'bookings' && (
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold">Управление бронированиями</h3>
                <div className="flex gap-2">
                  <select className="bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-sm">
                    <option value="">Все статусы</option>
                    <option value="pending">Ожидающие</option>
                    <option value="confirmed">Подтвержденные</option>
                    <option value="completed">Завершенные</option>
                    <option value="cancelled">Отмененные</option>
                  </select>
                </div>
              </div>

              {bookings.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-700">
                        <th className="text-left py-3 px-2">ID</th>
                        <th className="text-left py-3 px-2">Пользователь</th>
                        <th className="text-left py-3 px-2">Компьютер</th>
                        <th className="text-left py-3 px-2">Дата/Время</th>
                        <th className="text-left py-3 px-2">Сумма</th>
                        <th className="text-left py-3 px-2">Статус</th>
                        <th className="text-left py-3 px-2">Действия</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bookings.map(booking => {
                        const badge = getStatusBadge(booking.status);
                        const bookingUser = users.find(u => u.id === booking.userId) || { username: 'Гость' };
                        
                        return (
                          <tr key={booking.id} className="border-b border-gray-700 hover:bg-gray-750">
                            <td className="py-3 px-2">#{booking.id}</td>
                            <td className="py-3 px-2">{bookingUser.username}</td>
                            <td className="py-3 px-2">{booking.computerName}</td>
                            <td className="py-3 px-2">
                              <div className="text-sm">
                                <div>{new Date(booking.date).toLocaleDateString('ru-RU')}</div>
                                <div className="text-gray-400">{booking.startTime} ({booking.duration}ч)</div>
                              </div>
                            </td>
                            <td className="py-3 px-2 font-bold text-green-400">{booking.totalPrice}₽</td>
                            <td className="py-3 px-2">
                              <div className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-semibold ${badge.bg}`}>
                                <badge.icon size={12} />
                                {badge.text}
                              </div>
                            </td>
                            <td className="py-3 px-2">
                              <div className="flex gap-1">
                                <button className="p-1 bg-gray-700 hover:bg-gray-600 rounded" title="Просмотр">
                                  <Eye size={14} />
                                </button>
                                <button className="p-1 bg-blue-600 hover:bg-blue-700 rounded" title="Редактировать">
                                  <Edit size={14} />
                                </button>
                                <button className="p-1 bg-red-600 hover:bg-red-700 rounded" title="Удалить">
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-12 text-gray-400">
                  <Calendar size={64} className="mx-auto mb-4 opacity-50" />
                  <p>Нет бронирований</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'users' && (
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold">Управление пользователями</h3>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Поиск пользователей..."
                    className="bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-sm"
                  />
                </div>
              </div>

              {users.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-700">
                        <th className="text-left py-3 px-2">ID</th>
                        <th className="text-left py-3 px-2">Пользователь</th>
                        <th className="text-left py-3 px-2">Email</th>
                        <th className="text-left py-3 px-2">Телефон</th>
                        <th className="text-left py-3 px-2">Бонусы</th>
                        <th className="text-left py-3 px-2">Регистрация</th>
                        <th className="text-left py-3 px-2">Действия</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map(user => (
                        <tr key={user.id} className="border-b border-gray-700 hover:bg-gray-750">
                          <td className="py-3 px-2">#{user.id}</td>
                          <td className="py-3 px-2">
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-400 rounded-full 
                                            flex items-center justify-center text-gray-900 text-sm font-bold">
                                {user.username.charAt(0).toUpperCase()}
                              </div>
                              <span>{user.username}</span>
                            </div>
                          </td>
                          <td className="py-3 px-2 text-gray-400">{user.email || 'Не указан'}</td>
                          <td className="py-3 px-2 text-gray-400">{user.phone || 'Не указан'}</td>
                          <td className="py-3 px-2 font-bold text-yellow-400">{user.bonusPoints || 0}</td>
                          <td className="py-3 px-2 text-gray-400">
                            {user.registrationDate 
                              ? new Date(user.registrationDate).toLocaleDateString('ru-RU')
                              : 'Неизвестно'
                            }
                          </td>
                          <td className="py-3 px-2">
                            <div className="flex gap-1">
                              <button className="p-1 bg-gray-700 hover:bg-gray-600 rounded" title="Просмотр">
                                <Eye size={14} />
                              </button>
                              <button className="p-1 bg-blue-600 hover:bg-blue-700 rounded" title="Редактировать">
                                <Edit size={14} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-12 text-gray-400">
                  <Users size={64} className="mx-auto mb-4 opacity-50" />
                  <p>Нет зарегистрированных пользователей</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'computers' && (
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold">Управление компьютерами</h3>
                <button className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded-lg transition-colors">
                  Добавить компьютер
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {computers.map(computer => (
                  <div key={computer.id} className="bg-gray-900 rounded-lg p-6 border border-gray-700">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-bold text-lg">{computer.name}</h4>
                      <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        computer.status === 'available' ? 'bg-green-600' :
                        computer.status === 'occupied' ? 'bg-red-600' : 'bg-yellow-600 text-black'
                      }`}>
                        {computer.status === 'available' ? 'Свободно' :
                         computer.status === 'occupied' ? 'Занято' : 'Обслуживание'}
                      </div>
                    </div>
                    
                    <div className="space-y-2 text-sm mb-4">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Категория:</span>
                        <span className="capitalize">{computer.category}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">CPU:</span>
                        <span>{computer.specifications.cpu}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">GPU:</span>
                        <span>{computer.specifications.gpu}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">RAM:</span>
                        <span>{computer.specifications.ram}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Цена:</span>
                        <span className="font-bold text-cyan-400">{computer.pricePerHour}₽/ч</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-2 rounded text-sm transition-colors">
                        Редактировать
                      </button>
                      <button className="px-4 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded text-sm transition-colors">
                        {computer.status === 'available' ? 'Занять' : 'Освободить'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6">
              <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <h3 className="text-xl font-bold mb-4">Настройки клуба</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Название клуба</label>
                      <input 
                        type="text" 
                        defaultValue="CyberClub"
                        className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Телефон</label>
                      <input 
                        type="text" 
                        defaultValue="+7 (999) 123-45-67"
                        className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Email</label>
                      <input 
                        type="email" 
                        defaultValue="info@cyberclub.com"
                        className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Адрес</label>
                      <input 
                        type="text" 
                        defaultValue="ул. Геймерская, 42"
                        className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <h3 className="text-xl font-bold mb-4">Тарифы и цены</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Стандартные ПК (₽/час)</label>
                      <input 
                        type="number" 
                        defaultValue="180"
                        className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Премиум ПК (₽/час)</label>
                      <input 
                        type="number" 
                        defaultValue="280"
                        className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">VIP ПК (₽/час)</label>
                      <input 
                        type="number" 
                        defaultValue="500"
                        className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
                  Сохранить настройки
                </button>
                <button className="border border-gray-600 text-gray-300 hover:border-gray-500 px-8 py-3 rounded-lg transition-colors">
                  Отменить
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPage;