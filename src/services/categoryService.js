const Category = require('../entities/category');

class CategoryService {
    constructor(repository) {
        this.repository = repository;
    }

    create(name, description) {
        const category = new Category(name, description);

        return this.repository.create(category);
    }

    findAll() {
        return this.repository.findAll();
    }

    findById(id) {
        return this.repository.findById(id);
    }

    update(id, name, description) {
        return this.repository.update(id, {
            name,
            description
        });
    }

    delete(id) {
        return this.repository.delete(id);
    }
}

module.exports = CategoryService;