import React, { useState } from 'react';
import { Cpu, Monitor, HardDrive, Eye, Filter, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

const ComputersPage = () => {
  const { computers, navigate } = useApp();
  const [filter, setFilter] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  const filteredComputers = computers.filter(computer => {
    const categoryMatch = filter === 'all' || computer.category === filter;
    
    const priceMatch = priceRange === 'all' || 
      (priceRange === 'budget' && computer.pricePerHour <= 200) ||
      (priceRange === 'mid' && computer.pricePerHour > 200 && computer.pricePerHour <= 300) ||
      (priceRange === 'premium' && computer.pricePerHour > 300);
    
    const statusMatch = statusFilter === 'all' || computer.status === statusFilter;
    
    return categoryMatch && priceMatch && statusMatch;
  });

  const getCategoryName = (category) => {
    const categories = {
      'all': 'Все категории',
      'standard': 'Стандартные',
      'premium': 'Премиум',
      'vip': 'VIP'
    };
    return categories[category] || category;
  };

  const getStatusName = (status) => {
    const statuses = {
      'all': 'Все',
      'available': 'Доступные',
      'occupied': 'Занятые',
      'maintenance': 'На обслуживании'
    };
    return statuses[status] || status;
  };

  const getStatusBadge = (status) => {
    const badges = {
      'available': { bg: 'bg-green-600', text: 'Свободно' },
      'occupied': { bg: 'bg-red-600', text: 'Занято' },
      'maintenance': { bg: 'bg-yellow-600 text-black', text: 'Обслуживание' }
    };
    return badges[status] || { bg: 'bg-gray-600', text: 'Неизвестно' };
  };

  const getCategoryBadge = (category) => {
    const badges = {
      'standard': { bg: 'bg-blue-600', text: 'STANDARD' },
      'premium': { bg: 'bg-purple-600', text: 'PREMIUM' },
      'vip': { bg: 'bg-yellow-600 text-black', text: 'VIP' }
    };
    return badges[category] || { bg: 'bg-gray-600', text: category.toUpperCase() };
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4 text-cyan-400">Каталог компьютеров</h1>
          <p className="text-gray-400 text-lg">
            Найдено {filteredComputers.length} из {computers.length} компьютеров
          </p>
        </div>
        
        {/* Mobile Filter Toggle */}
        <div className="md:hidden mb-6">
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 bg-gray-800 px-4 py-2 rounded-lg border border-gray-600"
          >
            {showFilters ? <X size={20} /> : <Filter size={20} />}
            {showFilters ? 'Скрыть фильтры' : 'Показать фильтры'}
          </button>
        </div>

        {/* Filters */}
        <div className={`mb-8 ${showFilters ? 'block' : 'hidden md:block'}`}>
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Filter size={20} className="text-cyan-400" />
              Фильтры
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Category Filter */}
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">Категория</label>
                <select 
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white
                           focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                >
                  <option value="all">Все категории</option>
                  <option value="standard">Стандартные</option>
                  <option value="premium">Премиум</option>
                  <option value="vip">VIP</option>
                </select>
              </div>

              {/* Price Filter */}
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">Цена за час</label>
                <select 
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white
                           focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                >
                  <option value="all">Любая цена</option>
                  <option value="budget">До 200₽</option>
                  <option value="mid">200₽ - 300₽</option>
                  <option value="premium">Свыше 300₽</option>
                </select>
              </div>

              {/* Status Filter */}
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">Статус</label>
                <select 
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white
                           focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                >
                  <option value="all">Все</option>
                  <option value="available">Доступные</option>
                  <option value="occupied">Занятые</option>
                  <option value="maintenance">На обслуживании</option>
                </select>
              </div>
            </div>

            {/* Clear Filters */}
            <div className="mt-4">
              <button 
                onClick={() => {
                  setFilter('all');
                  setPriceRange('all');
                  setStatusFilter('all');
                }}
                className="text-cyan-400 hover:text-cyan-300 text-sm transition-colors"
              >
                Сбросить фильтры
              </button>
            </div>
          </div>
        </div>

        {/* Computers Grid */}
        {filteredComputers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredComputers.map(computer => {
              const statusBadge = getStatusBadge(computer.status);
              const categoryBadge = getCategoryBadge(computer.category);
              
              return (
                <div 
                  key={computer.id} 
                  className="bg-gray-800 rounded-xl p-6 hover:bg-gray-750 transition-all duration-300 
                           transform hover:scale-105 border border-gray-700 hover:border-cyan-500 
                           hover:shadow-xl"
                >
                  {/* Image and Badges */}
                  <div className="relative mb-6">
                    <img 
                      src={computer.image} 
                      alt={computer.name} 
                      className="w-full h-48 object-cover rounded-lg" 
                    />
                    <div className="absolute top-3 left-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${categoryBadge.bg}`}>
                        {categoryBadge.text}
                      </span>
                    </div>
                    <div className="absolute top-3 right-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusBadge.bg}`}>
                        {statusBadge.text}
                      </span>
                    </div>
                  </div>
                  
                  {/* Computer Info */}
                  <h3 className="text-xl font-bold mb-4 text-white">{computer.name}</h3>
                  
                  {/* Specifications */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3 text-gray-300">
                      <Cpu size={18} className="text-cyan-400 flex-shrink-0" />
                      <div>
                        <span className="text-sm text-gray-400">CPU:</span>
                        <span className="ml-2 font-medium">{computer.specifications.cpu}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-gray-300">
                      <Monitor size={18} className="text-cyan-400 flex-shrink-0" />
                      <div>
                        <span className="text-sm text-gray-400">GPU:</span>
                        <span className="ml-2 font-medium">{computer.specifications.gpu}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-gray-300">
                      <HardDrive size={18} className="text-cyan-400 flex-shrink-0" />
                      <div>
                        <span className="text-sm text-gray-400">RAM:</span>
                        <span className="ml-2 font-medium">{computer.specifications.ram}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-gray-300">
                      <Eye size={18} className="text-cyan-400 flex-shrink-0" />
                      <div>
                        <span className="text-sm text-gray-400">Монитор:</span>
                        <span className="ml-2 font-medium">{computer.specifications.monitor}</span>
                      </div>
                    </div>
                  </div>

                  {/* Price and Action */}
                  <div className="flex justify-between items-center pt-4 border-t border-gray-700">
                    <div>
                      <span className="text-3xl font-bold text-cyan-400">
                        {computer.pricePerHour}₽
                      </span>
                      <span className="text-gray-400">/час</span>
                    </div>
                    
                    {computer.status === 'available' ? (
                      <button 
                        onClick={() => navigate('booking')}
                        className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 
                                 text-white px-6 py-2 rounded-lg font-semibold transition-all duration-300 
                                 transform hover:scale-105"
                      >
                        Забронировать
                      </button>
                    ) : (
                      <button 
                        disabled
                        className="bg-gray-600 text-gray-400 px-6 py-2 rounded-lg font-semibold cursor-not-allowed"
                      >
                        {computer.status === 'occupied' ? 'Занято' : 'Недоступно'}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl text-gray-600 mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-gray-400 mb-4">Компьютеры не найдены</h3>
            <p className="text-gray-500 mb-8">
              Попробуйте изменить параметры фильтра или сбросить их
            </p>
            <button 
              onClick={() => {
                setFilter('all');
                setPriceRange('all');
                setStatusFilter('all');
              }}
              className="bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-3 rounded-lg 
                       font-semibold transition-colors"
            >
              Сбросить фильтры
            </button>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-16 text-center bg-gray-800 rounded-xl p-8 border border-gray-700">
          <h3 className="text-2xl font-bold mb-4 text-cyan-400">
            Не можете выбрать?
          </h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Наши администраторы помогут подобрать идеальный компьютер для ваших задач. 
            Обратитесь к нам за консультацией!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => navigate('contacts')}
              className="bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-3 rounded-lg 
                       font-semibold transition-colors"
            >
              Связаться с нами
            </button>
            <button 
              onClick={() => navigate('booking')}
              className="border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-gray-900 
                       px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Забронировать любой
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComputersPage;