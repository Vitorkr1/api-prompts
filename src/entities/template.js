const { randomUUID } = require('node:crypto')

class Template {
    constructor(title, content) {
        this.id = randomUUID()
        this.title = title
        this.content = content
        this.categories = []
    }
}

module.exports = Template