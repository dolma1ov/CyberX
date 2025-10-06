import React, { useState } from 'react';
import { Coffee, Headphones, Gamepad2, Pizza, Filter, ShoppingCart, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';

const ServicesPage = () => {
  const { services } = useApp();
  const [filter, setFilter] = useState('all');
  const [cart, setCart] = useState([]);

  const filteredServices = services.filter(service => 
    filter === 'all' || service.category === filter
  );

  const getCategoryName = (category) => {
    const categories = {
      'all': 'Все услуги',
      'food': 'Еда',
      'beverages': 'Напитки',
      'equipment': 'Оборудование'
    };
    return categories[category] || category;
  };

  const getCategoryIcon = (category) => {
    const icons = {
      'food': Pizza,
      'beverages': Coffee,
      'equipment': Headphones
    };
    return icons[category] || Coffee;
  };

  const addToCart = (service) => {
    const existingItem = cart.find(item => item.id === service.id);
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === service.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...service, quantity: 1 }]);
    }
  };

  const removeFromCart = (serviceId) => {
    setCart(cart.filter(item => item.id !== serviceId));
  };

  const updateQuantity = (serviceId, quantity) => {
    if (quantity === 0) {
      removeFromCart(serviceId);
    } else {
      setCart(cart.map(item => 
        item.id === serviceId 
          ? { ...item, quantity }
          : item
      ));
    }
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const categories = [
    { id: 'all', name: 'Все', icon: Star, count: services.length },
    { id: 'food', name: 'Еда', icon: Pizza, count: services.filter(s => s.category === 'food').length },
    { id: 'beverages', name: 'Напитки', icon: Coffee, count: services.filter(s => s.category === 'beverages').length },
    { id: 'equipment', name: 'Оборудование', icon: Headphones, count: services.filter(s => s.category === 'equipment').length }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4 text-cyan-400">Дополнительные услуги</h1>
          <p className="text-gray-400 text-lg">
            Дополните свой игровой опыт вкусной едой, напитками и качественным оборудованием
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Categories */}
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 mb-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Filter className="text-cyan-400" />
                Категории
              </h3>
              <div className="space-y-2">
                {categories.map(category => (
                  <button
                    key={category.id}
                    onClick={() => setFilter(category.id)}
                    className={`w-full flex items-center justify-between p-3 rounded-lg transition-all ${
                      filter === category.id 
                        ? 'bg-cyan-600 text-white' 
                        : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <category.icon size={18} />
                      <span>{category.name}</span>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      filter === category.id ? 'bg-cyan-700' : 'bg-gray-600'
                    }`}>
                      {category.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Cart */}
            {cart.length > 0 && (
              <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 sticky top-4">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <ShoppingCart className="text-cyan-400" />
                  Корзина ({cart.length})
                </h3>
                
                <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                  {cart.map(item => (
                    <div key={item.id} className="flex items-center justify-between bg-gray-900 p-3 rounded-lg">
                      <div className="flex-1">
                        <div className="font-medium text-sm">{item.name}</div>
                        <div className="text-cyan-400 text-sm">{item.price}₽</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-6 h-6 bg-gray-700 hover:bg-gray-600 rounded text-sm"
                        >
                          -
                        </button>
                        <span className="w-8 text-center text-sm">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-6 h-6 bg-gray-700 hover:bg-gray-600 rounded text-sm"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="border-t border-gray-700 pt-4">
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-bold">Итого:</span>
                    <span className="font-bold text-cyan-400 text-lg">{getTotalPrice()}₽</span>
                  </div>
                  <button className="w-full bg-cyan-600 hover:bg-cyan-700 text-white py-2 rounded-lg font-semibold transition-colors">
                    Оформить заказ
                  </button>
                  <button 
                    onClick={() => setCart([])}
                    className="w-full mt-2 text-gray-400 hover:text-white py-2 text-sm transition-colors"
                  >
                    Очистить корзину
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Category Header */}
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-cyan-400 mb-2">
                {getCategoryName(filter)}
              </h2>
              <p className="text-gray-400">
                Найдено {filteredServices.length} услуг
              </p>
            </div>

            {/* Services Grid */}
            {filteredServices.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredServices.map(service => {
                  const CategoryIcon = getCategoryIcon(service.category);
                  const cartItem = cart.find(item => item.id === service.id);
                  
                  return (
                    <div 
                      key={service.id} 
                      className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-cyan-500 
                               transition-all duration-300 hover:transform hover:scale-105"
                    >
                      {/* Service Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-cyan-600 to-blue-600 rounded-lg 
                                        flex items-center justify-center">
                            <CategoryIcon size={24} className="text-white" />
                          </div>
                          <div>
                            <h3 className="font-bold text-lg leading-tight">{service.name}</h3>
                            <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                              service.category === 'food' ? 'bg-orange-600' :
                              service.category === 'beverages' ? 'bg-blue-600' : 'bg-purple-600'
                            }`}>
                              {getCategoryName(service.category)}
                            </span>
                          </div>
                        </div>
                        <div className={`px-2 py-1 rounded text-xs font-semibold ${
                          service.available ? 'bg-green-600' : 'bg-red-600'
                        }`}>
                          {service.available ? 'Доступно' : 'Нет в наличии'}
                        </div>
                      </div>

                      {/* Description */}
                      {service.description && (
                        <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                          {service.description}
                        </p>
                      )}

                      {/* Price and Actions */}
                      <div className="flex items-center justify-between pt-4 border-t border-gray-700">
                        <div>
                          <span className="text-2xl font-bold text-cyan-400">{service.price}₽</span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          {cartItem ? (
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => updateQuantity(service.id, cartItem.quantity - 1)}
                                className="w-8 h-8 bg-gray-700 hover:bg-gray-600 rounded-lg text-white"
                              >
                                -
                              </button>
                              <span className="w-8 text-center font-semibold">{cartItem.quantity}</span>
                              <button
                                onClick={() => updateQuantity(service.id, cartItem.quantity + 1)}
                                className="w-8 h-8 bg-gray-700 hover:bg-gray-600 rounded-lg text-white"
                              >
                                +
                              </button>
                            </div>
                          ) : (
                            <button 
                              onClick={() => addToCart(service)}
                              disabled={!service.available}
                              className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 
                                       disabled:from-gray-600 disabled:to-gray-600 text-white px-4 py-2 rounded-lg 
                                       font-semibold transition-all duration-300 flex items-center gap-2"
                            >
                              <ShoppingCart size={16} />
                              В корзину
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="text-6xl text-gray-600 mb-4">🔍</div>
                <h3 className="text-2xl font-bold text-gray-400 mb-4">Услуги не найдены</h3>
                <p className="text-gray-500 mb-8">
                  В выбранной категории пока нет доступных услуг
                </p>
                <button 
                  onClick={() => setFilter('all')}
                  className="bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                >
                  Показать все услуги
                </button>
              </div>
            )}

            {/* Popular Services */}
            {filter === 'all' && (
              <div className="mt-16">
                <h3 className="text-2xl font-bold mb-6 text-cyan-400">Популярные услуги</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {services.slice(0, 3).map(service => (
                    <div key={service.id} className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 bg-cyan-600 rounded-lg flex items-center justify-center">
                          {React.createElement(getCategoryIcon(service.category), { size: 16, className: 'text-white' })}
                        </div>
                        <h4 className="font-semibold">{service.name}</h4>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-cyan-400 font-bold">{service.price}₽</span>
                        <button
                          onClick={() => addToCart(service)}
                          disabled={!service.available}
                          className="text-sm bg-cyan-600 hover:bg-cyan-700 disabled:bg-gray-600 
                                   text-white px-3 py-1 rounded transition-colors"
                        >
                          Добавить
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Info Section */}
            <div className="mt-16 bg-gradient-to-r from-cyan-900/30 to-blue-900/30 rounded-xl p-8 border border-cyan-500/30">
              <h3 className="text-2xl font-bold mb-4 text-cyan-400">Информация о заказе</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                <div>
                  <h4 className="font-semibold mb-2 text-white">Доставка:</h4>
                  <ul className="text-gray-300 space-y-1">
                    <li>• Доставка к вашему месту бесплатно</li>
                    <li>• Среднее время доставки: 10-15 минут</li>
                    <li>• Работаем во все часы работы клуба</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2 text-white">Оплата:</h4>
                  <ul className="text-gray-300 space-y-1">
                    <li>• Оплата наличными или картой</li>
                    <li>• Можно добавить к счету за компьютер</li>
                    <li>• Скидки по бонусной программе</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;