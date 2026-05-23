const Storage = {
    KEY: 'petstore_inventory',

    getAnimals() {
        const data = localStorage.getItem(this.KEY);
        return data ? JSON.parse(data) : null;
    },

    saveAnimals(animals) {
        localStorage.setItem(this.KEY, JSON.stringify(animals));
    },

    addAnimal(animal) {
        const animals = this.getAnimals() || [];
        animals.push(animal);
        this.saveAnimals(animals);
    },

    updateAnimal(updatedAnimal) {
        const animals = this.getAnimals() || [];
        const index = animals.findIndex(a => a.id === updatedAnimal.id);
        if (index !== -1) {
            animals[index] = updatedAnimal;
            this.saveAnimals(animals);
        }
    },

    deleteAnimal(id) {
        let animals = this.getAnimals() || [];
        animals = animals.filter(a => a.id !== id);
        this.saveAnimals(animals);
    }
};
