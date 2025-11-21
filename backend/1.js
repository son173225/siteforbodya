
        document.addEventListener('DOMContentLoaded', function() {
            var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
            var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
                return new bootstrap.Tooltip(tooltipTriggerEl);
            });
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    e.preventDefault();
                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;
                    
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        window.scrollTo({
                            top: targetElement.offsetTop - 80,
                            behavior: 'smooth'
                        });
                    }
                });
            });
            
            // Обработка форм
            const forms = document.querySelectorAll('form');
            forms.forEach(form => {
                form.addEventListener('submit', function(e) {
                    e.preventDefault();
                    
                    // Простая валидация формы
                    const inputs = this.querySelectorAll('input[required], select[required], textarea[required]');
                    let isValid = true;
                    
                    inputs.forEach(input => {
                        if (!input.value.trim()) {
                            isValid = false;
                            input.classList.add('is-invalid');
                        } else {
                            input.classList.remove('is-invalid');
                            input.classList.add('is-valid');
                        }
                    });
                    
                    if (isValid) {
                        // Имитация успешной отправки
                        const submitBtn = this.querySelector('button[type="submit"]');
                        const originalText = submitBtn.textContent;
                        
                        submitBtn.textContent = 'Отправка...';
                        submitBtn.disabled = true;
                        
                        setTimeout(() => {
                            // Показываем уведомление об успехе
                            showNotification('Форма успешно отправлена!', 'success');
                            
                            // Сбрасываем форму
                            this.reset();
                            
                            // Убираем валидационные классы
                            inputs.forEach(input => {
                                input.classList.remove('is-valid');
                            });
                            
                            // Восстанавливаем кнопку
                            submitBtn.textContent = originalText;
                            submitBtn.disabled = false;
                            
                            // Закрываем модальное окно, если форма в нем
                            const modal = this.closest('.modal');
                            if (modal) {
                                const modalInstance = bootstrap.Modal.getInstance(modal);
                                if (modalInstance) {
                                    setTimeout(() => modalInstance.hide(), 1500);
                                }
                            }
                        }, 1500);
                    } else {
                        showNotification('Пожалуйста, заполните все обязательные поля', 'error');
                    }
                });
            });
            
            // Функция показа уведомлений
            function showNotification(message, type = 'info') {
                // Создаем элемент уведомления
                const notification = document.createElement('div');
                notification.className = `alert alert-${type === 'error' ? 'danger' : type} alert-dismissible fade show`;
                notification.style.cssText = `
                    position: fixed;
                    top: 100px;
                    right: 20px;
                    z-index: 9999;
                    min-width: 300px;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                `;
                notification.innerHTML = `
                    ${message}
                    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                `;
                
                document.body.appendChild(notification);
                
                // Автоматическое скрытие через 5 секунд
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.remove();
                    }
                }, 5000);
            }
            
            // Обработка кнопок "Записаться" у врачей
            document.querySelectorAll('.doctor-card .btn').forEach(button => {
                button.addEventListener('click', function() {
                    const card = this.closest('.doctor-card');
                    const doctorName = card.querySelector('.card-title').textContent;
                    const doctorSpecialty = card.querySelector('.text-muted').textContent;
                    
                    // Заполняем форму записи данными врача
                    const serviceSelect = document.querySelector('#service');
                    if (serviceSelect) {
                        serviceSelect.value = doctorSpecialty;
                    }
                    
                    // Показываем модальное окно записи
                    const appointmentModal = new bootstrap.Modal(document.getElementById('appointmentModal'));
                    appointmentModal.show();
                    
                    showNotification(`Выбран врач: ${doctorName} - ${doctorSpecialty}`, 'info');
                });
            });
            
            // Обработка выбора услуг в разделе цен
            document.querySelectorAll('.price-card .btn').forEach(button => {
                button.addEventListener('click', function() {
                    const card = this.closest('.price-card');
                    const serviceName = card.querySelector('.card-header h4').textContent;
                    const servicePrice = card.querySelector('.card-title').textContent;
                    
                    // Заполняем форму данными услуги
                    const serviceSelect = document.querySelector('#service');
                    if (serviceSelect) {
                        // Ищем подходящий вариант в селекте
                        for (let option of serviceSelect.options) {
                            if (option.text.includes(serviceName) || serviceName.includes(option.text)) {
                                serviceSelect.value = option.value;
                                break;
                            }
                        }
                    }
                    
                    showNotification(`Выбрана услуга: ${serviceName} ${servicePrice}`, 'info');
                    
                    // Прокручиваем к форме записи
                    document.querySelector('#contacts').scrollIntoView({
                        behavior: 'smooth'
                    });
                });
            });
            
            // Анимация появления элементов при скролле
            const animateOnScroll = function() {
                const elements = document.querySelectorAll('.service-card, .doctor-card, .price-card, .testimonial-card');
                
                elements.forEach(element => {
                    const elementTop = element.getBoundingClientRect().top;
                    const elementVisible = 150;
                    
                    if (elementTop < window.innerHeight - elementVisible) {
                        element.style.opacity = "1";
                        element.style.transform = "translateY(0)";
                    }
                });
            };
            
            // Устанавливаем начальные стили для анимации
            const animatedElements = document.querySelectorAll('.service-card, .doctor-card, .price-card, .testimonial-card');
            animatedElements.forEach(element => {
                element.style.opacity = "0";
                element.style.transform = "translateY(30px)";
                element.style.transition = "opacity 0.6s ease, transform 0.6s ease";
            });
            
            // Запускаем анимацию при загрузке и скролле
            window.addEventListener('load', animateOnScroll);
            window.addEventListener('scroll', animateOnScroll);
            
            // Обработчик для кнопки подписки в футере
            const subscribeBtn = document.querySelector('.footer .btn-primary-custom');
            if (subscribeBtn) {
                subscribeBtn.addEventListener('click', function() {
                    const emailInput = this.previousElementSibling;
                    if (emailInput && emailInput.value) {
                        const email = emailInput.value;
                        if (validateEmail(email)) {
                            showNotification('Спасибо за подписку!', 'success');
                            emailInput.value = '';
                        } else {
                            showNotification('Пожалуйста, введите корректный email', 'error');
                        }
                    } else {
                        showNotification('Пожалуйста, введите email', 'error');
                    }
                });
            }
            
            // Функция валидации email
            function validateEmail(email) {
                const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                return re.test(email);
            }
            
            // Добавляем интерактивность для иконок социальных сетей
            document.querySelectorAll('.social-icon').forEach(icon => {
                icon.addEventListener('mouseenter', function() {
                    this.style.transform = 'scale(1.2)';
                    this.style.transition = 'transform 0.3s ease';
                });
                
                icon.addEventListener('mouseleave', function() {
                    this.style.transform = 'scale(1)';
                });
            });
            
            // Счетчик статистики с анимацией
            const counters = document.querySelectorAll('#about .card h3');
            let animated = false;
            
            function animateCounters() {
                if (animated) return;
                
                const aboutSection = document.getElementById('about');
                const sectionTop = aboutSection.getBoundingClientRect().top;
                
                if (sectionTop < window.innerHeight - 100) {
                    animated = true;
                    
                    counters.forEach(counter => {
                        const target = parseInt(counter.textContent);
                        let current = 0;
                        const increment = target / 100;
                        const timer = setInterval(() => {
                            current += increment;
                            if (current >= target) {
                                current = target;
                                clearInterval(timer);
                            }
                            counter.textContent = Math.floor(current) + (counter.textContent.includes('+') ? '+' : '');
                        }, 20);
                    });
                }
            }
            
            window.addEventListener('scroll', animateCounters);
            
            console.log('DentalCare website JS loaded successfully!');
        });
