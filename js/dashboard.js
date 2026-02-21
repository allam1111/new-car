// Sample Data (shared logic simulation)
let inventory = [
    { id: 1, name: "Ferrari SF90 Stradale", category: "Exotic", price: "$625,000", status: "Available" },
    { id: 2, name: "Lamborghini Revuelto", category: "Exotic", price: "$608,000", status: "Available" },
    { id: 3, name: "Porsche 911 GT3 RS", category: "Sport", price: "$223,800", status: "Sold" },
    { id: 4, name: "McLaren 750S", category: "Exotic", price: "$324,000", status: "Available" }
];

document.addEventListener('DOMContentLoaded', () => {
    renderDashboardTable();
    initModal();
});

function renderDashboardTable() {
    const tbody = document.getElementById('dashboard-inventory-rows');
    if (!tbody) return;

    tbody.innerHTML = inventory.map(car => `
        <tr>
            <td><strong>${car.name}</strong></td>
            <td>${car.category}</td>
            <td>${car.price}</td>
            <td><span class="status-badge ${car.status.toLowerCase()}">${car.status}</span></td>
            <td>
                <button class="action-btn" onclick="editCar(${car.id})"><i data-lucide="edit-3"></i></button>
                <button class="action-btn" onclick="deleteCar(${car.id})"><i data-lucide="trash-2"></i></button>
            </td>
        </tr>
    `).join('');

    // Refresh icons
    lucide.createIcons();
}

function initModal() {
    const modal = document.getElementById('car-modal');
    const addBtn = document.getElementById('add-car-btn');
    const closeBtn = document.getElementById('close-modal');
    const form = document.getElementById('car-form');

    addBtn.addEventListener('click', () => modal.classList.add('active'));
    closeBtn.addEventListener('click', () => modal.classList.remove('active'));

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const newCar = {
            id: inventory.length + 1,
            name: document.getElementById('car-name').value,
            category: document.getElementById('car-category').value,
            price: document.getElementById('car-price').value,
            status: "Available"
        };
        inventory.push(newCar);
        renderDashboardTable();
        modal.classList.remove('active');
        form.reset();
    });
}

function deleteCar(id) {
    if (confirm('Are you sure you want to remove this vehicle?')) {
        inventory = inventory.filter(c => c.id !== id);
        renderDashboardTable();
    }
}

function editCar(id) {
    alert('Edit functionality would open a pre-filled modal in a full implementation.');
}
