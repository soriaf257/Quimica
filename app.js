import { elementData, scientistData } from './data.js';
import { initGame, exitGame, checkGuess, getIsGameActive } from './game.js';

document.addEventListener('DOMContentLoaded', () => {
    const table = document.getElementById('periodic-table');
    const scientistsGrid = document.getElementById('scientists-grid');
    const modal = document.getElementById('element-modal');
    const closeModal = document.getElementById('close-modal');
    const modalDetails = document.getElementById('modal-details');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const startGameBtn = document.getElementById('start-game-btn');
    const exitGameBtn = document.getElementById('exit-game-btn');

    // Render Periodic Table
    function renderTable(filter = 'all') {
        table.innerHTML = '';
        elementData.forEach((el, index) => {
            const isHidden = filter !== 'all' && el.category !== filter;
            const elDiv = document.createElement('div');
            elDiv.className = `element ${el.category} ${isHidden ? 'hidden' : ''}`;
            elDiv.style.gridColumn = el.x;
            elDiv.style.gridRow = el.y;
            elDiv.style.animationDelay = `${index * 0.01}s`;
            
            elDiv.innerHTML = `
                <span class="number">${el.number}</span>
                <span class="symbol">${el.symbol}</span>
                <span class="name">${el.name}</span>
            `;

            elDiv.addEventListener('click', () => {
                if (getIsGameActive()) {
                    checkGuess(el);
                } else {
                    showElementDetails(el);
                }
            });
            table.appendChild(elDiv);
        });
    }

    // Render Scientists
    function renderScientists() {
        scientistsGrid.innerHTML = '';
        scientistData.forEach(s => {
            const sDiv = document.createElement('div');
            sDiv.className = 'scientist-card';
            sDiv.innerHTML = `
                <img src="${s.image}" alt="${s.name}" class="scientist-img">
                <span class="scientist-years">${s.years}</span>
                <h3 class="scientist-name">${s.name}</h3>
                <p class="scientist-desc">${s.contribution}</p>
            `;
            scientistsGrid.appendChild(sDiv);
        });
    }

    // Show Element Details
    function showElementDetails(el) {
        modalDetails.innerHTML = `
            <div class="detail-header">
                <div class="detail-symbol ${el.category}">${el.symbol}</div>
                <div class="detail-title">
                    <span class="detail-category ${el.category}">${el.category.replace('-', ' ')}</span>
                    <h2>${el.name}</h2>
                </div>
            </div>
            <div class="detail-body">
                <p>${el.desc}</p>
                <div class="stats-grid">
                    <div class="stat-item">
                        <span class="stat-label">Número Atómico</span>
                        <span class="stat-value">${el.number}</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">Masa Atómica</span>
                        <span class="stat-value">${el.mass} u</span>
                    </div>
                </div>
            </div>
        `;
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    // Close Modal
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Game handling
    startGameBtn.addEventListener('click', () => {
        initGame();
        document.querySelector('.table-section').scrollIntoView({ behavior: 'smooth' });
    });

    exitGameBtn.addEventListener('click', () => {
        exitGame();
    });

    renderTable();
    renderScientists();
});
