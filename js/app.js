// Main Application Logic
document.addEventListener('DOMContentLoaded', async () => {

    // Initialize application state
    let animals = Storage.getAnimals();

    // If no data in local storage, fetch from API
    if (!animals || animals.length === 0) {
        UI.showLoading(true);
        try {
            animals = await API.fetchInitialPets(24); // Fetch more for storefront
            Storage.saveAnimals(animals);
            UI.showToast("Catalogue initial chargé via l'API", "info");
        } catch (e) {
            animals = [];
            UI.showToast("Impossible de charger les données API", "error");
        } finally {
            UI.showLoading(false);
        }
    }

    // Populate dropdown and Render
    UI.populateRaces(animals);
    UI.renderAnimals(animals);

    // --- FILTERS LOGIC ---

    const applyFilters = () => {
        const searchTerm = document.getElementById('searchInput').value.toLowerCase();
        const race = document.getElementById('filterRace').value;
        const ageMin = parseInt(document.getElementById('filterAgeMin').value) || 0;
        const ageMax = parseInt(document.getElementById('filterAgeMax').value) || Infinity;
        const priceMin = parseFloat(document.getElementById('filterPriceMin').value) || 0;
        const priceMax = parseFloat(document.getElementById('filterPriceMax').value) || Infinity;

        const filtered = animals.filter(a => {
            // Search Text
            const matchSearch = a.name.toLowerCase().includes(searchTerm) || a.breed.toLowerCase().includes(searchTerm);
            // Race
            const matchRace = race === "" || a.breed === race;
            // Age
            const matchAge = a.age >= ageMin && a.age <= ageMax;
            // Price
            const matchPrice = a.price >= priceMin && a.price <= priceMax;

            return matchSearch && matchRace && matchAge && matchPrice;
        });

        UI.renderAnimals(filtered);
    };

    // Event Listeners for Filters
    document.getElementById('searchInput').addEventListener('input', applyFilters);
    document.getElementById('applyFiltersBtn').addEventListener('click', applyFilters);

    document.getElementById('resetFiltersBtn').addEventListener('click', () => {
        document.getElementById('searchInput').value = '';
        document.getElementById('filterRace').value = '';
        document.getElementById('filterAgeMin').value = '';
        document.getElementById('filterAgeMax').value = '';
        document.getElementById('filterPriceMin').value = '';
        document.getElementById('filterPriceMax').value = '';
        applyFilters();
    });


    // --- MODAL & FORMS ---

    // Add Pet Button
    document.getElementById('addPetBtn').addEventListener('click', () => {
        UI.showModal();
    });

    // Close Modal Button
    document.getElementById('closeModalBtn').addEventListener('click', () => {
        UI.hideModal();
    });
    document.getElementById('cancelBtn').addEventListener('click', () => {
        UI.hideModal();
    });

    // Form Submission
    UI.petForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const id = document.getElementById('petId').value;
        const name = document.getElementById('petName').value;
        const breed = document.getElementById('petBreed').value;
        const age = parseInt(document.getElementById('petAge').value);
        const price = parseFloat(document.getElementById('petPrice').value);
        const image = document.getElementById('petImage').value;

        if (id) {
            // Update
            const updatedAnimal = new Animal(id, name, breed, age, price, image);
            Storage.updateAnimal(updatedAnimal);

            const index = animals.findIndex(a => a.id === id);
            if (index !== -1) animals[index] = updatedAnimal;

            UI.showToast("Produit mis à jour avec succès");
        } else {
            // Add
            const newAnimal = new Animal(null, name, breed, age, price, image);
            Storage.addAnimal(newAnimal);
            animals.push(newAnimal);

            UI.showToast("Nouveau produit ajouté à la boutique");
        }

        UI.hideModal();
        UI.populateRaces(animals); // Update race dropdown
        applyFilters(); // Re-apply filters to show new element
    });

    // Event Delegation for Edit/Delete buttons on product cards
    UI.petsGrid.addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        if (!btn) return;

        const id = btn.getAttribute('data-id');
        if (!id) return;

        if (btn.classList.contains('delete-btn')) {
            if (confirm("Voulez-vous vraiment supprimer cet animal de la boutique ?")) {
                Storage.deleteAnimal(id);
                animals = animals.filter(a => a.id !== id);
                UI.populateRaces(animals); // update race dropdown
                applyFilters(); // update view
                UI.showToast("Produit supprimé", "error");
            }
        } else if (btn.classList.contains('edit-btn')) {
            const animalToEdit = animals.find(a => a.id === id);
            if (animalToEdit) {
                UI.showModal(animalToEdit);
            }
        }
    });
});
