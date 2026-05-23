class Animal {
    constructor(id, name, breed, age, price, image) {
        this.id = id || Date.now().toString();
        this.name = name;
        this.breed = breed;
        this.age = age;
        this.price = price;
        this.image = image || 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=400';
    }
}
