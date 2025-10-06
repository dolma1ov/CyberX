import React from 'react';
import { 
  Users, 
  Award, 
  Target, 
  Heart, 
  Monitor, 
  Coffee, 
  Gamepad2, 
  Star,
  MapPin,
  Clock,
  Phone
} from 'lucide-react';
import Foto from '../assets/team/mopsik.jpg';
import photo from '../assets/AboutPage/interier.png';

const AboutPage = () => {
  const team = [
    {
      name: 'Алексей Игоров',
      position: 'Основатель и CEO',
      description: 'Геймер с 15-летним стажем, основал клуб в 2019 году',
      avatar: Foto
    },
    {
      name: 'Мария Техникова',
      position: 'Технический директор',
      description: 'Отвечает за состояние оборудования и обновления',
      avatar: Foto
    },
    {
      name: 'Дмитрий Сервисов',
      position: 'Менеджер по клиентскому сервису',
      description: 'Заботится о комфорте каждого посетителя клуба',
      avatar: Foto
    }
  ];

  const aboutImage = {
    photo: photo,
    name: 'Интерьер CyberX'
  };

  const achievements = [
    {
      icon: Users,
      title: '1000+ клиентов',
      description: 'Довольных постоянных посетителей'
    },
    {
      icon: Award,
      title: '50+ турниров',
      description: 'Проведено соревнований разного уровня'
    },
    {
      icon: Monitor,
      title: '24 станции',
      description: 'Современных игровых компьютера'
    },
    {
      icon: Star,
      title: '4.8/5 рейтинг',
      description: 'Средняя оценка от наших клиентов'
    }
  ];

  const values = [
    {
      icon: Target,
      title: 'Качество превыше всего',
      description: 'Мы используем только современное оборудование и следим за его состоянием. Каждый компьютер регулярно обновляется и тестируется.'
    },
    {
      icon: Heart,
      title: 'Клиент в центре внимания',
      description: 'Комфорт наших посетителей - наш приоритет. Мы создаем атмосферу, где каждый чувствует себя как дома.'
    },
    {
      icon: Gamepad2,
      title: 'Страсть к играм',
      description: 'Мы сами геймеры и понимаем, что важно для качественной игры. Это помогает нам создавать лучший игровой опыт.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white py-8">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            О CyberX
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Мы создали пространство, где технологии встречаются с комфортом, 
            а игроки находят единомышленников и воплощают свои киберспортивные мечты.
          </p>
        </section>

        {/* Our Story */}
        <section className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-cyan-400">Наша история</h2>
              <div className="space-y-4 text-gray-300">
                <p>
                  CyberX был основан в 2019 году группой энтузиастов, которые мечтали создать 
                  идеальное место для геймеров. Начав с небольшого помещения и 8 компьютеров, 
                  мы постепенно росли вместе с нашим сообществом.
                </p>
                <p>
                  Сегодня мы гордимся тем, что стали домом для более чем 1000 постоянных клиентов, 
                  провели десятки турниров и помогли многим игрокам найти друзей и команды для 
                  киберспортивных дисциплин.
                </p>
                <p>
                  Наша миссия остается неизменной: предоставлять лучший игровой опыт в комфортной 
                  и дружелюбной атмосфере, где каждый может почувствовать себя частью большого 
                  игрового сообщества.
                </p>
              </div>
            </div>
            <div className="relative">
              <img 
                src={aboutImage.photo}
                alt={aboutImage.name}
                className="rounded-xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-600/20 to-purple-600/20 rounded-xl"></div>
            </div>
          </div>
        </section>

        {/* Achievements */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12 text-cyan-400">Наши достижения</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-cyan-500 transition-colors">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-600 to-blue-600 rounded-full 
                              flex items-center justify-center mx-auto mb-4">
                  <achievement.icon size={32} className="text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-cyan-400">{achievement.title}</h3>
                <p className="text-gray-300">{achievement.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Values */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12 text-cyan-400">Наши ценности</h2>
          <div className="space-y-8">
            {values.map((value, index) => (
              <div key={index} className="bg-gray-800 rounded-xl p-8 border border-gray-700">
                <div className="flex flex-col md:flex-row items-start gap-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-cyan-600 to-blue-600 rounded-full 
                                flex items-center justify-center flex-shrink-0">
                    <value.icon size={32} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-4 text-white">{value.title}</h3>
                    <p className="text-gray-300 leading-relaxed">{value.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Team */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12 text-cyan-400">Наша команда</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-gray-800 rounded-xl p-6 border border-gray-700 text-center 
                                       hover:border-cyan-500 transition-all duration-300 hover:transform hover:scale-105">
                <img 
                  src={member.avatar} 
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-cyan-400"
                />
                <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                <p className="text-cyan-400 font-semibold mb-3">{member.position}</p>
                <p className="text-gray-300 text-sm">{member.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* What We Offer */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12 text-cyan-400">Что мы предлагаем</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                <Monitor size={24} className="text-white" />
              </div>
              <h3 className="text-lg font-bold mb-3">Топовое железо</h3>
              <p className="text-gray-300 text-sm">
                Игровые компьютеры с RTX 4080/4090, процессорами Intel i9 и AMD Ryzen 9, 
                мониторами 144-240Hz для максимального игрового опыта.
              </p>
            </div>

            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mb-4">
                <Gamepad2 size={24} className="text-white" />
              </div>
              <h3 className="text-lg font-bold mb-3">Турниры</h3>
              <p className="text-gray-300 text-sm">
                Регулярно проводим турниры по популярным играм: CS2, Dota 2, League of Legends, 
                Valorant с призовыми фондами до 100,000₽.
              </p>
            </div>

            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mb-4">
                <Coffee size={24} className="text-white" />
              </div>
              <h3 className="text-lg font-bold mb-3">Кафе-зона</h3>
              <p className="text-gray-300 text-sm">
                Полноценное меню с быстрыми перекусами, напитками и полноценными блюдами. 
                Доставка прямо к вашему игровому месту.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Info */}
        <section className="bg-gradient-to-r from-cyan-900 to-blue-900 rounded-xl p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Приходите к нам!</h2>
            <p className="text-cyan-200 max-w-2xl mx-auto">
              Мы всегда рады новым лицам в нашем сообществе. Приходите играть, 
              общаться и становиться частью CyberClub!
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                <MapPin className="text-cyan-200" size={24} />
              </div>
              <h3 className="font-semibold mb-2">Наш адрес</h3>
              <p className="text-cyan-200">г. Александров, ул. Ленина, 16, стр. 9</p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                <Clock className="text-cyan-200" size={24} />
              </div>
              <h3 className="font-semibold mb-2">Время работы</h3>
              <div className="text-cyan-200">
                <p>Пн-Чт: 10:00 - 02:00</p>
                <p>Пт-Вс: 10:00 - 06:00</p>
              </div>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                <Phone className="text-cyan-200" size={24} />
              </div>
              <h3 className="font-semibold mb-2">Телефон</h3>
              <p className="text-cyan-200">+7 (996) 443-57-17</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;