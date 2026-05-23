const API = {
    async fetchInitialPets(count = 20) {
        try {
            const response = await fetch(`https://dog.ceo/api/breeds/image/random/${count}`);
            if (!response.ok) throw new Error("Erreur réseau");
            const data = await response.json();

            const breeds = ["Labrador", "Bouledogue", "Caniche", "Berger Allemand", "Golden Retriever", "Beagle", "Husky", "Carlin", "Rottweiler", "Dalmatien", "Chihuahua", "Boxer", "Doberman", "Bichon Frisé"];
            const names = ["Rex", "Max", "Bella", "Luna", "Charlie", "Lucy", "Cooper", "Daisy", "Rocky", "Lola", "Buddy", "Oscar", "Milo", "Ruby", "Rosie", "Teddy"];

            return data.message.map((imgUrl, index) => {
                const randomAge = Math.floor(Math.random() * 24) + 2;
                const randomPrice = Math.floor(Math.random() * 500) + 100;
                const breed = breeds[Math.floor(Math.random() * breeds.length)];
                const name = names[Math.floor(Math.random() * names.length)];

                return new Animal(null, name, breed, randomAge, randomPrice, imgUrl);
            });
        } catch (error) {
            console.error("Erreur lors de la récupération des données:", error);
            return [];
        }
    }
};
