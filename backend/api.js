// api.js - Эмуляция серверного API
class SexWifeAPI {
    constructor() {
        this.baseURL = window.location.origin;
        this.init();
    }

    init() {
        // Инициализация базы данных в localStorage если её нет
        if (!localStorage.getItem('sexwife_database')) {
            const initialData = {
                users: [
                    {
                        id: "1",
                        name: "Иван Петров",
                        email: "ivan@example.com",
                        phone: "+79991234567",
                        password: "password123",
                        registrationDate: "2024-01-15T10:30:00.000Z",
                        appointments: ["1", "2"]
                    },
                    {
                        id: "2", 
                        name: "Мария Сидорова",
                        email: "maria@example.com", 
                        phone: "+79997654321",
                        password: "password123",
                        registrationDate: "2024-01-20T14:15:00.000Z",
                        appointments: ["3"]
                    }
                ],
                appointments: [
                    {
                        id: "1",
                        userId: "1",
                        doctorName: "Алина Волонтёрова",
                        service: "Консультация",
                        date: "2024-02-01T10:00:00.000Z",
                        status: "completed"
                    },
                    {
                        id: "2",
                        userId: "1", 
                        doctorName: "Алексей Сексуален",
                        service: "Протезирование", 
                        date: "2024-02-15T14:30:00.000Z",
                        status: "confirmed"
                    },
                    {
                        id: "3",
                        userId: "2",
                        doctorName: "Ольга Вагина", 
                        service: "Хирургическое лечение",
                        date: "2024-02-10T11:00:00.000Z", 
                        status: "pending"
                    }
                ],
                doctors: [
                    {
                        id: "1",
                        name: "Алина Волонтёрова",
                        specialty: "Стоматолог-терапевт", 
                        experience: "12 лет",
                        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                    },
                    {
                        id: "2",
                        name: "Алексей Сексуален",
                        specialty: "Стоматолог-ортопед",
                        experience: "15 years",
                        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                    },
                    {
                        id: "3", 
                        name: "Ольга Вагина",
                        specialty: "Стоматолог-хирург",
                        experience: "10 лет",
                        image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                    },
                    {
                        id: "4",
                        name: "Давид Инвокеров", 
                        specialty: "Ортодонт",
                        experience: "8 лет",
                        image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                    }
                ],
                services: [
                    {
                        id: "1",
                        name: "Терапевтическая стоматология",
                        description: "Лечение кариеса, пульпита, периодонтита и других заболеваний зубов.",
                        icon: "bi-tooth",
                        price: "от 2 000 ₽"
                    },
                    {
                        id: "2", 
                        name: "Ортопедическая стоматология",
                        description: "Протезирование зубов: коронки, мосты, виниры, съемные протезы.",
                        icon: "bi-prescription2",
                        price: "от 15 000 ₽"
                    },
                    {
                        id: "3",
                        name: "Хирургическая стоматология", 
                        description: "Удаление зубов, имплантация, костная пластика, лечение воспалений.",
                        icon: "bi-bandaid", 
                        price: "от 5 000 ₽"
                    },
                    {
                        id: "4",
                        name: "Эстетическая стоматология",
                        description: "Отбеливание, виниры, художественная реставрация, исправление прикуса.", 
                        icon: "bi-star",
                        price: "от 8 000 ₽"
                    },
                    {
                        id: "5",
                        name: "Гигиена и профилактика",
                        description: "Профессиональная чистка, фторирование, герметизация фиссур.",
                        icon: "bi-shield-check", 
                        price: "от 3 000 ₽"
                    },
                    {
                        id: "6",
                        name: "Имплантация",
                        description: "Установка зубных имплантов, одномоментная и двухэтапная имплантация.",
                        icon: "bi-arrow-clockwise",
                        price: "от 25 000 ₽"
                    }
                ]
            };
            this.saveToDatabase(initialData);
        }
    }

    // Получить все данные
    async getData() {
        return new Promise((resolve) => {
            setTimeout(() => {
                const data = JSON.parse(localStorage.getItem('sexwife_database') || '{}');
                resolve(data);
            }, 300); // Имитация задержки сети
        });
    }

    // Сохранить данные
    async saveData(data) {
        return new Promise((resolve) => {
            setTimeout(() => {
                this.saveToDatabase(data);
                resolve({ success: true, message: 'Данные сохранены' });
            }, 300);
        });
    }

    // Вход пользователя
    async login(credentials) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const data = JSON.parse(localStorage.getItem('sexwife_database'));
                const user = data.users.find(u => 
                    u.email === credentials.email && u.password === credentials.password
                );

                if (user) {
                    const { password, ...userWithoutPassword } = user;
                    resolve({
                        success: true,
                        user: userWithoutPassword,
                        token: btoa(JSON.stringify(userWithoutPassword)),
                        message: 'Вход выполнен успешно'
                    });
                } else {
                    resolve({
                        success: false,
                        message: 'Неверный email или пароль'
                    });
                }
            }, 500);
        });
    }

    // Регистрация пользователя
    async register(userData) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const data = JSON.parse(localStorage.getItem('sexwife_database'));
                
                // Проверяем, существует ли пользователь
                const existingUser = data.users.find(u => u.email === userData.email);
                if (existingUser) {
                    resolve({
                        success: false,
                        message: 'Пользователь с таким email уже существует'
                    });
                    return;
                }

                // Создаем нового пользователя
                const newUser = {
                    id: 'user_' + Date.now(),
                    ...userData,
                    registrationDate: new Date().toISOString(),
                    appointments: []
                };

                data.users.push(newUser);
                this.saveToDatabase(data);

                const { password, ...userWithoutPassword } = newUser;
                resolve({
                    success: true,
                    user: userWithoutPassword,
                    token: btoa(JSON.stringify(userWithoutPassword)),
                    message: 'Регистрация прошла успешно'
                });
            }, 500);
        });
    }

    // Создать запись на прием
    async createAppointment(appointmentData) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const data = JSON.parse(localStorage.getItem('sexwife_database'));
                
                const newAppointment = {
                    id: 'appt_' + Date.now(),
                    ...appointmentData,
                    createdAt: new Date().toISOString()
                };

                data.appointments.push(newAppointment);

                // Добавляем ID записи к пользователю
                const user = data.users.find(u => u.id === appointmentData.userId);
                if (user) {
                    user.appointments.push(newAppointment.id);
                }

                this.saveToDatabase(data);

                resolve({
                    success: true,
                    appointment: newAppointment,
                    message: 'Запись создана успешно'
                });
            }, 400);
        });
    }

    // Получить записи пользователя
    async getUserAppointments(userId) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const data = JSON.parse(localStorage.getItem('sexwife_database'));
                const userAppointments = data.appointments.filter(apt => apt.userId === userId);
                resolve(userAppointments);
            }, 300);
        });
    }

    // Внутренний метод для сохранения в localStorage
    saveToDatabase(data) {
        localStorage.setItem('sexwife_database', JSON.stringify(data));
    }

    // Экспорт данных (для админки)
    async exportData() {
        const data = JSON.parse(localStorage.getItem('sexwife_database'));
        return {
            success: true,
            data: data,
            timestamp: new Date().toISOString()
        };
    }
}

// Создаем глобальный экземпляр API
window.SexWifeAPI = new SexWifeAPIAPI();