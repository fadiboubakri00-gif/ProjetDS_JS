const UI = {
    // Selectors
    petsGrid: document.getElementById('petsGrid'),
    totalPets: document.getElementById('totalPets'),
    resultCount: document.getElementById('resultCount'),
    petModal: document.getElementById('petModal'),
    petForm: document.getElementById('petForm'),
    modalTitle: document.getElementById('modalTitle'),
    toastContainer: document.getElementById('toastContainer'),
    loadingIndicator: document.getElementById('loadingIndicator'),

    // Filter Selectors
    filterRace: document.getElementById('filterRace'),

    // Populate Race Dropdown
    populateRaces(animals) {
        // Obtenir les races uniques
        const uniqueRaces = [...new Set(animals.map(a => a.breed))].sort();

        // Sauvegarder la sélection actuelle
        const currentSelection = this.filterRace.value;

        this.filterRace.innerHTML = '<option value="">Toutes les races</option>';
        uniqueRaces.forEach(race => {
            const option = document.createElement('option');
            option.value = race;
            option.textContent = race;
            this.filterRace.appendChild(option);
        });

        // Restaurer la sélection si elle existe encore
        if (uniqueRaces.includes(currentSelection)) {
            this.filterRace.value = currentSelection;
        }
    },

    // Render Functions
    renderAnimals(animals) {
        this.petsGrid.innerHTML = '';

        // Update stats and counts
        const total = Storage.getAnimals() ? Storage.getAnimals().length : 0;
        this.totalPets.textContent = total;

        if (animals.length === 0) {
            this.resultCount.textContent = `Aucun résultat trouvé.`;
            this.petsGrid.innerHTML = `<p style="grid-column: 1/-1; color: var(--text-light); text-align: center; padding: 2rem;">Aucun produit ne correspond à votre sélection.</p>`;
            return;
        }

        animals.forEach(animal => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <div class="product-image-container">
                    <img src="${animal.image}" alt="${animal.name}" class="product-image" onerror="this.src='https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=400'">
                    
                    <div class="product-actions">
                        <button class="btn btn-primary edit-btn" data-id="${animal.id}">
                            <i class="ri-edit-line"></i> Modifier
                        </button>
                        <button class="btn btn-danger delete-btn" data-id="${animal.id}">
                            <i class="ri-delete-bin-line"></i>
                        </button>
                    </div>
                </div>
                
                <div class="product-category">${animal.breed}</div>
                <h2 class="product-title">${animal.name}</h2>
                <div class="product-meta">Âge: ${animal.age} mois</div>
                <div class="product-price">${animal.price} TND</div>
            `;
            this.petsGrid.appendChild(card);
        });
    },

    // Modal Management
    showModal(animal = null) {
        this.petForm.reset();

        if (animal) {
            this.modalTitle.textContent = "Modifier l'animal";
            document.getElementById('petId').value = animal.id;
            document.getElementById('petName').value = animal.name;
            document.getElementById('petBreed').value = animal.breed;
            document.getElementById('petAge').value = animal.age;
            document.getElementById('petPrice').value = animal.price;
            document.getElementById('petImage').value = animal.image;
        } else {
            this.modalTitle.textContent = "Ajouter un animal";
            document.getElementById('petId').value = '';
        }

        this.petModal.classList.remove('hidden');
    },

    hideModal() {
        this.petModal.classList.add('hidden');
        this.petForm.reset();
    },

    // Notifications
    showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;

        let icon = 'ri-check-line';
        if (type === 'error') icon = 'ri-error-warning-line';
        if (type === 'info') icon = 'ri-information-line';

        toast.innerHTML = `<i class="${icon}"></i> <span>${message}</span>`;

        this.toastContainer.appendChild(toast);

        // Remove after 3 seconds
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transition = 'opacity 0.3s ease';
            setTimeout(() => {
                if (this.toastContainer.contains(toast)) {
                    this.toastContainer.removeChild(toast);
                }
            }, 300);
        }, 3000);
    },

    showLoading(show) {
        if (show) {
            this.loadingIndicator.classList.remove('hidden');
        } else {
            this.loadingIndicator.classList.add('hidden');
        }
    }
};
