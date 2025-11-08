// Sample Teachers Data
const teachersData = [
    { id: 'ISET001', name: 'Dr. Mohamed Khalil', subject: 'Mathématiques', secondarySubjects: ['Physique'], qualification: 'Doctorat', experience: 15, status: 'fulltime', hours: 24, email: 'mohamed.khalil@ise.tn', phone: '+216 20 111 222', address: 'Tunis', hireDate: '2010-09-01', notes: 'Spécialisé en algèbre et géométrie' },
    { id: 'ISET002', name: 'Mme. Fatima Ben Salah', subject: 'Français', secondarySubjects: ['Littérature'], qualification: 'Master', experience: 12, status: 'fulltime', hours: 22, email: 'fatima.bensalah@ise.tn', phone: '+216 22 333 444', address: 'Ariana', hireDate: '2013-09-01', notes: 'Ancienne professeure à Paris' },
    { id: 'ISET003', name: 'M. Ahmed Trabelsi', subject: 'Physique', secondarySubjects: ['Chimie'], qualification: 'Agrégation', experience: 18, status: 'fulltime', hours: 25, email: 'ahmed.trabelsi@ise.tn', phone: '+216 24 555 666', address: 'Ben Arous', hireDate: '2008-09-01', notes: 'Expert en physique quantique' },
    { id: 'ISET004', name: 'Mme. Sarah Johnson', subject: 'Anglais', secondarySubjects: [], qualification: 'Master', experience: 8, status: 'fulltime', hours: 20, email: 'sarah.johnson@ise.tn', phone: '+216 26 777 888', address: 'Tunis', hireDate: '2017-09-01', notes: 'Native speaker, USA' },
    { id: 'ISET005', name: 'M. Karim Mansour', subject: 'Histoire-Géographie', secondarySubjects: ['Éducation civique'], qualification: 'CAPES', experience: 10, status: 'fulltime', hours: 23, email: 'karim.mansour@ise.tn', phone: '+216 28 999 000', address: 'La Marsa', hireDate: '2015-09-01', notes: 'Passionné d\'histoire contemporaine' },
    { id: 'ISET006', name: 'Mme. Leila Gharbi', subject: 'SVT', secondarySubjects: [], qualification: 'Master', experience: 7, status: 'parttime', hours: 15, email: 'leila.gharbi@ise.tn', phone: '+216 21 234 567', address: 'Carthage', hireDate: '2018-09-01', notes: 'Biologiste marine' },
    { id: 'ISET007', name: 'M. Rami Bouazizi', subject: 'Sport', secondarySubjects: [], qualification: 'Licence', experience: 5, status: 'fulltime', hours: 18, email: 'rami.bouazizi@ise.tn', phone: '+216 23 456 789', address: 'Sousse', hireDate: '2020-09-01', notes: 'Ancien athlète professionnel' },
    { id: 'ISET008', name: 'Mme. Nadia Khelifi', subject: 'Arts', secondarySubjects: ['Musique'], qualification: 'Master', experience: 9, status: 'parttime', hours: 12, email: 'nadia.khelifi@ise.tn', phone: '+216 25 678 901', address: 'Sidi Bou Said', hireDate: '2016-09-01', notes: 'Artiste peintre reconnue' },
    { id: 'ISET009', name: 'Dr. Youssef Hamdi', subject: 'Mathématiques', secondarySubjects: [], qualification: 'Doctorat', experience: 20, status: 'fulltime', hours: 22, email: 'youssef.hamdi@ise.tn', phone: '+216 27 890 123', address: 'Tunis', hireDate: '2005-09-01', notes: 'Directeur pédagogique' },
    { id: 'ISET010', name: 'Mme. Amira Sassi', subject: 'Anglais', secondarySubjects: [], qualification: 'Master', experience: 6, status: 'parttime', hours: 14, email: 'amira.sassi@ise.tn', phone: '+216 29 012 345', address: 'Nabeul', hireDate: '2019-09-01', notes: 'Spécialisée TOEFL' }
];

let currentPage = 1;
const itemsPerPage = 10;
let filteredTeachers = [...teachersData];
let currentView = 'grid';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderView();
    setupEventListeners();
    initCharts();
});

