// Sample Students Data
const studentsData = [
    { id: 'ISE2025001', name: 'Ahmed Ben Ali', level: '6ème', class: '6A', parent: 'Ali Ben Mohamed', phone: '+216 20 123 456', payment: 'paid', amount: 0, enrolled: '2025-09-01' },
    { id: 'ISE2025002', name: 'Fatima Mansour', level: '5ème', class: '5B', parent: 'Mohamed Mansour', phone: '+216 22 234 567', payment: 'paid', amount: 0, enrolled: '2025-09-01' },
    { id: 'ISE2025003', name: 'Youssef Trabelsi', level: '4ème', class: '4A', parent: 'Salah Trabelsi', phone: '+216 24 345 678', payment: 'late', amount: 600, enrolled: '2025-09-05' },
    { id: 'ISE2025004', name: 'Amira Khelifi', level: '3ème', class: '3C', parent: 'Nadia Khelifi', phone: '+216 26 456 789', payment: 'paid', amount: 0, enrolled: '2025-09-02' },
    { id: 'ISE2025005', name: 'Mohamed Sassi', level: '2nde', class: '2A', parent: 'Karim Sassi', phone: '+216 28 567 890', payment: 'unpaid', amount: 1200, enrolled: '2025-09-10' },
    { id: 'ISE2025006', name: 'Salma Jebali', level: '1ère', class: '1B', parent: 'Fatima Jebali', phone: '+216 21 678 901', payment: 'paid', amount: 0, enrolled: '2025-09-01' },
    { id: 'ISE2025007', name: 'Khalil Bouazizi', level: 'Terminale', class: 'TA', parent: 'Ahmed Bouazizi', phone: '+216 23 789 012', payment: 'paid', amount: 0, enrolled: '2025-09-03' },
    { id: 'ISE2025008', name: 'Leila Gharbi', level: '6ème', class: '6B', parent: 'Samira Gharbi', phone: '+216 25 890 123', payment: 'late', amount: 450, enrolled: '2025-09-07' },
    { id: 'ISE2025009', name: 'Omar Belhadj', level: '5ème', class: '5A', parent: 'Hamdi Belhadj', phone: '+216 27 901 234', payment: 'paid', amount: 0, enrolled: '2025-09-01' },
    { id: 'ISE2025010', name: 'Nour Chemkhi', level: '4ème', class: '4B', parent: 'Moncef Chemkhi', phone: '+216 29 012 345', payment: 'unpaid', amount: 1200, enrolled: '2025-09-15' },
    { id: 'ISE2025011', name: 'Rami Hajji', level: '3ème', class: '3A', parent: 'Tarek Hajji', phone: '+216 20 234 567', payment: 'paid', amount: 0, enrolled: '2025-09-01' },
    { id: 'ISE2025012', name: 'Sonia Dridi', level: '2nde', class: '2B', parent: 'Latifa Dridi', phone: '+216 22 345 678', payment: 'late', amount: 800, enrolled: '2025-09-08' },
    { id: 'ISE2025013', name: 'Karim Mezghani', level: '1ère', class: '1A', parent: 'Hedi Mezghani', phone: '+216 24 456 789', payment: 'paid', amount: 0, enrolled: '2025-09-02' },
    { id: 'ISE2025014', name: 'Ines Chakroun', level: 'Terminale', class: 'TB', parent: 'Ridha Chakroun', phone: '+216 26 567 890', payment: 'paid', amount: 0, enrolled: '2025-09-01' },
    { id: 'ISE2025015', name: 'Mehdi Karoui', level: '6ème', class: '6A', parent: 'Sofiane Karoui', phone: '+216 28 678 901', payment: 'unpaid', amount: 1200, enrolled: '2025-09-20' }
];

let currentPage = 1;
const itemsPerPage = 10;
let filteredStudents = [...studentsData];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderTable();
    setupEventListeners();
});

