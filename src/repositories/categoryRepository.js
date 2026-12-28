class CategoryRepository {
    constructor() {
        this.categories = [];
    }

    create(category) {
        this.categories.push(category);
        return category;
    }

    findAll() {
        return this.categories;
    }

    findById(id) {
        return this.categories.find(category => category.id === id);
    }

    update(id, data) {
        const category = this.findById(id);

        if (!category) {
            return null;
        }

        Object.assign(category, data);

        return category;
    }

    delete(id) {
        const index = this.categories.findIndex(
            category => category.id === id
        );

        if (index === -1) {
            return false;
        }

        this.categories.splice(index, 1);

        return true;
    }
}

module.exports = CategoryRepository;