// Render Grid or Table View
function renderView() {
    if (currentView === 'grid') {
        renderGrid();
    } else {
        renderTable();
    }
}

// Render Grid View
function renderGrid() {
    const grid = document.getElementById('teachersGrid');
    
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageTeachers = filteredTeachers.slice(start, end);
    
    grid.innerHTML = pageTeachers.map(teacher => {
        const initials = teacher.name.split(' ').map(n => n[0]).join('');
        const hoursPercent = (teacher.hours / 40) * 100;
        
        return `
            <div class="teacher-card">
                <div class="teacher-header">
                    <div class="teacher-avatar">${initials}</div>
                    <div class="teacher-info">
                        <div class="teacher-name">${teacher.name}</div>
                        <div class="teacher-id">${teacher.id}</div>
                    </div>
                </div>
                
                <div class="subject-tags">
                    <span class="subject-tag"><i class="bi bi-book"></i> ${teacher.subject}</span>
                    ${teacher.secondarySubjects.map(s => `<span class="subject-tag">${s}</span>`).join('')}
                </div>
                
                <div class="teacher-details">
                    <div class="detail-row">
                        <i class="bi bi-mortarboard"></i>
                        <span class="detail-label">Qualification:</span>
                        <span class="detail-value">${teacher.qualification}</span>
                    </div>
                    <div class="detail-row">
                        <i class="bi bi-clock-history"></i>
                        <span class="detail-label">Expérience:</span>
                        <span class="detail-value">${teacher.experience} ans</span>
                    </div>
                    <div class="detail-row">
                        <i class="bi bi-envelope"></i>
                        <span class="detail-label">Email:</span>
                        <span class="detail-value" style="font-size: 12px;">${teacher.email}</span>
                    </div>
                    <div class="detail-row">
                        <i class="bi bi-telephone"></i>
                        <span class="detail-label">Téléphone:</span>
                        <span class="detail-value">${teacher.phone}</span>
                    </div>
                </div>
                
                <div class="detail-row" style="margin-top: 10px;">
                    <i class="bi bi-briefcase"></i>
                    <span class="status-badge ${teacher.status}">
                        ${teacher.status === 'fulltime' ? 'Temps plein' : 'Temps partiel'}
                    </span>
                </div>
                
                <div class="hours-indicator">
                    <div class="hours-bar">
                        <div class="hours-fill" style="width: ${hoursPercent}%"></div>
                    </div>
                    <span class="hours-text">${teacher.hours}h/sem</span>
                </div>
                
                <div class="teacher-card-actions">
                    <button class="card-action-btn primary" onclick="viewTeacher('${teacher.id}')">
                        <i class="bi bi-eye"></i> Voir
                    </button>
                    <button class="card-action-btn secondary" onclick="editTeacher('${teacher.id}')">
                        <i class="bi bi-pencil"></i> Modifier
                    </button>
                    <button class="card-action-btn danger" onclick="deleteTeacher('${teacher.id}')">
                        <i class="bi bi-trash"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');
    
    updateTeacherCount();
}

// Render Table View
function renderTable() {
    const tbody = document.getElementById('teachersTableBody');
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageTeachers = filteredTeachers.slice(start, end);
    
    tbody.innerHTML = pageTeachers.map(teacher => `
        <tr>
            <td><input type="checkbox" class="teacher-checkbox" data-id="${teacher.id}"></td>
            <td><span class="student-id">${teacher.id}</span></td>
            <td><strong>${teacher.name}</strong></td>
            <td>${teacher.subject}${teacher.secondarySubjects.length > 0 ? ', ' + teacher.secondarySubjects.join(', ') : ''}</td>
            <td>${teacher.qualification}</td>
            <td>${teacher.experience} ans</td>
            <td>
                <span class="status-badge ${teacher.status}">
                    ${teacher.status === 'fulltime' ? 'Temps plein' : 'Temps partiel'}
                </span>
            </td>
            <td><strong>${teacher.hours}h</strong></td>
            <td>${teacher.phone}</td>
            <td>
                <div class="action-btns">
                    <button class="action-btn-table view" onclick="viewTeacher('${teacher.id}')" title="Voir détails">
                        <i class="bi bi-eye"></i>
                    </button>
                    <button class="action-btn-table edit" onclick="editTeacher('${teacher.id}')" title="Modifier">
                        <i class="bi bi-pencil"></i>
                    </button>
                    <button class="action-btn-table delete" onclick="deleteTeacher('${teacher.id}')" title="Supprimer">
                        <i class="bi bi-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
    
    updatePagination();
    updateTeacherCount();
}

// Update Pagination
function updatePagination() {
    const totalPages = Math.ceil(filteredTeachers.length / itemsPerPage);
    document.getElementById('pageInfo').textContent = `Page ${currentPage} sur ${totalPages}`;
    
    document.getElementById('prevPage').disabled = currentPage === 1;
    document.getElementById('nextPage').disabled = currentPage === totalPages;
}

// Update Teacher Count
function updateTeacherCount() {
    const countElement = document.getElementById('teacherCount');
    if (countElement) {
        countElement.textContent = 
            `Affichage de ${filteredTeachers.length} enseignant${filteredTeachers.length > 1 ? 's' : ''}`;
    }
}

// Setup Event Listeners
function setupEventListeners() {
    // View Toggle
    document.getElementById('gridViewBtn').addEventListener('click', () => {
        currentView = 'grid';
        document.getElementById('gridViewBtn').classList.add('active');
        document.getElementById('tableViewBtn').classList.remove('active');
        document.getElementById('teachersGrid').style.display = 'grid';
        document.getElementById('teachersTable').style.display = 'none';
        renderGrid();
    });
    
    document.getElementById('tableViewBtn').addEventListener('click', () => {
        currentView = 'table';
        document.getElementById('tableViewBtn').classList.add('active');
        document.getElementById('gridViewBtn').classList.remove('active');
        document.getElementById('teachersGrid').style.display = 'none';
        document.getElementById('teachersTable').style.display = 'block';
        renderTable();
    });
    
    // Pagination
    document.getElementById('prevPage').addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            renderView();
        }
    });
    
    document.getElementById('nextPage').addEventListener('click', () => {
        const totalPages = Math.ceil(filteredTeachers.length / itemsPerPage);
        if (currentPage < totalPages) {
            currentPage++;
            renderView();
        }
    });
    
    // Search
    document.getElementById('searchTeacher').addEventListener('input', applyFilters);
    
    // Filters
    document.getElementById('filterSubject').addEventListener('change', applyFilters);
    document.getElementById('filterStatus').addEventListener('change', applyFilters);
    document.getElementById('sortBy').addEventListener('change', applySort);
    
    // Modal
    document.getElementById('addTeacherBtn').addEventListener('click', openModal);
    document.getElementById('closeModal').addEventListener('click', closeModal);
    document.getElementById('cancelBtn').addEventListener('click', closeModal);
    document.getElementById('closeViewModal')?.addEventListener('click', closeViewModal);
    
    // Form Submit
    document.getElementById('addTeacherForm').addEventListener('submit', (e) => {
        e.preventDefault();
        addTeacher(e.target);
    });
    
    // Export
    document.getElementById('exportBtn').addEventListener('click', exportData);
    
    // Select All
    const selectAll = document.getElementById('selectAll');
    if (selectAll) {
        selectAll.addEventListener('change', (e) => {
            const checkboxes = document.querySelectorAll('.teacher-checkbox');
            checkboxes.forEach(cb => cb.checked = e.target.checked);
        });
    }
}

