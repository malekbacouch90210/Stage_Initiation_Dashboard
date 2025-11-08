// Toggle Sidebar
const toggleBtn = document.getElementById('toggleSidebar');
const sidebar = document.getElementById('sidebar');

toggleBtn.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
    
    // Mobile
    if (window.innerWidth <= 768) {
        sidebar.classList.toggle('active');
    }
});

// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
const themeIcon = themeToggle.querySelector('i');

// Load saved theme
const savedTheme = localStorage.getItem('iseTheme');
if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    themeIcon.classList.remove('bi-moon-stars');
    themeIcon.classList.add('bi-sun');
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    if (body.classList.contains('dark-mode')) {
        themeIcon.classList.remove('bi-moon-stars');
        themeIcon.classList.add('bi-sun');
        localStorage.setItem('iseTheme', 'dark');
    } else {
        themeIcon.classList.remove('bi-sun');
        themeIcon.classList.add('bi-moon-stars');
        localStorage.setItem('iseTheme', 'light');
    }
    
    // Update charts colors
    updateChartsForTheme();
});

// Chart.js Configuration
Chart.defaults.font.family = "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";

// Colors
const colors = {
    primary: '#CC9808',
    secondary: '#996C1F',
    accent: '#281157',
    iseBlue: '#0f4c81',
    success: '#10b981',
    warning: '#f59e0b',
    danger: '#ef4444'
};

// Enrollment Chart (Line Chart)
const enrollmentCtx = document.getElementById('enrollmentChart');
let enrollmentChart;

