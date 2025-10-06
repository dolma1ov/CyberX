import React from 'react';
import { Star, Monitor, Clock, Shield, Cpu, TrendingUp, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { mockNews } from '../data/mockData';

const HomePage = () => {
  const { computers, navigate, user } = useApp();

  const stats = [
    { icon: Monitor, label: 'Игровых мест', value: '24', color: 'text-cyan-400' },
    { icon: Users, label: 'Довольных клиентов', value: '1000+', color: 'text-green-400' },
    { icon: TrendingUp, label: 'Лет на рынке', value: '5', color: 'text-purple-400' },
    { icon: Shield, label: 'Гарантия качества', value: '100%', color: 'text-yellow-400' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-purple-900 via-blue-900 to-cyan-900 py-20 overflow-hidden">
        {/* Background Animation */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-20 h-20 border border-cyan-400 rounded-full animate-pulse"></div>
          <div className="absolute top-40 right-20 w-16 h-16 border border-purple-400 rounded-full animate-bounce"></div>
          <div className="absolute bottom-20 left-1/4 w-12 h-12 border border-blue-400 rounded-full animate-ping"></div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent leading-tight">
            Добро пожаловать в CyberX
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto text-gray-300 leading-relaxed">
            Современный компьютерный клуб с топовым железом, комфортной атмосферой 
            и доступными ценами. Играй, участвуй в турнирах, встречайся с друзьями!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <button 
              onClick={() => navigate('booking')}
              className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 
                       text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 
                       transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Забронировать место
            </button>
            <button 
              onClick={() => navigate('computers')}
              className="border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-gray-900 
                       px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300"
            >
              Посмотреть компьютеры
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full bg-gray-800 mb-2`}>
                  <stat.icon className={stat.color} size={24} />
                </div>
                <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Популярные конфигурации */}
      <section className="py-16 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-cyan-400">
              Популярные конфигурации
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Выберите игровую станцию по своему вкусу и бюджету
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {computers.slice(0, 4).map(computer => (
              <div 
                key={computer.id} 
                className="bg-gray-800 rounded-xl p-6 hover:bg-gray-750 transition-all duration-300 
                         transform hover:scale-105 hover:shadow-xl border border-gray-700 hover:border-cyan-500"
              >
                <div className="relative mb-4">
                  <img 
                    src={computer.image} 
                    alt={computer.name} 
                    className="w-full h-32 object-cover rounded-lg" 
                  />
                  <div className={`absolute top-2 right-2 px-2 py-1 rounded text-xs font-semibold ${
                    computer.category === 'vip' ? 'bg-yellow-600' :
                    computer.category === 'premium' ? 'bg-purple-600' : 'bg-blue-600'
                  }`}>
                    {computer.category.toUpperCase()}
                  </div>
                </div>
                
                <h3 className="text-lg font-bold mb-3">{computer.name}</h3>
                
                <div className="space-y-2 text-sm text-gray-300 mb-4">
                  <div className="flex items-center gap-2">
                    <Cpu size={14} className="text-cyan-400" />
                    <span>{computer.specifications.cpu}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Monitor size={14} className="text-cyan-400" />
                    <span>{computer.specifications.gpu}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-cyan-400">
                    {computer.pricePerHour}₽/час
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    computer.status === 'available' ? 'bg-green-600 text-white' : 
                    computer.status === 'occupied' ? 'bg-red-600 text-white' : 'bg-yellow-600 text-black'
                  }`}>
                    {computer.status === 'available' ? 'Свободно' : 
                     computer.status === 'occupied' ? 'Занято' : 'Обслуживание'}
                  </span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <button 
              onClick={() => navigate('computers')}
              className="bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-3 rounded-lg 
                       font-semibold transition-colors"
            >
              Посмотреть все компьютеры
            </button>
          </div>
        </div>
      </section>

      {/* Преимущества */}
      <section className="bg-gray-800 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-cyan-400">
              Почему выбирают нас
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Мы предлагаем лучший игровой опыт в комфортной атмосфере
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="bg-gradient-to-br from-cyan-600 to-blue-600 w-20 h-20 rounded-full 
                            flex items-center justify-center mx-auto mb-6 group-hover:scale-110 
                            transition-transform duration-300">
                <Monitor className="text-white" size={36} />
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">Топовое железо</h3>
              <p className="text-gray-300 leading-relaxed">
                Самые современные игровые компьютеры с видеокартами RTX 40-й серии, 
                процессорами Intel i9 и AMD Ryzen 9
              </p>
            </div>
            
            <div className="text-center group">
              <div className="bg-gradient-to-br from-purple-600 to-pink-600 w-20 h-20 rounded-full 
                            flex items-center justify-center mx-auto mb-6 group-hover:scale-110 
                            transition-transform duration-300">
                <Clock className="text-white" size={36} />
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">Удобный график</h3>
              <p className="text-gray-300 leading-relaxed">
                Работаем с 10:00 до 02:00 в будни и до 06:00 в выходные. 
                В пятницу и выходные - почти круглосуточно!
              </p>
            </div>
            
            <div className="text-center group">
              <div className="bg-gradient-to-br from-yellow-500 to-orange-500 w-20 h-20 rounded-full 
                            flex items-center justify-center mx-auto mb-6 group-hover:scale-110 
                            transition-transform duration-300">
                <Star className="text-white" size={36} />
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">Низкие цены</h3>
              <p className="text-gray-300 leading-relaxed">
                Доступные цены от 180₽/час и гибкая система скидок для постоянных клиентов. 
                Бонусная программа!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Новости */}
      <section className="py-16 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-cyan-400">
              Новости и события
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Следите за последними новостями, турнирами и акциями
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mockNews.map(news => (
              <div 
                key={news.id}
                className="bg-gray-800 rounded-xl p-6 hover:bg-gray-750 transition-colors 
                         border border-gray-700 hover:border-cyan-500"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    news.category === 'equipment' ? 'bg-blue-600' :
                    news.category === 'events' ? 'bg-green-600' : 'bg-purple-600'
                  }`}>
                    {news.category === 'equipment' ? 'Оборудование' :
                     news.category === 'events' ? 'События' : 'Скидки'}
                  </span>
                  <span className="text-sm text-gray-400">
                    {new Date(news.date).toLocaleDateString('ru-RU')}
                  </span>
                </div>
                <h3 className="text-lg font-bold mb-3 text-white">{news.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{news.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {!user && (
        <section className="bg-gradient-to-r from-cyan-900 to-blue-900 py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Готовы начать играть?</h2>
            <p className="text-xl mb-8 text-gray-300">
              Зарегистрируйтесь прямо сейчас и получите 100 бонусных баллов!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => navigate('login')}
                className="bg-white text-gray-900 hover:bg-gray-100 px-8 py-3 rounded-lg 
                         text-lg font-semibold transition-colors"
              >
                Зарегистрироваться
              </button>
              <button 
                onClick={() => navigate('booking')}
                className="border-2 border-white text-white hover:bg-white hover:text-gray-900 
                         px-8 py-3 rounded-lg text-lg font-semibold transition-colors"
              >
                Забронировать место
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default HomePage;