const Template = require("../entities/template")
const AppError = require("../exceptions/AppError")

class TemplateService {
  constructor (repository) {
    this.repository = repository;
  }

  validar(title,content) {
    if(
      typeof title !== 'string' || !title.trim() ||
      typeof content !== 'string' || !content.trim()
    ) {
      throw new AppError('Titulo e conteudo são obrigatorios!!', 400)
    }
  }
  create(title, content) {
        this.validar(title, content);

        const template = new Template(title, content);

        return this.repository.create(template);
    }

    findAll() {
        return this.repository.findAll();
    }

    findById(id) {
        const template = this.repository.findById(id);

        if (!template) {
            throw new AppError('Template não encontrado', 404);
        }

        return template;
    }

    update(id, title, content) {
        this.findById(id);
        this.validar(title, content);

        return this.repository.update(id, title, content);
    }

    delete(id) {
        this.findById(id);

        return this.repository.delete(id);
    }
}

module.exports = TemplateService;
 