if (enrollmentCtx) {
    const enrollmentData = {
        labels: ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Sept', 'Octobre', 'Nov'],
        datasets: [{
            label: 'Nouvelles Inscriptions',
            data: [45, 52, 48, 65, 70, 85, 120, 95, 110, 88, 45],
            borderColor: colors.iseBlue,
            backgroundColor: 'rgba(15, 76, 129, 0.1)',
            borderWidth: 3,
            fill: true,
            tension: 0.4,
            pointRadius: 5,
            pointHoverRadius: 7,
            pointBackgroundColor: colors.primary,
            pointBorderColor: '#fff',
            pointBorderWidth: 2
        }]
    };

    enrollmentChart = new Chart(enrollmentCtx, {
        type: 'line',
        data: enrollmentData,
        options: {
            responsive: true,
            maintainAspectRatio: true,
            aspectRatio: 2.5,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        padding: 15,
                        font: {
                            size: 13,
                            weight: '600'
                        },
                        color: colors.iseBlue,
                        usePointStyle: true,
                        pointStyle: 'circle'
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: {
                        size: 14,
                        weight: 'bold'
                    },
                    bodyFont: {
                        size: 13
                    },
                    borderColor: colors.primary,
                    borderWidth: 1,
                    displayColors: true,
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + context.parsed.y + ' élèves';
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        font: {
                            size: 12
                        },
                        color: colors.secondary
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)',
                        drawBorder: false
                    }
                },
                x: {
                    ticks: {
                        font: {
                            size: 12
                        },
                        color: colors.secondary
                    },
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// Level Distribution Chart (Doughnut Chart)
const levelCtx = document.getElementById('levelChart');
let levelChart;

if (levelCtx) {
    const levelData = {
        labels: ['6ème', '5ème', '4ème', '3ème', '2nde', '1ère', 'Terminale'],
        datasets: [{
            label: 'Nombre d\'élèves',
            data: [125, 118, 132, 128, 115, 108, 121],
            backgroundColor: [
                colors.iseBlue,
                colors.primary,
                colors.secondary,
                colors.accent,
                '#4facfe',
                '#43e97b',
                '#fa709a'
            ],
            borderWidth: 3,
            borderColor: '#fff',
            hoverOffset: 15
        }]
    };

    levelChart = new Chart(levelCtx, {
        type: 'doughnut',
        data: levelData,
        options: {
            responsive: true,
            maintainAspectRatio: true,
            aspectRatio: 1.5,
            plugins: {
                legend: {
                    display: true,
                    position: 'right',
                    labels: {
                        padding: 15,
                        font: {
                            size: 13,
                            weight: '600'
                        },
                        color: colors.iseBlue,
                        usePointStyle: true,
                        pointStyle: 'circle',
                        generateLabels: function(chart) {
                            const data = chart.data;
                            return data.labels.map((label, i) => ({
                                text: label + ' (' + data.datasets[0].data[i] + ')',
                                fillStyle: data.datasets[0].backgroundColor[i],
                                hidden: false,
                                index: i
                            }));
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: {
                        size: 14,
                        weight: 'bold'
                    },
                    bodyFont: {
                        size: 13
                    },
                    borderColor: colors.primary,
                    borderWidth: 1,
                    callbacks: {
                        label: function(context) {
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((context.parsed / total) * 100).toFixed(1);
                            return context.label + ': ' + context.parsed + ' élèves (' + percentage + '%)';
                        }
                    }
                }
            }
        }
    });
}

// Payment Status Chart (Pie Chart)
const paymentCtx = document.getElementById('paymentChart');
let paymentChart;

if (paymentCtx) {
    const paymentData = {
        labels: ['Payé', 'En retard', 'Non payé'],
        datasets: [{
            data: [779, 48, 20],
            backgroundColor: [
                colors.success,
                colors.warning,
                colors.danger
            ],
            borderWidth: 3,
            borderColor: '#fff',
            hoverOffset: 10
        }]
    };

    paymentChart = new Chart(paymentCtx, {
        type: 'pie',
        data: paymentData,
        options: {
            responsive: true,
            maintainAspectRatio: true,
            aspectRatio: 1.8,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: {
                            size: 13,
                            weight: '600'
                        },
                        color: colors.iseBlue,
                        usePointStyle: true,
                        pointStyle: 'circle',
                        generateLabels: function(chart) {
                            const data = chart.data;
                            return data.labels.map((label, i) => ({
                                text: label + ' (' + data.datasets[0].data[i] + ')',
                                fillStyle: data.datasets[0].backgroundColor[i],
                                hidden: false,
                                index: i
                            }));
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: {
                        size: 14,
                        weight: 'bold'
                    },
                    bodyFont: {
                        size: 13
                    },
                    borderColor: colors.primary,
                    borderWidth: 1,
                    callbacks: {
                        label: function(context) {
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((context.parsed / total) * 100).toFixed(1);
                            return context.label + ': ' + context.parsed + ' élèves (' + percentage + '%)';
                        }
                    }
                }
            }
        }
    });
}

// Update charts for theme
function updateChartsForTheme() {
    const isDark = body.classList.contains('dark-mode');
    const textColor = isDark ? '#e2e8f0' : '#0f4c81';
    
    if (enrollmentChart) {
        enrollmentChart.options.plugins.legend.labels.color = textColor;
        enrollmentChart.options.scales.x.ticks.color = textColor;
        enrollmentChart.options.scales.y.ticks.color = textColor;
        enrollmentChart.options.scales.y.grid.color = isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)';
        enrollmentChart.update();
    }
    
    if (levelChart) {
        levelChart.options.plugins.legend.labels.color = textColor;
        levelChart.update();
    }
    
    if (paymentChart) {
        paymentChart.options.plugins.legend.labels.color = textColor;
        paymentChart.update();
    }
}

// Chart Period Selector
const chartPeriod = document.getElementById('chartPeriod');
if (chartPeriod) {
    chartPeriod.addEventListener('change', function() {
        const period = this.value;
        
        if (enrollmentChart) {
            let newData;
            let newLabels;
            
            switch(period) {
                case 'monthly':
                    newLabels = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sept', 'Oct', 'Nov'];
                    newData = [45, 52, 48, 65, 70, 85, 120, 95, 110, 88, 45];
                    break;
                case 'quarterly':
                    newLabels = ['T1 2025', 'T2 2025', 'T3 2025', 'T4 2025'];
                    newData = [145, 220, 315, 133];
                    break;
                case 'yearly':
                    newLabels = ['2021', '2022', '2023', '2024', '2025'];
                    newData = [650, 725, 798, 835, 813];
                    break;
            }
            
            enrollmentChart.data.labels = newLabels;
            enrollmentChart.data.datasets[0].data = newData;
            enrollmentChart.update('active');
        }
    });
}

// Mobile Menu
if (window.innerWidth <= 768) {
    document.addEventListener('click', (e) => {
        if (!sidebar.contains(e.target) && !toggleBtn.contains(e.target)) {
            sidebar.classList.remove('active');
        }
    });
}

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe stat cards
document.querySelectorAll('.stat-card, .chart-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'all 0.5s ease';
    observer.observe(card);
});

console.log('ISE Dashboard initialized successfully!');