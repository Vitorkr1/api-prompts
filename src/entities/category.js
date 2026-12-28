const { randomUUID } = require('node:crypto');

class Category {
    constructor(name, description) {
        this.id = randomUUID();
        this.name = name;
        this.description = description;
    }
}

module.exports = Category;