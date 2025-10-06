import React from 'react';
import { MapPin, Phone, Mail, Clock, Gamepad2 } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-800 text-white py-12 border-t border-gray-700">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Информация о клубе */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Gamepad2 className="text-cyan-400" size={24} />
              <h3 className="text-xl font-bold text-cyan-400">CyberX</h3>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Лучший компьютерный клуб в городе с современным оборудованием, 
              комфортной атмосферой и доступными ценами для всех любителей игр.
            </p>
          </div>

          {/* Контакты */}
          <div>
            <h3 className="text-lg font-bold mb-4">Контакты</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-300">
                <MapPin size={18} className="text-cyan-400 flex-shrink-0" />
                <span>г. Александров, ул. Ленина, 16, стр. 9</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Phone size={18} className="text-cyan-400 flex-shrink-0" />
                <span>+7 (996) 443-57-17</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Mail size={18} className="text-cyan-400 flex-shrink-0" />
                <span>info@cyberx.com</span>
              </div>
            </div>
          </div>

          {/* Часы работы */}
          <div>
            <h3 className="text-lg font-bold mb-4">Часы работы</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <Clock size={18} className="text-cyan-400 flex-shrink-0" />
                <div className="text-gray-300">
                  <div>Пн-Чт: 10:00 - 02:00</div>
                  <div>Пт-Вс: 10:00 - 06:00</div>
                </div>
              </div>
            </div>
            <div className="mt-4 text-sm text-gray-400">
              <p>Круглосуточная работа в выходные!</p>
            </div>
          </div>

          {/* Дополнительная информация */}
          <div>
            <h3 className="text-lg font-bold mb-4">Услуги</h3>
            <ul className="space-y-2 text-gray-300">
              <li>• Игровые компьютеры</li>
              <li>• VIP-зоны</li>
              <li>• Турниры и события</li>
              <li>• Еда и напитки</li>
              <li>• Аренда оборудования</li>
              <li>• Бонусная программа</li>
            </ul>
          </div>
        </div>

        {/* Нижняя часть футера */}
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-center md:text-left text-gray-400">
              <p>&copy; {currentYear} CyberX. Все права защищены.</p>
            </div>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a 
                href="###" 
                className="text-gray-400 hover:text-cyan-400 transition-colors text-sm"
              >
                Политика конфиденциальности
              </a>
              <a 
                href="###" 
                className="text-gray-400 hover:text-cyan-400 transition-colors text-sm"
              >
                Пользовательское соглашение
              </a>
            </div>
          </div>
          
          {/* Дополнительная информация */}
          <div className="mt-4 text-center text-xs text-gray-500">
            <p>Курсовая работа - Информационная система для компьютерного клуба</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;