import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send,
  MessageCircle,
  Instagram,
  MessageSquare,
  Youtube,
  CheckCircle
} from 'lucide-react';

const ContactsPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Симуляция отправки формы
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setSubmitted(true);
    setIsSubmitting(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Адрес',
      content: ['г. Александров, ул. Ленина д. 16/9'],
      color: 'text-red-400'
    },
    {
      icon: Phone,
      title: 'Телефон',
      content: ['+7 (996) 443-57-17', 'Звонки принимаем круглосуточно'],
      color: 'text-green-400'
    },
    {
      icon: Mail,
      title: 'Email',
      content: ['support@cyberx.com', 'dolmatovvita573@gmail.com'],
      color: 'text-blue-400'
    },
    {
      icon: Clock,
      title: 'Время работы',
      content: ['Пн-Чт: 10:00 - 02:00', 'Пт-Вс: 10:00 - 06:00'],
      color: 'text-purple-400'
    }
  ];

  const socialLinks = [
    {
      icon: MessageSquare,
      name: 'Telegram',
      handle: '@dolma1ov',
      url: 'https://t.me/dolma1ov',
      color: 'bg-blue-500'
    },
    {
      icon: Instagram,
      name: 'Instagram',
      handle: '@dolma1ov',
      url: '###',
      color: 'bg-pink-500'
    },
    {
      icon: MessageCircle,
      name: 'VKontakte',
      handle: 'Виктор Долматов',
      url: 'https://vk.com/dolma1ov',
      color: 'bg-blue-600'
    },
    {
      icon: Youtube,
      name: 'YouTube',
      handle: 'CyberClub Moscow',
      url: '#',
      color: 'bg-red-600'
    }
  ];

  const workingHours = [
    { day: 'Понедельник', time: '10:00 - 02:00' },
    { day: 'Вторник', time: '10:00 - 02:00' },
    { day: 'Среда', time: '10:00 - 02:00' },
    { day: 'Четверг', time: '10:00 - 02:00' },
    { day: 'Пятница', time: '10:00 - 06:00' },
    { day: 'Суббота', time: '10:00 - 06:00' },
    { day: 'Воскресенье', time: '10:00 - 06:00' }
  ];

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center py-16">
            <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={40} className="text-white" />
            </div>
            <h1 className="text-3xl font-bold mb-4 text-green-400">Сообщение отправлено!</h1>
            <p className="text-gray-300 mb-8 max-w-md mx-auto">
              Спасибо за обращение! Мы получили ваше сообщение и свяжемся с вами в ближайшее время.
            </p>
            <button 
              onClick={() => setSubmitted(false)}
              className="bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Отправить еще одно сообщение
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Контакты
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Свяжитесь с нами любым удобным способом. Мы всегда готовы ответить на ваши вопросы!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-6">
            {contactInfo.map((info, index) => (
              <div key={index} className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center bg-gray-700`}>
                    <info.icon className={info.color} size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">{info.title}</h3>
                    {info.content.map((line, idx) => (
                      <p key={idx} className={`${idx === 0 ? 'text-white' : 'text-gray-400 text-sm'}`}>
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {/* Social Media */}
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <h3 className="font-bold text-lg mb-4">Мы в соцсетях</h3>
              <div className="space-y-3">
                {socialLinks.map((social, index) => (
                  <a 
                    key={index}
                    href={social.url}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    <div className={`w-10 h-10 ${social.color} rounded-lg flex items-center justify-center`}>
                      <social.icon size={20} className="text-white" />
                    </div>
                    <div>
                      <p className="font-medium">{social.name}</p>
                      <p className="text-sm text-gray-400">{social.handle}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-gray-800 rounded-xl p-8 border border-gray-700">
              <h2 className="text-2xl font-bold mb-6">Напишите нам</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Ваше имя *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white
                               focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                      placeholder="Введите ваше имя"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white
                               focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Телефон</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white
                               focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                      placeholder="+7 (999) 123-45-67"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Тема обращения *</label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white
                               focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                    >
                      <option value="">Выберите тему</option>
                      <option value="booking">Бронирование</option>
                      <option value="equipment">Оборудование</option>
                      <option value="tournament">Турниры</option>
                      <option value="complaint">Жалоба</option>
                      <option value="suggestion">Предложение</option>
                      <option value="other">Другое</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Сообщение *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white
                             focus:ring-2 focus:ring-cyan-500 focus:border-transparent resize-none"
                    placeholder="Расскажите подробнее о вашем вопросе или предложении..."
                  />
                </div>

                <div className="flex items-start gap-3">
                  <input 
                    type="checkbox" 
                    id="privacy" 
                    required
                    className="mt-1"
                  />
                  <label htmlFor="privacy" className="text-sm text-gray-300">
                    Я согласен на обработку персональных данных и принимаю условия 
                    <a href="###" className="text-cyan-400 hover:underline"> политики конфиденциальности</a>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 
                           disabled:from-gray-600 disabled:to-gray-600 text-white py-3 rounded-lg font-semibold 
                           transition-all duration-300 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Отправляем...
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      Отправить сообщение
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Working Hours Detail */}
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Clock className="text-cyan-400" />
              Подробное расписание
            </h3>
            <div className="space-y-2">
              {workingHours.map((schedule, index) => (
                <div key={index} className="flex justify-between items-center py-2 border-b border-gray-700 last:border-b-0">
                  <span className="text-gray-300">{schedule.day}</span>
                  <span className="font-semibold">{schedule.time}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 bg-blue-900/20 rounded-lg border border-blue-500/30">
              <p className="text-blue-200 text-sm">
                💡 В пятницу и выходные работаем почти круглосуточно для максимального удобства!
              </p>
            </div>
          </div>

          {/* How to Find Us */}
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <MapPin className="text-cyan-400" />
              Как нас найти
            </h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-bold">М</span>
                </div>
                <div>
                  <p className="font-semibold">От вокзала</p>
                  <p className="text-sm text-gray-400">5 минут пешком</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs">🚗</span>
                </div>
                <div>
                  <p className="font-semibold">На автомобиле</p>
                  <p className="text-sm text-gray-400">Парковка во дворе, бесплатно</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs">🚌</span>
                </div>
                <div>
                  <p className="font-semibold">Автобус</p>
                  <p className="text-sm text-gray-400">Остановка "Маяк"</p>
                </div>
              </div>
            </div>
            
            <div className="mt-4 rounded-lg overflow-hidden border border-gray-700">
              <iframe
                title="Карта расположения"
                src="https://www.google.com/maps?q=56.397120909165054,38.713553631224066&hl=ru&z=16&output=embed"
                className="w-full h-64 md:h-80"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-16 bg-gradient-to-r from-cyan-900/30 to-blue-900/30 rounded-xl p-8 border border-cyan-500/30">
          <h3 className="text-2xl font-bold mb-6 text-center">Часто задаваемые вопросы</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-2 text-cyan-400">Нужно ли бронировать заранее?</h4>
              <p className="text-sm text-gray-300">
                Рекомендуем бронировать в выходные и вечером. В будние дни обычно есть свободные места.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2 text-cyan-400">Какие способы оплаты принимаете?</h4>
              <p className="text-sm text-gray-300">
                Наличные, банковские карты, переводы по номеру телефона, QR-коды.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2 text-cyan-400">Можно ли принести свою еду?</h4>
              <p className="text-sm text-gray-300">
                У нас есть собственное кафе, но принести свою еду тоже можно.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2 text-cyan-400">Есть ли возрастные ограничения?</h4>
              <p className="text-sm text-gray-300">
                До 16 лет - только в сопровождении взрослых. После 22:00 - только с 18 лет.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactsPage;