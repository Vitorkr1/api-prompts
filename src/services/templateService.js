const Template = require('../entities/template')
const AppError = require('../exceptions/AppError')

class TemplateService {
    constructor(repository, categoryRepository) {
        this.repository = repository
        this.categoryRepository = categoryRepository
    }

    validar(title, content) {
        if (
            typeof title !== 'string' || !title.trim() ||
            typeof content !== 'string' || !content.trim()
        ) {
            throw new AppError(
                'Título e conteúdo são obrigatórios', 400
            )
        }
    }

    create(title, content) {
        this.validar(title, content)

        const template = new Template(title, content)

        return this.repository.create(template)
    }

    findAll() {
        return this.repository.findAll()
    }

    findById(id) {
        const template = this.repository.findById(id)

        if (!template) {
            throw new AppError('Template não encontrado', 404)
        }

        return template
    }

    update(id, title, content) {
        this.findById(id)
        this.validar(title, content)

        return this.repository.update(id, title, content)
    }

    delete(id) {
        this.findById(id)

        return this.repository.delete(id)
    }

    addCategory(templateId, categoryId) {
        const template = this.findById(templateId)

        const category = this.categoryRepository
            .findById(categoryId)

        if (!category) {
            throw new AppError('Categoria não encontrada', 404)
        }

        if (!template.categories.includes(categoryId)) {
            template.categories.push(categoryId)
        }

        return template
    }

    removeCategory(templateId, categoryId) {
        const template = this.findById(templateId)

        if (!template.categories.includes(categoryId)) {
            throw new AppError('Associação não encontrada', 404)
        }

        template.categories = template.categories.filter(
            id => id !== categoryId
        )

        return template
    }
}

module.exports = TemplateService