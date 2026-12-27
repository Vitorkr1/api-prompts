const {randomUUID} = require('node:crypto');

class Template {
  constructor(title,content){
    this.id = randomUUID();
    this.title = title;
    this.content = content;

  }
}

module.exports = Template