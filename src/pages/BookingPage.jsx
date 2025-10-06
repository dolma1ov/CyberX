import React, { useState } from 'react';
import { Calendar, Clock, Monitor, Cpu, User, CreditCard, AlertCircle, CheckCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

const BookingPage = () => {
  const { computers, user, addBooking, navigate } = useApp();
  const [step, setStep] = useState(1); // 1: выбор, 2: подтверждение, 3: успех
  const [selectedComputer, setSelectedComputer] = useState('');
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [duration, setDuration] = useState(1);
  const [loading, setLoading] = useState(false);
  const [bookingResult, setBookingResult] = useState(null);

  const handleBooking = async (e) => {
    e.preventDefault();
    
    if (!user) {
      navigate('login');
      return;
    }

    setLoading(true);
    
    try {
      // Симуляция API запроса
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const computer = computers.find(c => c.id === parseInt(selectedComputer));
      const booking = {
        computerId: parseInt(selectedComputer),
        computerName: computer?.name,
        date,
        startTime,
        duration,
        totalPrice: computer?.pricePerHour * duration,
        createdAt: new Date().toISOString()
      };

      const newBooking = addBooking(booking);
      setBookingResult(newBooking);
      setStep(3);
    } catch (error) {
      alert('Ошибка при создании бронирования');
    } finally {
      setLoading(false);
    }
  };

  const selectedComputerData = computers.find(c => c.id === parseInt(selectedComputer));
  const totalPrice = selectedComputerData ? selectedComputerData.pricePerHour * duration : 0;

  // Доступные часы (примерный список)
  const availableHours = [];
  for (let i = 10; i <= 23; i++) {
    availableHours.push(`${i.toString().padStart(2, '0')}:00`);
    if (i < 23) {
      availableHours.push(`${i.toString().padStart(2, '0')}:30`);
    }
  }

  if (step === 3 && bookingResult) {
    return (
      <div className="min-h-screen bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-gray-800 rounded-xl p-8 border border-green-500 text-center">
              <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={40} className="text-white" />
              </div>
              
              <h1 className="text-3xl font-bold mb-4 text-green-400">Бронирование успешно создано!</h1>
              
              <div className="bg-gray-900 rounded-lg p-6 mb-6 text-left">
                <h3 className="text-lg font-bold mb-4 text-cyan-400">Детали бронирования:</h3>
                <div className="space-y-2 text-gray-300">
                  <div><span className="text-gray-400">ID бронирования:</span> #{bookingResult.id}</div>
                  <div><span className="text-gray-400">Компьютер:</span> {bookingResult.computerName}</div>
                  <div><span className="text-gray-400">Дата:</span> {new Date(bookingResult.date).toLocaleDateString('ru-RU')}</div>
                  <div><span className="text-gray-400">Время:</span> {bookingResult.startTime}</div>
                  <div><span className="text-gray-400">Продолжительность:</span> {bookingResult.duration} ч.</div>
                  <div><span className="text-gray-400">Итого к оплате:</span> <span className="text-cyan-400 font-bold">{bookingResult.totalPrice}₽</span></div>
                </div>
              </div>
              
              <p className="text-gray-300 mb-8">
                Ваше бронирование подтверждено! Пожалуйста, приходите за 10 минут до начала сеанса.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={() => navigate('profile')}
                  className="bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
                >
                  Мои бронирования
                </button>
                <button 
                  onClick={() => {
                    setStep(1);
                    setSelectedComputer('');
                    setDate('');
                    setStartTime('');
                    setDuration(1);
                    setBookingResult(null);
                  }}
                  className="border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-gray-900 
                           px-8 py-3 rounded-lg font-semibold transition-colors"
                >
                  Создать еще бронирование
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-4 text-cyan-400">Бронирование места</h1>
            <p className="text-gray-400 text-lg">
              {!user ? 'Войдите в систему для создания бронирования' : 'Выберите параметры для бронирования'}
            </p>
          </div>

          {/* Progress Steps */}
          <div className="mb-8">
            <div className="flex items-center justify-center space-x-4">
              <div className={`flex items-center ${step >= 1 ? 'text-cyan-400' : 'text-gray-500'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 
                              ${step >= 1 ? 'border-cyan-400 bg-cyan-400 text-gray-900' : 'border-gray-500'}`}>
                  1
                </div>
                <span className="ml-2 hidden sm:block">Выбор параметров</span>
              </div>
              <div className="w-8 h-0.5 bg-gray-600"></div>
              <div className={`flex items-center ${step >= 2 ? 'text-cyan-400' : 'text-gray-500'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 
                              ${step >= 2 ? 'border-cyan-400 bg-cyan-400 text-gray-900' : 'border-gray-500'}`}>
                  2
                </div>
                <span className="ml-2 hidden sm:block">Подтверждение</span>
              </div>
              <div className="w-8 h-0.5 bg-gray-600"></div>
              <div className={`flex items-center ${step >= 3 ? 'text-cyan-400' : 'text-gray-500'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 
                              ${step >= 3 ? 'border-cyan-400 bg-cyan-400 text-gray-900' : 'border-gray-500'}`}>
                  3
                </div>
                <span className="ml-2 hidden sm:block">Готово</span>
              </div>
            </div>
          </div>

          {!user ? (
            /* Not Logged In */
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <User size={40} className="text-white" />
              </div>
              <h2 className="text-2xl font-bold mb-4 text-red-400">Требуется авторизация</h2>
              <p className="text-gray-300 mb-8 max-w-md mx-auto">
                Для создания бронирования необходимо войти в систему или зарегистрироваться
              </p>
              <button 
                onClick={() => navigate('login')}
                className="bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors"
              >
                Войти в систему
              </button>
            </div>
          ) : step === 1 ? (
            /* Step 1: Selection */
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <Calendar className="text-cyan-400" />
                  Выберите параметры
                </h2>
                
                <form onSubmit={(e) => {
                  e.preventDefault();
                  if (selectedComputer && date && startTime) {
                    setStep(2);
                  }
                }} className="space-y-6">
                  {/* Computer Selection */}
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-300">Компьютер</label>
                    <select 
                      value={selectedComputer}
                      onChange={(e) => setSelectedComputer(e.target.value)}
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white
                               focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                      required
                    >
                      <option value="">Выберите компьютер</option>
                      {computers.filter(c => c.status === 'available').map(computer => (
                        <option key={computer.id} value={computer.id}>
                          {computer.name} - {computer.pricePerHour}₽/час ({computer.category.toUpperCase()})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Date Selection */}
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-300">Дата</label>
                    <input 
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      max={new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white
                               focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                      required
                    />
                  </div>

                  {/* Time Selection */}
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-300">Время начала</label>
                    <select 
                      value={startTime}
                      onChange={(e) => setStartTime(e.target.value)}
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white
                               focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                      required
                    >
                      <option value="">Выберите время</option>
                      {availableHours.map(hour => (
                        <option key={hour} value={hour}>{hour}</option>
                      ))}
                    </select>
                  </div>

                  {/* Duration Selection */}
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-300">
                      Продолжительность: {duration} {duration === 1 ? 'час' : duration < 5 ? 'часа' : 'часов'}
                    </label>
                    <input 
                      type="range"
                      min="1"
                      max="8"
                      value={duration}
                      onChange={(e) => setDuration(parseInt(e.target.value))}
                      className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="flex justify-between text-xs text-gray-400 mt-1">
                      <span>1 час</span>
                      <span>4 часа</span>
                      <span>8 часов</span>
                    </div>
                  </div>

                  <button 
                    type="submit"
                    disabled={!selectedComputer || !date || !startTime}
                    className="w-full bg-cyan-600 hover:bg-cyan-700 disabled:bg-gray-600 disabled:cursor-not-allowed
                             text-white py-3 rounded-lg font-semibold transition-colors"
                  >
                    Продолжить
                  </button>
                </form>
              </div>

              {/* Preview */}
              <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <Monitor className="text-cyan-400" />
                  Предварительный просмотр
                </h2>
                
                {selectedComputerData ? (
                  <div className="space-y-4">
                    <div className="relative">
                      <img 
                        src={selectedComputerData.image} 
                        alt={selectedComputerData.name} 
                        className="w-full h-40 object-cover rounded-lg" 
                      />
                      <div className="absolute top-3 right-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                          selectedComputerData.category === 'vip' ? 'bg-yellow-600 text-black' :
                          selectedComputerData.category === 'premium' ? 'bg-purple-600' : 'bg-blue-600'
                        }`}>
                          {selectedComputerData.category.toUpperCase()}
                        </span>
                      </div>
                    </div>
                    
                    <h3 className="font-bold text-lg">{selectedComputerData.name}</h3>
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-gray-300">
                        <Cpu size={16} className="text-cyan-400" />
                        <span>CPU: {selectedComputerData.specifications.cpu}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-300">
                        <Monitor size={16} className="text-cyan-400" />
                        <span>GPU: {selectedComputerData.specifications.gpu}</span>
                      </div>
                    </div>

                    {date && startTime && (
                      <div className="border-t border-gray-600 pt-4 mt-4">
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-400">Дата:</span>
                            <span>{new Date(date).toLocaleDateString('ru-RU')}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400">Время:</span>
                            <span>{startTime}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400">Продолжительность:</span>
                            <span>{duration} ч.</span>
                          </div>
                          <div className="flex justify-between text-lg font-bold text-cyan-400 border-t border-gray-600 pt-2">
                            <span>Итого:</span>
                            <span>{totalPrice}₽</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-400">
                    <Monitor size={48} className="mx-auto mb-4 opacity-50" />
                    <p>Выберите компьютер для просмотра деталей</p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* Step 2: Confirmation */
            <div className="max-w-2xl mx-auto">
              <div className="bg-gray-800 rounded-xl p-8 border border-gray-700">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <CreditCard className="text-cyan-400" />
                  Подтверждение бронирования
                </h2>

                {/* Booking Summary */}
                <div className="bg-gray-900 rounded-lg p-6 mb-6">
                  <h3 className="text-lg font-bold mb-4 text-cyan-400">Детали бронирования:</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Компьютер:</span>
                      <span className="font-medium">{selectedComputerData?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Дата:</span>
                      <span className="font-medium">{new Date(date).toLocaleDateString('ru-RU')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Время:</span>
                      <span className="font-medium">{startTime} - {
                        new Date(`2000-01-01T${startTime}:00`).getTime() + duration * 60 * 60 * 1000 > new Date(`2000-01-01T23:59:59`).getTime() ? 
                        "+" + new Date(new Date(`2000-01-01T${startTime}:00`).getTime() + duration * 60 * 60 * 1000).toTimeString().slice(0,5) :
                        new Date(new Date(`2000-01-01T${startTime}:00`).getTime() + duration * 60 * 60 * 1000).toTimeString().slice(0,5)
                      }</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Продолжительность:</span>
                      <span className="font-medium">{duration} ч.</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Цена за час:</span>
                      <span className="font-medium">{selectedComputerData?.pricePerHour}₽</span>
                    </div>
                    <div className="border-t border-gray-700 pt-3 flex justify-between text-xl font-bold">
                      <span className="text-cyan-400">Итого к оплате:</span>
                      <span className="text-cyan-400">{totalPrice}₽</span>
                    </div>
                  </div>
                </div>

                {/* Terms */}
                <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4 mb-6">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="text-blue-400 flex-shrink-0 mt-0.5" size={20} />
                    <div className="text-sm text-blue-200">
                      <p className="mb-2"><strong>Важная информация:</strong></p>
                      <ul className="space-y-1 text-xs">
                        <li>• Пожалуйста, приходите за 10 минут до начала сеанса</li>
                        <li>• Оплата производится на месте наличными или картой</li>
                        <li>• Бесплатная отмена за 2+ часа до начала</li>
                        <li>• При опоздании более 15 минут место передается другим клиентам</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <button 
                    onClick={() => setStep(1)}
                    className="flex-1 border-2 border-gray-600 text-gray-300 hover:border-gray-500 hover:text-white 
                             px-6 py-3 rounded-lg font-semibold transition-colors"
                  >
                    Назад
                  </button>
                  <button 
                    onClick={handleBooking}
                    disabled={loading}
                    className="flex-1 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 
                             disabled:from-gray-600 disabled:to-gray-600 text-white px-6 py-3 rounded-lg font-semibold 
                             transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Создание бронирования...
                      </>
                    ) : (
                      'Подтвердить бронирование'
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingPage;