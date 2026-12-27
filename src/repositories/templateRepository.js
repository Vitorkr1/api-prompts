class TemplateRepository {
  constructor(){
    this.templates = [];
  }
  create(template){
    this.templates.push(template);
    return template
  }
  findAll(){
    return this.templates
  }
  findById(id){
   return this.templates.find(template => template.id === id);
  }
  update(id,title,content){
    const template = this.findById(id)

    if(!template){
      return null
    }
    template.title = title;
    template.content = content;

    return template;


  }
  delete(id){
    const template = this.findById(id)

    if(!template){
      return false
    }
    this.templates =  this.templates.filter(template => template.id !== id)
    return true
  }
  

}

module.exports = TemplateRepository;