// Render Table
function renderTable() {
    const tbody = document.getElementById('studentsTableBody');
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageStudents = filteredStudents.slice(start, end);
    
    tbody.innerHTML = pageStudents.map(student => `
        <tr>
            <td><input type="checkbox" class="student-checkbox" data-id="${student.id}"></td>
            <td><span class="student-id">${student.id}</span></td>
            <td><strong>${student.name}</strong></td>
            <td>${student.level}</td>
            <td>${student.class}</td>
            <td>${student.parent}</td>
            <td>${student.phone}</td>
            <td>
                <span class="payment-badge ${student.payment}">
                    ${student.payment === 'paid' ? 'Payé' : student.payment === 'late' ? 'En retard' : 'Non payé'}
                </span>
            </td>
            <td><strong>${student.amount > 0 ? student.amount + ' TND' : '-'}</strong></td>
            <td>
                <div class="action-btns">
                    <button class="action-btn-table view" onclick="viewStudent('${student.id}')" title="Voir détails">
                        <i class="bi bi-eye"></i>
                    </button>
                    <button class="action-btn-table edit" onclick="editStudent('${student.id}')" title="Modifier">
                        <i class="bi bi-pencil"></i>
                    </button>
                    <button class="action-btn-table delete" onclick="deleteStudent('${student.id}')" title="Supprimer">
                        <i class="bi bi-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
    
    updatePagination();
    updateStudentCount();
}

// Update Pagination
function updatePagination() {
    const totalPages = Math.ceil(filteredStudents.length / itemsPerPage);
    document.getElementById('pageInfo').textContent = `Page ${currentPage} sur ${totalPages}`;
    
    document.getElementById('prevPage').disabled = currentPage === 1;
    document.getElementById('nextPage').disabled = currentPage === totalPages;
}

// Update Student Count
function updateStudentCount() {
    document.getElementById('studentCount').textContent = 
        `Affichage de ${filteredStudents.length} élève${filteredStudents.length > 1 ? 's' : ''}`;
}

// Setup Event Listeners
function setupEventListeners() {
    // Pagination
    document.getElementById('prevPage').addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            renderTable();
        }
    });
    
    document.getElementById('nextPage').addEventListener('click', () => {
        const totalPages = Math.ceil(filteredStudents.length / itemsPerPage);
        if (currentPage < totalPages) {
            currentPage++;
            renderTable();
        }
    });
    
    // Search
    document.getElementById('searchStudent').addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        applyFilters();
    });
    
    // Filters
    document.getElementById('filterLevel').addEventListener('change', applyFilters);
    document.getElementById('filterPayment').addEventListener('change', applyFilters);
    document.getElementById('sortBy').addEventListener('change', applySort);
    
    // Select All
    document.getElementById('selectAll').addEventListener('change', (e) => {
        const checkboxes = document.querySelectorAll('.student-checkbox');
        checkboxes.forEach(cb => cb.checked = e.target.checked);
    });
    
    // Modal
    document.getElementById('addStudentBtn').addEventListener('click', openModal);
    document.getElementById('closeModal').addEventListener('click', closeModal);
    document.getElementById('cancelBtn').addEventListener('click', closeModal);
    
    // Form Submit
    document.getElementById('addStudentForm').addEventListener('submit', (e) => {
        e.preventDefault();
        addStudent();
    });
    
    // Export
    document.getElementById('exportBtn').addEventListener('click', exportData);
    
    // Close modal on outside click
    document.getElementById('addStudentModal').addEventListener('click', (e) => {
        if (e.target.id === 'addStudentModal') {
            closeModal();
        }
    });
}

// Apply Filters
function applyFilters() {
    const searchTerm = document.getElementById('searchStudent').value.toLowerCase();
    const levelFilter = document.getElementById('filterLevel').value;
    const paymentFilter = document.getElementById('filterPayment').value;
    
    filteredStudents = studentsData.filter(student => {
        const matchesSearch = 
            student.name.toLowerCase().includes(searchTerm) ||
            student.id.toLowerCase().includes(searchTerm) ||
            student.parent.toLowerCase().includes(searchTerm);
        
        const matchesLevel = levelFilter === 'all' || student.level === levelFilter;
        const matchesPayment = paymentFilter === 'all' || student.payment === paymentFilter;
        
        return matchesSearch && matchesLevel && matchesPayment;
    });
    
    currentPage = 1;
    applySort();
    renderTable();
}

// Apply Sort
function applySort() {
    const sortBy = document.getElementById('sortBy').value;
    
    filteredStudents.sort((a, b) => {
        switch(sortBy) {
            case 'name':
                return a.name.localeCompare(b.name);
            case 'level':
                return a.level.localeCompare(b.level);
            case 'payment':
                const order = { 'unpaid': 0, 'late': 1, 'paid': 2 };
                return order[a.payment] - order[b.payment];
            case 'date':
                return new Date(b.enrolled) - new Date(a.enrolled);
            default:
                return 0;
        }
    });
    
    renderTable();
}

// Modal Functions
function openModal() {
    document.getElementById('addStudentModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('addStudentModal').classList.remove('active');
    document.body.style.overflow = 'auto';
    document.getElementById('addStudentForm').reset();
}

// CRUD Functions
function addStudent() {
    // Get form data
    const formData = new FormData(document.getElementById('addStudentForm'));
    
    // Create new student object
    const newStudent = {
        id: 'ISE2025' + String(studentsData.length + 1).padStart(3, '0'),
        name: formData.get('name'),
        level: formData.get('level'),
        class: formData.get('class'),
        parent: formData.get('parent'),
        phone: formData.get('phone'),
        payment: formData.get('payment'),
        amount: formData.get('payment') === 'paid' ? 0 : parseInt(formData.get('tuition')),
        enrolled: new Date().toISOString().split('T')[0]
    };
    
    // Add to data
    studentsData.unshift(newStudent);
    filteredStudents = [...studentsData];
    
    // Show success message
    showNotification('Élève ajouté avec succès!', 'success');
    
    // Close modal and refresh table
    closeModal();
    renderTable();
}

function viewStudent(id) {
    const student = studentsData.find(s => s.id === id);
    if (student) {
        alert(`Détails de l'élève:\n\nID: ${student.id}\nNom: ${student.name}\nNiveau: ${student.level}\nClasse: ${student.class}\nParent: ${student.parent}\nTéléphone: ${student.phone}\nStatut: ${student.payment}\nMontant dû: ${student.amount} TND`);
    }
}

