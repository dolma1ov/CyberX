import React, { useState } from 'react';
import { 
  BarChart3, Users, Monitor, Calendar, Settings, TrendingUp, DollarSign, 
  AlertCircle, CheckCircle, XCircle, Clock, Eye, Edit, Trash2, Save, X,
  Plus
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const AdminPage = () => {
  const { user, bookings, users, computers, navigate, updateUser, deleteBooking, deleteUser } = useApp();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [editingUser, setEditingUser] = useState(null);
  const [editUserData, setEditUserData] = useState({});

  const [localComputers, setLocalComputers] = useState(() => {
    const saved = localStorage.getItem('cyberclub_computers');
    return saved ? JSON.parse(saved) : computers;
  });

  const [showAddComputerModal, setShowAddComputerModal] = useState(false);
  const [showEditComputerModal, setShowEditComputerModal] = useState(false);
  const [editingComputer, setEditingComputer] = useState(null);

  const [newComputer, setNewComputer] = useState({
    name: '',
    category: 'standard',
    cpu: '',
    gpu: '',
    ram: '',
    monitor: '',
    pricePerHour: 200,
    status: 'available'
  });

  const cpuOptions = [
    'Intel i5-11400F',
    'Intel i7-11700K',
    'Intel i7-12700K',
    'Intel i9-12900K',
    'Intel i9-13900K',
    'AMD Ryzen 5 5600X',
    'AMD Ryzen 7 5800X',
    'AMD Ryzen 9 5900X',
    'AMD Ryzen 9 7950X'
  ];

  const gpuOptions = [
    'RTX 3060',
    'RTX 3060 Ti',
    'RTX 3070',
    'RTX 3070 Ti',
    'RTX 3080',
    'RTX 4070',
    'RTX 4070 Ti',
    'RTX 4080',
    'RTX 4090'
  ];

  const ramOptions = [
    '8GB DDR4',
    '16GB DDR4',
    '32GB DDR4',
    '64GB DDR4',
    '16GB DDR5',
    '32GB DDR5',
    '64GB DDR5'
  ];

  const monitorOptions = [
    '24" 60Hz',
    '24" 144Hz',
    '27" 144Hz',
    '27" 165Hz',
    '27" 240Hz',
    '32" 144Hz',
    '32" 240Hz'
  ];

  const categoryImages = {
    standard: '/api/placeholder/300/200?text=Standard',
    premium: '/api/placeholder/300/200?text=Premium',
    vip: '/api/placeholder/300/200?text=VIP'
  };

  const defaultPrices = {
    standard: 200,
    premium: 300,
    vip: 500
  };

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertCircle size={40} className="text-white" />
            </div>
            <h2 className="text-2xl font-bold mb-4 text-red-400">Доступ запрещен</h2>
            <p className="text-gray-300 mb-8">У вас нет прав для доступа к административной панели</p>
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

  const totalBookings = bookings.length;
  const totalRevenue = bookings.reduce((sum, booking) => sum + (booking.totalPrice || 0), 0);
  const totalUsers = users.length;
  const activeComputers = localComputers.filter(c => c.status === 'available').length;
  const occupiedComputers = localComputers.filter(c => c.status === 'occupied').length;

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


  const handleAddComputer = () => {
    setNewComputer({
      name: `Gaming Station #${localComputers.length + 1}`,
      category: 'standard',
      cpu: cpuOptions[0],
      gpu: gpuOptions[0],
      ram: ramOptions[1],
      monitor: monitorOptions[2],
      pricePerHour: defaultPrices.standard,
      status: 'available'
    });
    setShowAddComputerModal(true);
  };

  const handleCategoryChange = (category) => {
    setNewComputer({
      ...newComputer,
      category,
      pricePerHour: defaultPrices[category]
    });
  };

  const handleSaveNewComputer = () => {
    const computerToAdd = {
      id: Date.now(),
      name: newComputer.name,
      category: newComputer.category,
      specifications: {
        cpu: newComputer.cpu,
        gpu: newComputer.gpu,
        ram: newComputer.ram,
        monitor: newComputer.monitor
      },
      pricePerHour: newComputer.pricePerHour,
      status: newComputer.status,
      image: categoryImages[newComputer.category]
    };

    const updated = [...localComputers, computerToAdd];
    setLocalComputers(updated);
    localStorage.setItem('cyberclub_computers', JSON.stringify(updated));
    setShowAddComputerModal(false);
    alert('Компьютер успешно добавлен!');
  };

  const handleEditComputer = (computer) => {
    setEditingComputer(computer);
    setNewComputer({
      name: computer.name,
      category: computer.category,
      cpu: computer.specifications.cpu,
      gpu: computer.specifications.gpu,
      ram: computer.specifications.ram,
      monitor: computer.specifications.monitor,
      pricePerHour: computer.pricePerHour,
      status: computer.status
    });
    setShowEditComputerModal(true);
  };

  const handleUpdateComputer = () => {
    const updated = localComputers.map(comp => {
      if (comp.id === editingComputer.id) {
        return {
          ...comp,
          name: newComputer.name,
          category: newComputer.category,
          specifications: {
            cpu: newComputer.cpu,
            gpu: newComputer.gpu,
            ram: newComputer.ram,
            monitor: newComputer.monitor
          },
          pricePerHour: newComputer.pricePerHour,
          status: newComputer.status,
          image: categoryImages[newComputer.category]
        };
      }
      return comp;
    });

    setLocalComputers(updated);
    localStorage.setItem('cyberclub_computers', JSON.stringify(updated));
    setShowEditComputerModal(false);
    setEditingComputer(null);
    alert('Компьютер успешно обновлен!');
  };

  const handleDeleteComputer = (computerId) => {
    if (!window.confirm('Вы уверены, что хотите удалить этот компьютер?')) return;

    const updated = localComputers.filter(comp => comp.id !== computerId);
    setLocalComputers(updated);
    localStorage.setItem('cyberclub_computers', JSON.stringify(updated));
    alert('Компьютер удален');
  };

  const handleToggleComputerStatus = (computerId) => {
    const updated = localComputers.map(comp => {
      if (comp.id === computerId) {
        let newStatus;
        if (comp.status === 'available') newStatus = 'occupied';
        else if (comp.status === 'occupied') newStatus = 'maintenance';
        else newStatus = 'available';
        
        return { ...comp, status: newStatus };
      }
      return comp;
    });

    setLocalComputers(updated);
    localStorage.setItem('cyberclub_computers', JSON.stringify(updated));
  };

  const handleSetMaintenance = (computerId) => {
    const updated = localComputers.map(comp => {
      if (comp.id === computerId) {
        return { ...comp, status: 'maintenance' };
      }
      return comp;
    });

    setLocalComputers(updated);
    localStorage.setItem('cyberclub_computers', JSON.stringify(updated));
    alert('Компьютер отправлен на техническое обслуживание');
  };

  // ========== МОДАЛЬНОЕ ОКНО ДОБАВЛЕНИЯ/РЕДАКТИРОВАНИЯ ==========

  const ComputerModal = ({ isEdit = false }) => {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
        <div className="bg-gray-800 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6 border-b border-gray-700">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-cyan-400">
                {isEdit ? 'Редактировать компьютер' : 'Добавить новый компьютер'}
              </h2>
              <button 
                onClick={() => {
                  if (isEdit) {
                    setShowEditComputerModal(false);
                    setEditingComputer(null);
                  } else {
                    setShowAddComputerModal(false);
                  }
                }}
                className="text-gray-400 hover:text-white"
              >
                <X size={24} />
              </button>
            </div>
          </div>

          <div className="p-6 space-y-6">
            {/* Название */}
            <div>
              <label className="block text-sm font-medium mb-2">Название компьютера</label>
              <input 
                type="text"
                value={newComputer.name}
                onChange={(e) => setNewComputer({...newComputer, name: e.target.value})}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3"
                placeholder="Gaming Station #1"
              />
            </div>

            {/* Категория */}
            <div>
              <label className="block text-sm font-medium mb-2">Категория</label>
              <div className="grid grid-cols-3 gap-4">
                <button
                  type="button"
                  onClick={() => handleCategoryChange('standard')}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    newComputer.category === 'standard' 
                      ? 'border-blue-500 bg-blue-900/30' 
                      : 'border-gray-600 hover:border-gray-500'
                  }`}
                >
                  <div className="text-center">
                    <div className="text-2xl mb-2">💻</div>
                    <div className="font-semibold">Standard</div>
                    <div className="text-sm text-gray-400">180-200₽/час</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleCategoryChange('premium')}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    newComputer.category === 'premium' 
                      ? 'border-purple-500 bg-purple-900/30' 
                      : 'border-gray-600 hover:border-gray-500'
                  }`}
                >
                  <div className="text-center">
                    <div className="text-2xl mb-2">⭐</div>
                    <div className="font-semibold">Premium</div>
                    <div className="text-sm text-gray-400">250-300₽/час</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleCategoryChange('vip')}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    newComputer.category === 'vip' 
                      ? 'border-yellow-500 bg-yellow-900/30' 
                      : 'border-gray-600 hover:border-gray-500'
                  }`}
                >
                  <div className="text-center">
                    <div className="text-2xl mb-2">👑</div>
                    <div className="font-semibold">VIP</div>
                    <div className="text-sm text-gray-400">450-500₽/час</div>
                  </div>
                </button>
              </div>
            </div>

            {/* Процессор */}
            <div>
              <label className="block text-sm font-medium mb-2">Процессор (CPU)</label>
              <select
                value={newComputer.cpu}
                onChange={(e) => setNewComputer({...newComputer, cpu: e.target.value})}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3"
              >
                {cpuOptions.map(cpu => (
                  <option key={cpu} value={cpu}>{cpu}</option>
                ))}
              </select>
            </div>

            {/* Видеокарта */}
            <div>
              <label className="block text-sm font-medium mb-2">Видеокарта (GPU)</label>
              <select
                value={newComputer.gpu}
                onChange={(e) => setNewComputer({...newComputer, gpu: e.target.value})}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3"
              >
                {gpuOptions.map(gpu => (
                  <option key={gpu} value={gpu}>{gpu}</option>
                ))}
              </select>
            </div>

            {/* Оперативная память */}
            <div>
              <label className="block text-sm font-medium mb-2">Оперативная память (RAM)</label>
              <select
                value={newComputer.ram}
                onChange={(e) => setNewComputer({...newComputer, ram: e.target.value})}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3"
              >
                {ramOptions.map(ram => (
                  <option key={ram} value={ram}>{ram}</option>
                ))}
              </select>
            </div>

            {/* Монитор */}
            <div>
              <label className="block text-sm font-medium mb-2">Монитор</label>
              <select
                value={newComputer.monitor}
                onChange={(e) => setNewComputer({...newComputer, monitor: e.target.value})}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3"
              >
                {monitorOptions.map(monitor => (
                  <option key={monitor} value={monitor}>{monitor}</option>
                ))}
              </select>
            </div>

            {/* Цена */}
            <div>
              <label className="block text-sm font-medium mb-2">Цена за час (₽)</label>
              <input 
                type="number"
                min="100"
                max="1000"
                step="10"
                value={newComputer.pricePerHour}
                onChange={(e) => setNewComputer({...newComputer, pricePerHour: parseInt(e.target.value)})}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3"
              />
            </div>

            {/* Статус */}
            <div>
              <label className="block text-sm font-medium mb-2">Статус</label>
              <select
                value={newComputer.status}
                onChange={(e) => setNewComputer({...newComputer, status: e.target.value})}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3"
              >
                <option value="available">Доступен</option>
                <option value="occupied">Занят</option>
                <option value="maintenance">На обслуживании</option>
              </select>
            </div>
          </div>

          <div className="p-6 border-t border-gray-700 flex gap-4">
            <button 
              onClick={() => {
                if (isEdit) {
                  setShowEditComputerModal(false);
                  setEditingComputer(null);
                } else {
                  setShowAddComputerModal(false);
                }
              }}
              className="flex-1 border border-gray-600 text-gray-300 hover:border-gray-500 px-6 py-3 rounded-lg transition-colors"
            >
              Отмена
            </button>
            <button 
              onClick={isEdit ? handleUpdateComputer : handleSaveNewComputer}
              className="flex-1 bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              {isEdit ? 'Сохранить изменения' : 'Добавить компьютер'}
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4 text-red-400">Административная панель</h1>
          <p className="text-gray-400 text-lg">Добро пожаловать, {user.username}! Здесь вы можете управлять клубом.</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <Calendar className="text-blue-400" size={24} />
              <span className="text-2xl font-bold text-blue-400">{totalBookings}</span>
            </div>
            <p className="text-gray-400">Всего бронирований</p>
          </div>

          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <DollarSign className="text-green-400" size={24} />
              <span className="text-2xl font-bold text-green-400">{totalRevenue.toLocaleString()}₽</span>
            </div>
            <p className="text-gray-400">Общая выручка</p>
          </div>

          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <Users className="text-purple-400" size={24} />
              <span className="text-2xl font-bold text-purple-400">{totalUsers}</span>
            </div>
            <p className="text-gray-400">Пользователей</p>
          </div>

          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <Monitor className="text-cyan-400" size={24} />
              <span className="text-2xl font-bold text-cyan-400">{activeComputers}/{localComputers.length}</span>
            </div>
            <p className="text-gray-400">Доступных ПК</p>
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

        {/* Tab Content - COMPUTERS */}
        {activeTab === 'computers' && (
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold">Управление компьютерами</h3>
              <button 
                onClick={handleAddComputer}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
              >
                <Plus size={20} />
                Добавить компьютер
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {localComputers.map(computer => (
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
                      <span className="capitalize font-semibold">{computer.category}</span>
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

                  <div className="grid grid-cols-2 gap-2">
                    <button 
                      onClick={() => handleToggleComputerStatus(computer.id)}
                      className="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded text-sm transition-colors flex items-center justify-center gap-1"
                    >
                      <Eye size={14} />
                      Сменить статус
                    </button>
                    
                    <button 
                      onClick={() => handleSetMaintenance(computer.id)}
                      className="bg-yellow-600 hover:bg-yellow-700 text-black py-2 rounded text-sm transition-colors flex items-center justify-center gap-1"
                      title="Отправить на тех. обслуживание"
                    >
                      <Settings size={14} />
                      Тех. работы
                    </button>

                    <button 
                      onClick={() => handleEditComputer(computer)}
                      className="bg-purple-600 hover:bg-purple-700 text-white py-2 rounded text-sm transition-colors flex items-center justify-center gap-1"
                    >
                      <Edit size={14} />
                      Редактировать
                    </button>
                    
                    <button 
                      onClick={() => handleDeleteComputer(computer.id)}
                      className="bg-red-600 hover:bg-red-700 text-white py-2 rounded text-sm transition-colors flex items-center justify-center gap-1"
                    >
                      <Trash2 size={14} />
                      Удалить
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {localComputers.length === 0 && (
              <div className="text-center py-12 text-gray-400">
                <Monitor size={64} className="mx-auto mb-4 opacity-50" />
                <h4 className="text-lg font-semibold mb-2">Нет компьютеров</h4>
                <p className="mb-6">Добавьте первый компьютер в систему</p>
                <button 
                  onClick={handleAddComputer}
                  className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg transition-colors"
                >
                  Добавить компьютер
                </button>
              </div>
            )}
          </div>
        )}

        {/* Остальные вкладки остаются без изменений... */}
        {activeTab === 'dashboard' && (
          <div className="text-center py-12 text-gray-400">
            <p>Dashboard содержимое остается как было</p>
          </div>
        )}
      </div>

      {/* Модальные окна */}
      {showAddComputerModal && <ComputerModal />}
      {showEditComputerModal && <ComputerModal isEdit={true} />}
    </div>
  );
};

export default AdminPage;