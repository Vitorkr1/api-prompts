const TemplateRepository = require('./templateRepository')
const CategoryRepository = require('./categoryRepository')

module.exports = {
    templateRepository: new TemplateRepository(),
    categoryRepository: new CategoryRepository()
}