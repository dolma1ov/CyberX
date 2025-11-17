import React, { createContext, useContext, useState, useEffect } from 'react';
import defaultPcImg from '../assets/computerPc/defaultPc.png'
import vipPcImg from '../assets/computerPc/vipPc.png'

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [currentPage, setCurrentPage] = useState('home');
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('cyberclub_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  
  const [bookings, setBookings] = useState(() => {
    const savedBookings = localStorage.getItem('cyberclub_bookings');
    return savedBookings ? JSON.parse(savedBookings) : [];
  });

  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem('cyberclub_users');
    return savedUsers ? JSON.parse(savedUsers) : [];
  });

  useEffect(() => {
    localStorage.setItem('cyberclub_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('cyberclub_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('cyberclub_users', JSON.stringify(users));
  }, [users]);

  const navigate = (page) => setCurrentPage(page);

  const login = (credentials) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (credentials.username === 'admin' && credentials.password === 'admin123') {
          const adminUser = { 
            id: 1, 
            username: 'admin', 
            email: 'admin@cyberclub.com', 
            role: 'admin', 
            bonusPoints: 0 
          };
          setUser(adminUser);
          resolve(adminUser);
          return;
        }
        
        const foundUser = users.find(u => 
          u.username.toLowerCase() === credentials.username.toLowerCase() && 
          u.password === credentials.password
        );
        
        if (foundUser) {
          setUser(foundUser);
          resolve(foundUser);
        } else {
          reject(new Error('Неверное имя пользователя или пароль'));
        }
      }, 1000);
    });
  };

  const register = (userData) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const existingUser = users.find(u => 
          u.username.toLowerCase() === userData.username.toLowerCase()
        );
        
        if (existingUser) {
          reject(new Error('Пользователь с таким именем уже существует'));
          return;
        }

        const existingEmail = users.find(u => 
          u.email.toLowerCase() === userData.email.toLowerCase()
        );
        
        if (existingEmail) {
          reject(new Error('Этот email уже используется'));
          return;
        }

        const newUser = {
          id: Date.now(),
          username: userData.username,
          password: userData.password,
          email: userData.email,
          phone: userData.phone,
          role: 'user',
          bonusPoints: 100,
          registrationDate: new Date().toISOString()
        };
        
        const updatedUsers = [...users, newUser];
        setUsers(updatedUsers);
        setUser(newUser);
        resolve(newUser);
      }, 1000);
    });
  };

  const logout = () => {
    setUser(null);
    navigate('home');
  };

  const addBooking = (booking) => {
    const newBooking = {
      ...booking,
      id: Date.now(),
      userId: user?.id,
      status: 'confirmed',
      createdAt: new Date().toISOString()
    };
    setBookings([...bookings, newBooking]);
    return newBooking;
  };

  const updateUser = (updatedUserData) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          // Проверка email на уникальность (если он изменился)
          if (updatedUserData.email !== user.email) {
            const emailExists = users.find(u => 
              u.id !== updatedUserData.id && 
              u.email.toLowerCase() === updatedUserData.email.toLowerCase()
            );
            if (emailExists) {
              reject(new Error('Этот email уже используется другим пользователем'));
              return;
            }
          }
  
          // Обновление в массиве пользователей
          const updatedUsers = users.map(u => 
            u.id === updatedUserData.id ? updatedUserData : u
          );
          setUsers(updatedUsers);
          
          // Обновление текущего пользователя
          setUser(updatedUserData);
          
          resolve(updatedUserData);
        } catch (error) {
          reject(error);
        }
      }, 1000);
    });
  };
  
  const cancelBooking = (bookingId) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const booking = bookings.find(b => b.id === bookingId);
          
          if (!booking) {
            reject(new Error('Бронирование не найдено'));
            return;
          }
  
          if (booking.status !== 'confirmed') {
            reject(new Error('Можно отменить только подтвержденные бронирования'));
            return;
          }
  
          // Обновляем статус бронирования
          const updatedBookings = bookings.map(b => 
            b.id === bookingId ? { ...b, status: 'cancelled' } : b
          );
          setBookings(updatedBookings);
          
          resolve({ success: true });
        } catch (error) {
          reject(error);
        }
      }, 1000);
    });
  };
  
  const deleteBooking = (bookingId) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const updatedBookings = bookings.filter(b => b.id !== bookingId);
          setBookings(updatedBookings);
          resolve({ success: true });
        } catch (error) {
          reject(error);
        }
      }, 1000);
    });
  };

  const mockComputers = [
    {
      id: 1, name: "Gaming Station #1", category: "premium",
      specifications: { cpu: "Intel i9-12900K", gpu: "RTX 4080", ram: "32GB DDR4", monitor: "27\" 144Hz" },
      pricePerHour: 300, status: "available", image: defaultPcImg
    },
    {
      id: 2, name: "Gaming Station #2", category: "standard",
      specifications: { cpu: "Intel i7-11700K", gpu: "RTX 3070", ram: "16GB DDR4", monitor: "24\" 144Hz" },
      pricePerHour: 200, status: "available", image: defaultPcImg
    },
    {
      id: 3, name: "Gaming Station #3", category: "premium",
      specifications: { cpu: "AMD Ryzen 9 5900X", gpu: "RTX 4070 Ti", ram: "32GB DDR4", monitor: "27\" 165Hz" },
      pricePerHour: 280, status: "available", image: defaultPcImg
    },
    {
      id: 4, name: "VIP Station #1", category: "vip",
      specifications: { cpu: "Intel i9-13900K", gpu: "RTX 4090", ram: "64GB DDR5", monitor: "32\" 240Hz" },
      pricePerHour: 500, status: "available", image: vipPcImg
    }
  ];

  const mockServices = [
    { id: 1, name: "Энергетический напиток", category: "beverages", price: 150, available: true },
    { id: 2, name: "Гарнитура Gaming Pro", category: "equipment", price: 100, available: true },
    { id: 3, name: "Геймпад Xbox", category: "equipment", price: 80, available: true },
    { id: 4, name: "Пицца Маргарита", category: "food", price: 450, available: true }
  ];

  return (
    <AppContext.Provider value={{
      currentPage, 
      navigate, 
      user, 
      bookings, 
      users, 
      login, 
      register, 
      logout, 
      addBooking,
      updateUser,
      cancelBooking,
      deleteBooking,
      computers: mockComputers, 
      services: mockServices
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};