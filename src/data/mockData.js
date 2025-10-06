import DefaultPc from '../assets/computerPc/defaultPc.png';
import VipPc from '../assets/computerPc/vipPc.png'

export const mockComputers = [
    {
      id: 1,
      name: "Gaming Station #1",
      category: "premium",
      specifications: { 
        cpu: "Intel i9-12900K", 
        gpu: "RTX 4080", 
        ram: "32GB DDR4", 
        monitor: "27\" 144Hz" 
      },
      pricePerHour: 300,
      status: "available",
      image: DefaultPc
    },
    {
      id: 2,
      name: "Gaming Station #2",
      category: "standard",
      specifications: { 
        cpu: "Intel i7-11700K", 
        gpu: "RTX 3070", 
        ram: "16GB DDR4", 
        monitor: "24\" 144Hz" 
      },
      pricePerHour: 200,
      status: "occupied",
      image: DefaultPc
    },
    {
      id: 3,
      name: "Gaming Station #3",
      category: "premium",
      specifications: { 
        cpu: "AMD Ryzen 9 5900X", 
        gpu: "RTX 4070 Ti", 
        ram: "32GB DDR4", 
        monitor: "27\" 165Hz" 
      },
      pricePerHour: 280,
      status: "available",
      image: DefaultPc
    },
    {
      id: 4,
      name: "VIP Station #1",
      category: "vip",
      specifications: { 
        cpu: "Intel i9-13900K", 
        gpu: "RTX 4090", 
        ram: "64GB DDR5", 
        monitor: "32\" 240Hz" 
      },
      pricePerHour: 500,
      status: "available",
      image: VipPc
    },
    {
      id: 5,
      name: "Gaming Station #4",
      category: "standard",
      specifications: { 
        cpu: "AMD Ryzen 5 5600X", 
        gpu: "RTX 3060 Ti", 
        ram: "16GB DDR4", 
        monitor: "24\" 144Hz" 
      },
      pricePerHour: 180,
      status: "available",
      image: DefaultPc
    },
    {
      id: 6,
      name: "Gaming Station #5",
      category: "premium",
      specifications: { 
        cpu: "Intel i7-12700K", 
        gpu: "RTX 4070", 
        ram: "32GB DDR4", 
        monitor: "27\" 165Hz" 
      },
      pricePerHour: 260,
      status: "maintenance",
      image: DefaultPc
    }
  ];
  
  export const mockServices = [
    { 
      id: 1, 
      name: "Энергетический напиток Monster", 
      category: "beverages", 
      price: 250, 
      available: true,
      description: "Классический энергетик для длительных игровых сессий"
    },
    { 
      id: 2, 
      name: "Гарнитура Gaming Pro", 
      category: "equipment", 
      price: 6999, 
      available: true,
      description: "Профессиональная игровая гарнитура с шумоподавлением"
    },
    { 
      id: 3, 
      name: "Геймпад Xbox Wireless", 
      category: "equipment", 
      price: 3999, 
      available: true,
      description: "Беспроводной геймпад для консольных игр на PC"
    },
    { 
      id: 4, 
      name: "Пицца Маргарита", 
      category: "food", 
      price: 699, 
      available: true,
      description: "Классическая пицца с томатным соусом и моцареллой"
    },
    { 
      id: 5, 
      name: "Coca-Cola 0.5L", 
      category: "beverages", 
      price: 99, 
      available: true,
      description: "Освежающий напиток"
    },
    { 
      id: 6, 
      name: "Механическая клавиатура", 
      category: "equipment", 
      price: 12999, 
      available: true,
      description: "Игровая механическая клавиатура с подсветкой"
    },
    { 
      id: 7, 
      name: "Бургер Гейм", 
      category: "food", 
      price: 350, 
      available: true,
      description: "Сочный бургер с говяжьей котлетой и овощами"
    },
    { 
      id: 8, 
      name: "Игровая мышь Pro", 
      category: "equipment", 
      price: 8999, 
      available: false,
      description: "Высокоточная игровая мышь (временно недоступна)"
    }
  ];
  
  export const mockNews = [
    {
      id: 1,
      title: "Новые RTX 4090 уже в клубе!",
      date: "2024-01-15",
      content: "Мы установили новые видеокарты RTX 4090 на наших VIP-станциях. Теперь вы можете играть в любые современные игры на максимальных настройках!",
      category: "equipment"
    },
    {
      id: 2,
      title: "Турнир по CS2 - 25 января",
      date: "2024-01-10",
      content: "Приглашаем всех любителей Counter-Strike 2 принять участие в нашем турнире. Призовой фонд 50,000 рублей!",
      category: "events"
    },
    {
      id: 3,
      title: "Скидка 20% для студентов",
      date: "2024-01-08",
      content: "С понедельника по четверг действует скидка 20% для студентов с 10:00 до 18:00. Предъявите студенческий билет!",
      category: "discount"
    }
  ];