function editStudent(id) {
    showNotification('Fonction d\'édition à implémenter', 'info');
}

function deleteStudent(id) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet élève?')) {
        const index = studentsData.findIndex(s => s.id === id);
        if (index !== -1) {
            studentsData.splice(index, 1);
            applyFilters();
            showNotification('Élève supprimé avec succès', 'success');
        }
    }
}

// Export Data
function exportData() {
    const selected = document.querySelectorAll('.student-checkbox:checked');
    
    if (selected.length === 0) {
        alert('Veuillez sélectionner au moins un élève à exporter');
        return;
    }
    
    showNotification(`Exportation de ${selected.length} élève(s) en cours...`, 'info');
    
    // Create CSV content
    let csv = 'ID,Nom,Niveau,Classe,Parent,Téléphone,Statut Paiement,Montant Dû\n';
    
    selected.forEach(checkbox => {
        const id = checkbox.dataset.id;
        const student = studentsData.find(s => s.id === id);
        if (student) {
            csv += `${student.id},${student.name},${student.level},${student.class},${student.parent},${student.phone},${student.payment},${student.amount}\n`;
        }
    });
    
    // Download CSV
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `eleves_ise_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    
    showNotification('Export terminé avec succès!', 'success');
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

// Add animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

console.log('Gestion des élèves initialisée avec succès!');