// Apply Filters
function applyFilters() {
    const searchTerm = document.getElementById('searchTeacher').value.toLowerCase();
    const subjectFilter = document.getElementById('filterSubject').value;
    const statusFilter = document.getElementById('filterStatus').value;
    
    filteredTeachers = teachersData.filter(teacher => {
        const matchesSearch = 
            teacher.name.toLowerCase().includes(searchTerm) ||
            teacher.id.toLowerCase().includes(searchTerm) ||
            teacher.subject.toLowerCase().includes(searchTerm) ||
            teacher.email.toLowerCase().includes(searchTerm);
        
        const matchesSubject = subjectFilter === 'all' || 
            teacher.subject === subjectFilter || 
            teacher.secondarySubjects.includes(subjectFilter);
            
        const matchesStatus = statusFilter === 'all' || teacher.status === statusFilter;
        
        return matchesSearch && matchesSubject && matchesStatus;
    });
    
    currentPage = 1;
    applySort();
    renderView();
}

// Apply Sort
function applySort() {
    const sortBy = document.getElementById('sortBy').value;
    
    filteredTeachers.sort((a, b) => {
        switch(sortBy) {
            case 'name':
                return a.name.localeCompare(b.name);
            case 'subject':
                return a.subject.localeCompare(b.subject);
            case 'experience':
                return b.experience - a.experience;
            case 'hours':
                return b.hours - a.hours;
            default:
                return 0;
        }
    });
    
    renderView();
}

