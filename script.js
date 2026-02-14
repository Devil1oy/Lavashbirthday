document.addEventListener('DOMContentLoaded', function() {

    // --- НАСТРОЙКИ (только их и меняй) ---
    const friendName = "Дима";               // Имя твоего друга
    const friendAvatar = "avatar.jpg";        // Название файла с фото
    const friendLevel = 22;                   // Его возраст (уровень)
    // -------------------------------------

    // --- СПИСОК ДОСТИЖЕНИЙ (АЧИВОК) ---
    const achievements = [
        // Открытые (unlocked: true)
        {
            name: "Магнит",
            desc: "Притягивает удачу и хороших людей уже 10 лет. Лучшие друзья навечно!",
            icon: "🧲",
            unlocked: true
        },
        {
            name: "Миллениум",
            desc: "1000 часов в PUBG Mobile. Уважение от всех игроков Сосновки.",
            icon: "🎮",
            unlocked: true
        },
        {
            name: "Защитник",
            desc: "Стал военным. Теперь Родина в безопасности, а мы гордимся.",
            icon: "🎖️",
            unlocked: true
        },
        {
            name: "Крёстный отец",
            desc: "Повышение статуса: теперь официально Крёстный. Крестник в надёжных руках.",
            icon: "👶",
            unlocked: true
        },
        {
            name: "Неписаный красавец",
            desc: "Красота не требует слов. Это про него.",
            icon: "😎",
            unlocked: true
        },
        {
            name: "Легенда",
            desc: "Дожил до этого дня, сохранив чувство юмора и друзей. GG WP.",
            icon: "🏆",
            unlocked: true
        },

        // Закрытые (unlocked: false) - то, что ещё предстоит
        {
            name: "Бессмертный",
            desc: "Не проснулся после бухича. Режим 'Зомби' активирован.",
            icon: "🧟",
            unlocked: false
        },
        {
            name: "Инженер",
            desc: "Собрал компьютер мечты. Теперь можно и в танчики, и в работе помочь.",
            icon: "🖥️",
            unlocked: false
        },
        {
            name: "Ветеран",
            desc: "Достиг 23 лет. Новый уровень сложности разблокирован.",
            icon: "🎂",
            unlocked: false
        }
    ];

    // --- Устанавливаем имя и уровень друга ---
    document.getElementById('friendName').textContent = friendName;
    document.getElementById('friendAvatar').src = friendAvatar;

    // Обновляем уровень (находим бейдж и меняем текст)
    const levelBadge = document.querySelector('.level-badge');
    if (levelBadge) {
        levelBadge.textContent = `Уровень ${friendLevel}`;
    }

    // --- Функция для анимированного заполнения прогресс-баров ---
    function fillProgressBars() {
        const bars = [
            { element: document.getElementById('humorBar'), value: 100 },
            { element: document.getElementById('reliabilityBar'), value: 100 },
            { element: document.getElementById('coolnessBar'), value: 100 },
            { element: document.getElementById('beerBar'), value: 100 }
        ];

        setTimeout(() => {
            bars.forEach(bar => {
                if (bar.element) {
                    bar.element.style.width = bar.value + '%';
                    if (bar.element.id === 'humorBar') bar.element.textContent = bar.value + '%';
                    if (bar.element.id === 'reliabilityBar') bar.element.textContent = bar.value + '%';
                    if (bar.element.id === 'coolnessBar') bar.element.textContent = bar.value + '%';
                    if (bar.element.id === 'beerBar') bar.element.textContent = bar.value + '%';
                }
            });
        }, 100);
    }

    // --- Функция для отрисовки достижений ---
    function renderAchievements() {
        const grid = document.getElementById('achievementsGrid');
        if (!grid) return;

        grid.innerHTML = '';

        achievements.forEach(ach => {
            const card = document.createElement('div');
            card.className = `achievement-card ${ach.unlocked ? 'unlocked' : 'locked'}`;

            card.innerHTML = `
                <div class="achievement-icon">${ach.icon}</div>
                <div class="achievement-name">${ach.name}</div>
                <div class="achievement-desc">${ach.desc}</div>
            `;

            grid.appendChild(card);
        });
    }

    // --- Функция для показа модального окна ---
    function showCongrats() {
        const modal = document.getElementById('congratsModal');
        const modalMessage = document.getElementById('modalMessage');

        // Новое сообщение: просто +Rep
        modalMessage.textContent = `${friendName}, ты получил: +Rep`;

        modal.classList.add('show');
        launchConfetti();
    }

    // --- Конфетти ---
    function launchConfetti() {
        if (typeof confetti === 'undefined') {
            console.log("Конфетти не подключено, но всё работает");
            return;
        }

        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#ffd700', '#ffaa00', '#ffcc00', '#ffffff']
        });
    }

    // --- Закрытие модального окна ---
    function setupModalClose() {
        const modal = document.getElementById('congratsModal');
        const closeBtn = document.getElementById('closeModal');

        if (closeBtn) {
            closeBtn.addEventListener('click', function() {
                modal.classList.remove('show');
            });
        }

        modal.addEventListener('click', function(event) {
            if (event.target === modal) {
                modal.classList.remove('show');
            }
        });
    }

    // --- Кнопка подарка ---
    function setupGiftButton() {
        const giftBtn = document.getElementById('giftButton');
        if (giftBtn) {
            giftBtn.addEventListener('click', showCongrats);
        }
    }

    // --- Запуск ---
    function init() {
        renderAchievements();
        fillProgressBars();
        setupGiftButton();
        setupModalClose();
    }

    init();
});