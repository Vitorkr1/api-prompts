const request = require('supertest')
const app = require('../../src/app')

const templates = '/api/v1/templates'
const categories = '/api/v1/categories'

describe('Integração de templates e categorias', () => {
    let templateId
    let categoryId

    beforeEach(async () => {
        const template = await request(app)
            .post(templates)
            .send({
                title: 'Node.js',
                content: 'Explique Express'
            })

        const category = await request(app)
            .post(categories)
            .send({
                name: 'Backend'
            })

        expect(template.status).toBe(201)
        expect(category.status).toBe(201)

        templateId = template.body.id
        categoryId = category.body.id
    })

    test('Deve associar categoria', async () => {
        const response = await request(app)
            .post(`${templates}/${templateId}/categories/${categoryId}`)

        expect(response.status).toBe(200)
        expect(response.body.categories).toContain(categoryId)
    })

    test('Deve remover associação', async () => {
        const rota = `${templates}/${templateId}/categories/${categoryId}`

        await request(app).post(rota)

        const response = await request(app).delete(rota)

        expect(response.status).toBe(200)
        expect(response.body.categories).toEqual([])

        const category = await request(app)
            .get(`${categories}/${categoryId}`)

        expect(category.status).toBe(200)
    })

    test('Deve limpar associação ao excluir categoria', async () => {
        await request(app)
            .post(`${templates}/${templateId}/categories/${categoryId}`)

        const deleted = await request(app)
            .delete(`${categories}/${categoryId}`)

        expect(deleted.status).toBe(204)

        const response = await request(app)
            .get(`${templates}/${templateId}`)

        expect(response.body.categories).toEqual([])
    })
})