// Modal Functions
function openModal() {
    document.getElementById('addTeacherModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('addTeacherModal').classList.remove('active');
    document.body.style.overflow = 'auto';
    document.getElementById('addTeacherForm').reset();
}

function closeViewModal() {
    document.getElementById('viewTeacherModal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

// CRUD Functions
function addTeacher(form) {
    const formData = new FormData(form);
    
    const newTeacher = {
        id: 'ISET' + String(teachersData.length + 1).padStart(3, '0'),
        name: formData.get('name'),
        subject: formData.get('subject'),
        secondarySubjects: formData.get('secondarySubjects') ? formData.get('secondarySubjects').split(',').map(s => s.trim()) : [],
        qualification: formData.get('qualification'),
        experience: parseInt(formData.get('experience')),
        status: formData.get('status'),
        hours: parseInt(formData.get('hours')),
        email: formData.get('email'),
        phone: formData.get('phone'),
        address: formData.get('address'),
        hireDate: formData.get('hireDate'),
        notes: formData.get('notes')
    };
    
    teachersData.unshift(newTeacher);
    filteredTeachers = [...teachersData];
    
    showNotification('Enseignant ajouté avec succès!', 'success');
    closeModal();
    renderView();
    updateCharts();
}

function viewTeacher(id) {
    const teacher = teachersData.find(t => t.id === id);
    if (!teacher) return;
    
    const initials = teacher.name.split(' ').map(n => n[0]).join('');
    const modal = document.getElementById('viewTeacherModal');
    const body = document.getElementById('teacherDetailsBody');
    
    body.innerHTML = `
        <div class="detail-section" style="background: linear-gradient(135deg, var(--ise-blue), var(--primary)); color: white;">
            <div style="display: flex; align-items: center; gap: 20px;">
                <div style="width: 80px; height: 80px; border-radius: 50%; background: white; color: var(--ise-blue); display: flex; align-items: center; justify-content: center; font-size: 28px; font-weight: bold;">
                    ${initials}
                </div>
                <div style="flex: 1;">
                    <h2 style="margin: 0; font-size: 24px;">${teacher.name}</h2>
                    <p style="margin: 5px 0 0; opacity: 0.9;">${teacher.id}</p>
                </div>
                <div class="qualification-badge">
                    <i class="bi bi-mortarboard-fill"></i>
                    ${teacher.qualification}
                </div>
            </div>
        </div>
        
        <div class="detail-section">
            <h3><i class="bi bi-info-circle"></i> Informations Personnelles</h3>
            <div class="detail-grid">
                <div class="detail-item">
                    <span class="detail-item-label">Email</span>
                    <span class="detail-item-value">${teacher.email}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-item-label">Téléphone</span>
                    <span class="detail-item-value">${teacher.phone}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-item-label">Adresse</span>
                    <span class="detail-item-value">${teacher.address}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-item-label">Date d'Embauche</span>
                    <span class="detail-item-value">${new Date(teacher.hireDate).toLocaleDateString('fr-FR')}</span>
                </div>
            </div>
        </div>
        
        <div class="detail-section">
            <h3><i class="bi bi-book"></i> Matières Enseignées</h3>
            <div class="subject-tags">
                <span class="subject-tag" style="font-size: 14px; padding: 8px 16px;">
                    <i class="bi bi-bookmark-star"></i> ${teacher.subject} (Principale)
                </span>
                ${teacher.secondarySubjects.map(s => `
                    <span class="subject-tag" style="font-size: 14px; padding: 8px 16px;">${s}</span>
                `).join('')}
            </div>
        </div>
        
        <div class="detail-section">
            <h3><i class="bi bi-graph-up"></i> Statistiques</h3>
            <div class="performance-metrics">
                <div class="metric-box">
                    <div class="metric-value">${teacher.experience}</div>
                    <div class="metric-label">Années d'Expérience</div>
                </div>
                <div class="metric-box">
                    <div class="metric-value">${teacher.hours}h</div>
                    <div class="metric-label">Heures/Semaine</div>
                </div>
                <div class="metric-box">
                    <div class="metric-value">${teacher.status === 'fulltime' ? 'Plein' : 'Partiel'}</div>
                    <div class="metric-label">Temps de Travail</div>
                </div>
            </div>
        </div>
        
        ${teacher.notes ? `
        <div class="detail-section">
            <h3><i class="bi bi-sticky"></i> Notes & Spécialités</h3>
            <p style="margin: 0; line-height: 1.6;">${teacher.notes}</p>
        </div>
        ` : ''}
    `;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function editTeacher(id) {
    showNotification('Fonction d\'édition à implémenter', 'info');
}

function deleteTeacher(id) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet enseignant?')) {
        const index = teachersData.findIndex(t => t.id === id);
        if (index !== -1) {
            teachersData.splice(index, 1);
            applyFilters();
            updateCharts();
            showNotification('Enseignant supprimé avec succès', 'success');
        }
    }
}

// Export Data
function exportData() {
    showNotification('Exportation en cours...', 'info');
    
    let csv = 'ID,Nom,Matière,Matières Secondaires,Qualification,Expérience,Statut,Heures/Semaine,Email,Téléphone\n';
    
    filteredTeachers.forEach(teacher => {
        csv += `${teacher.id},${teacher.name},${teacher.subject},"${teacher.secondarySubjects.join(', ')}",${teacher.qualification},${teacher.experience},${teacher.status},${teacher.hours},${teacher.email},${teacher.phone}\n`;
    });
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `enseignants_ise_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    
    showNotification('Export terminé avec succès!', 'success');
}

// Initialize Charts
function initCharts() {
    // Subject Distribution Chart
    const subjectCtx = document.getElementById('subjectChart');
    if (subjectCtx) {
        const subjectCounts = {};
        teachersData.forEach(t => {
            subjectCounts[t.subject] = (subjectCounts[t.subject] || 0) + 1;
        });
        
        new Chart(subjectCtx, {
            type: 'bar',
            data: {
                labels: Object.keys(subjectCounts),
                datasets: [{
                    label: 'Nombre d\'enseignants',
                    data: Object.values(subjectCounts),
                    backgroundColor: [
                        '#0f4c81',
                        '#CC9808',
                        '#996C1F',
                        '#281157',
                        '#4facfe',
                        '#43e97b',
                        '#fa709a',
                        '#fee140'
                    ],
                    borderWidth: 0,
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                aspectRatio: 2,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        padding: 12
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: { stepSize: 1 }
                    }
                }
            }
        });
    }
    
    // Experience Distribution Chart
    const expCtx = document.getElementById('experienceChart');
    if (expCtx) {
        const expRanges = {
            '0-5 ans': 0,
            '6-10 ans': 0,
            '11-15 ans': 0,
            '16+ ans': 0
        };
        
        teachersData.forEach(t => {
            if (t.experience <= 5) expRanges['0-5 ans']++;
            else if (t.experience <= 10) expRanges['6-10 ans']++;
            else if (t.experience <= 15) expRanges['11-15 ans']++;
            else expRanges['16+ ans']++;
        });
        
        new Chart(expCtx, {
            type: 'doughnut',
            data: {
                labels: Object.keys(expRanges),
                datasets: [{
                    data: Object.values(expRanges),
                    backgroundColor: ['#43e97b', '#4facfe', '#CC9808', '#0f4c81'],
                    borderWidth: 3,
                    borderColor: '#fff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                aspectRatio: 1.5,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { padding: 15, font: { size: 13 } }
                    }
                }
            }
        });
    }
}

function updateCharts() {
    // Re-initialize charts with new data
    initCharts();
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 3000;
        font-weight: 600;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

console.log('Gestion des enseignants initialisée avec succès!');