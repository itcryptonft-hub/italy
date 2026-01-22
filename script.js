window.onerror = function (message, source, lineno, colno, error) {
    console.error('Global error caught:', message, 'at', source, lineno, colno, error);
    return false;
};

document.addEventListener('DOMContentLoaded', function () {
    try {
        const videoSlider = document.getElementById('video-slider');
        const videoCount = document.getElementById('video-count');
        const earnings = document.getElementById('earnings');
        const timeEstimate = document.getElementById('time-estimate');

        const videoSliderIntro = document.getElementById('video-slider-intro');
        const videoCountIntro = document.getElementById('video-count-intro');
        const earningsIntro = document.getElementById('earnings-intro');
        const timeEstimateIntro = document.getElementById('time-estimate-intro');

        const tickerContent = document.getElementById('ticker-content');

        const notificationPopup = document.getElementById('notification-popup');
        const notificationTitle = document.getElementById('notification-title');
        const notificationMessage = document.getElementById('notification-message');
        const notificationClose = document.getElementById('notification-close');
        const activeUsersCount = document.getElementById('active-users-count');


        const EURO_PER_VIDEO = 2;
        const AVG_VIDEO_LENGTH_MINUTES = 1;

        // Add event listeners to both sliders
        if (videoSlider) {
            videoSlider.addEventListener('input', function () {
                updateCalculator(this, videoCount, earnings, timeEstimate);
                updateSliderProgress(this);
            });
        }

        if (videoSliderIntro) {
            videoSliderIntro.addEventListener('input', function () {
                updateCalculator(this, videoCountIntro, earningsIntro, timeEstimateIntro);
                updateSliderProgress(this);
            });
        }

        function updateSliderProgress(slider) {
            if (!slider) return;

            const percent = (slider.value - slider.min) / (slider.max - slider.min) * 100;
            slider.style.setProperty('--slider-progress', `${percent}%`);
        }

        // Initialize both calculators
        if (videoSlider) {
            updateCalculator(videoSlider, videoCount, earnings, timeEstimate);
            updateSliderProgress(videoSlider);
        }

        if (videoSliderIntro) {
            updateCalculator(videoSliderIntro, videoCountIntro, earningsIntro, timeEstimateIntro);
            updateSliderProgress(videoSliderIntro);
        }

        function updateCalculator(slider, countElement, earningsElement, timeElement) {
            if (!slider || !countElement || !earningsElement || !timeElement) return;

            const numberOfVideos = parseInt(slider.value);

            countElement.textContent = numberOfVideos;

            const totalEarnings = numberOfVideos * EURO_PER_VIDEO;
            earningsElement.textContent = totalEarnings;

            const totalMinutes = numberOfVideos * AVG_VIDEO_LENGTH_MINUTES;
            let timeText = '';

            if (totalMinutes < 60) {
                timeText = `${totalMinutes} minuti`;
            } else {
                const hours = Math.floor(totalMinutes / 60);
                const minutes = totalMinutes % 60;

                if (minutes === 0) {
                    timeText = `${hours} or${hours > 1 ? 'e' : 'a'}`;
                } else {
                    timeText = `${hours} or${hours > 1 ? 'e' : 'a'} e ${minutes} minut${minutes > 1 ? 'i' : 'o'}`;
                }
            }

            timeElement.textContent = timeText;

            earningsElement.classList.add('highlight');
            setTimeout(() => {
                earningsElement.classList.remove('highlight');
            }, 300);
        }

        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();

                const targetId = this.getAttribute('href');
                if (targetId === '#') return;

                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 100,
                        behavior: 'smooth'
                    });
                }
            });
        });

        if (videoSlider) {
            videoSlider.addEventListener('mouseover', function () {
                this.style.cursor = 'pointer';
            });
        }

        const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
        const mobileNav = document.getElementById('mobile-nav');

        if (mobileMenuToggle && mobileNav) {
            mobileMenuToggle.addEventListener('click', function () {
                mobileNav.classList.toggle('active');
                document.body.classList.toggle('menu-open');
            });

            mobileNav.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', function () {
                    mobileNav.classList.remove('active');
                    document.body.classList.remove('menu-open');
                });
            });
        }

        if (videoSlider) {
            videoSlider.addEventListener('touchstart', function () {
                this.style.cursor = 'pointer';
            }, { passive: true });
        }

        const recentEarnings = [
            { name: 'Alex', amount: 15, timeAgo: '5 minuti fa' },
            { name: 'Maria', amount: 20, timeAgo: '7 minuti fa' },
            { name: 'John', amount: 30, timeAgo: '10 minuti fa' },
            { name: 'Emma', amount: 12, timeAgo: '15 minuti fa' },
            { name: 'David', amount: 25, timeAgo: '20 minuti fa' },
            { name: 'Sophie', amount: 18, timeAgo: '25 minuti fa' },
            { name: 'Michael', amount: 40, timeAgo: '30 minuti fa' },
            { name: 'Lisa', amount: 22, timeAgo: '35 minuti fa' }
        ];

        function populateEarningsTicker() {
            if (!tickerContent) {
                console.error('Ticker content element not found!');
                return;
            }


            tickerContent.innerHTML = '';


            const allItems = [...recentEarnings, ...recentEarnings]; // Duplicamos os elementos

            allItems.forEach(earning => {
                const tickerItem = document.createElement('div');
                tickerItem.className = 'ticker-item';
                tickerItem.innerHTML = `<strong>${earning.name}</strong> ha guadagnato <span class="amount">€${earning.amount}</span> ${earning.timeAgo}`;
                tickerContent.appendChild(tickerItem);
            });

            // Reiniciamos a animação
            tickerContent.style.animation = 'none';
            tickerContent.offsetHeight; // Forçamos um reflow para aplicação imediata
            tickerContent.style.animation = 'marquee 25s linear infinite';
        }

        // Preencher o ticker imediatamente
        populateEarningsTicker();

        // Verificação da inicialização do ticker
        setTimeout(() => {
            if (tickerContent && tickerContent.children.length === 0) {
                populateEarningsTicker();
            }
        }, 1000);

        // Atualizar o ticker com mais frequência
        setInterval(() => {
            const names = ['Alex', 'Maria', 'John', 'Emma', 'David', 'Sophie', 'Michael', 'Lisa', 'Anna', 'Peter', 'Kate'];
            const randomName = names[Math.floor(Math.random() * names.length)];
            const randomAmount = Math.floor(Math.random() * 30) + 10;

            recentEarnings.unshift({
                name: randomName,
                amount: randomAmount,
                timeAgo: 'proprio ora'
            });

            if (recentEarnings.length > 8) {
                recentEarnings.pop();
            }

            recentEarnings.forEach((earning, index) => {
                if (index > 0) {
                    if (earning.timeAgo === 'proprio ora') {
                        earning.timeAgo = '1 minuto fa';
                    } else if (earning.timeAgo.includes('minuto') || earning.timeAgo.includes('minuti')) {
                        const minutes = parseInt(earning.timeAgo.match(/\d+/)[0]);
                        earning.timeAgo = `${minutes + 5} minuti fa`;
                    }
                }
            });

            // Não reiniciamos a animação cada vez, apenas atualizamos os dados
            // populateEarningsTicker();

        }, 3000);

        const withdrawals = [
            { name: 'Alex', amount: 300, bonus: 10 },
            { name: 'Maria', amount: 250, bonus: 8 },
            { name: 'John', amount: 400, bonus: 15 },
            { name: 'Emma', amount: 350, bonus: 12 },
            { name: 'David', amount: 500, bonus: 20 }
        ];

        function showNotification(withdrawal) {
            if (!notificationPopup || !notificationTitle || !notificationMessage) return;

            notificationTitle.textContent = `${withdrawal.name} ha appena prelevato!`;
            notificationMessage.textContent = `${withdrawal.name} ha prelevato €${withdrawal.amount} e ha ricevuto un bonus di €${withdrawal.bonus}!`;

            notificationPopup.classList.add('show');

            setTimeout(() => {
                notificationPopup.classList.remove('show');
            }, 5000);
        }

        if (notificationClose) {
            notificationClose.addEventListener('click', function () {
                notificationPopup.classList.remove('show');
            });
        }

        setTimeout(() => {
            const randomWithdrawal = withdrawals[Math.floor(Math.random() * withdrawals.length)];
            showNotification(randomWithdrawal);
        }, 5000);

        setInterval(() => {
            const randomWithdrawal = withdrawals[Math.floor(Math.random() * withdrawals.length)];
            showNotification(randomWithdrawal);
        }, 10000);

        const calculatorCard = document.querySelector('.calculator-card');
        if (calculatorCard) {
            calculatorCard.addEventListener('mouseover', function () {
                this.style.transform = 'translateY(-5px)';
            });

            calculatorCard.addEventListener('mouseout', function () {
                this.style.transform = 'translateY(0)';
            });

            calculatorCard.addEventListener('click', function () {
                this.classList.add('pulse-animation');
                setTimeout(() => {
                    this.classList.remove('pulse-animation');
                }, 500);
            });
        }

        let lastValue = 0;
        if (videoSlider) {
            videoSlider.addEventListener('input', function () {
                if (parseInt(this.value) === 150 && lastValue < 150) {
                    const confettiCount = 100;
                    const container = document.querySelector('.calculator-body');

                    if (container) {
                        for (let i = 0; i < confettiCount; i++) {
                            const confetti = document.createElement('div');
                            confetti.className = 'confetti';
                            confetti.style.left = Math.random() * 100 + '%';
                            confetti.style.animationDelay = Math.random() * 5 + 's';
                            confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
                            container.appendChild(confetti);

                            setTimeout(() => {
                                confetti.remove();
                            }, 5000);
                        }
                    }
                }
                lastValue = parseInt(this.value);
            });
        }

        // Função para alterar dinamicamente o número de usuários ativos
        function setupActiveUsersCounter() {

            if (!activeUsersCount) {
                console.error('Active users count element not found!');
                return;
            }

            let count = 1248;
            // Definimos o valor inicial
            activeUsersCount.textContent = count.toLocaleString('it-IT');

            // Atualizamos o número a cada 2 segundos
            setInterval(() => {
                // Salvamos o valor atual ANTES da alteração
                const oldValue = count;

                // Geramos uma alteração aleatória de -5 a +20
                const change = Math.floor(Math.random() * 26) - 5;
                count += change;

                // Mudamos a cor dependendo da alteração
                if (count > oldValue) {
                    activeUsersCount.style.color = '#00cc66'; // Verde quando aumenta
                } else if (count < oldValue) {
                    activeUsersCount.style.color = '#ff6666'; // Vermelho quando diminui
                }

                // Atualizamos o texto
                activeUsersCount.textContent = count.toLocaleString('it-IT');

                // Adicionamos animação
                activeUsersCount.classList.add('highlight');
                setTimeout(() => {
                    activeUsersCount.classList.remove('highlight');
                    activeUsersCount.style.color = '';
                }, 500);
            }, 2000);
        }

        // Iniciamos a função
        setupActiveUsersCounter();
    } catch (error) {
        console.error('Error in main script:', error);
    }
});