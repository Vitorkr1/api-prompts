const Category = require('../entities/category')

class CategoryService {
    constructor(repository, templateRepository) {
        this.repository = repository
        this.templateRepository = templateRepository
    }

    create(name, description) {
        const category = new Category(name, description)

        return this.repository.create(category)
    }

    findAll() {
        return this.repository.findAll()
    }

    findById(id) {
        return this.repository.findById(id)
    }

    update(id, name, description) {
        return this.repository.update(id, {
            name,
            description
        })
    }

    delete(id) {
        const deleted = this.repository.delete(id)

        if (deleted && this.templateRepository) {
            const templates = this.templateRepository.findAll()

            for (const template of templates) {
                template.categories = (template.categories || [])
                    .filter(categoryId => categoryId !== id)
            }
        }

        return deleted
    }
}

module.exports = CategoryService