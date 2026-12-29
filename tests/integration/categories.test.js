const request = require('supertest')
const { randomUUID } = require('node:crypto')
const app = require('../../src/app')

const rota = '/api/v1/categories'

async function criarCategoria(dados) {
    const response = await request(app)
        .post(rota)
        .send(dados)

    expect(response.status).toBe(201)

    return response.body
}

describe('Testando rotas de categorias', () => {

    test('Deve retornar uma lista vazia', async () => {
        const response = await request(app).get(rota)

        expect(response.status).toBe(200)
        expect(response.body).toEqual([])
    })

    test('Deve cadastrar categoria sem descrição', async () => {
        const categoria = await criarCategoria({
            name: 'Programação'
        })

        expect(categoria.name).toBe('Programação')
        expect(categoria.id).toBeDefined()
    })

    test('Deve cadastrar categoria com descrição', async () => {
        const categoria = await criarCategoria({
            name: 'Backend',
            description: 'Desenvolvimento backend'
        })

        expect(categoria.name).toBe('Backend')
        expect(categoria.description).toBe('Desenvolvimento backend')
    })

    test('Deve retornar um UUID válido', async () => {
        const categoria = await criarCategoria({
            name: 'JavaScript'
        })

        expect(categoria.id).toMatch(
            /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
        )
    })

    test('Deve buscar uma categoria pelo ID', async () => {
        const categoria = await criarCategoria({
            name: 'Node.js'
        })

        const response = await request(app)
            .get(`${rota}/${categoria.id}`)

        expect(response.status).toBe(200)
        expect(response.body.id).toBe(categoria.id)
        expect(response.body.name).toBe(categoria.name)
    })

    test('Deve retornar 404 para categoria inexistente', async () => {
        const response = await request(app)
            .get(`${rota}/${randomUUID()}`)

        expect(response.status).toBe(404)
    })

    test('Deve remover uma categoria existente', async () => {
        const categoria = await criarCategoria({
            name: 'Categoria para excluir'
        })

        const response = await request(app)
            .delete(`${rota}/${categoria.id}`)

        expect([200, 204]).toContain(response.status)

        const consulta = await request(app)
            .get(`${rota}/${categoria.id}`)

        expect(consulta.status).toBe(404)
    })

    test('Deve retornar 404 ao excluir categoria inexistente', async () => {
        const response = await request(app)
            .delete(`${rota}/${randomUUID()}`)

        expect(response.status).toBe(404)
    })

    test('Deve atualizar categoria sem descrição', async () => {
        const categoria = await criarCategoria({
            name: 'Categoria original',
            description: 'Descrição original'
        })

        const response = await request(app)
            .put(`${rota}/${categoria.id}`)
            .send({
                name: 'Categoria atualizada'
            })

        expect(response.status).toBe(200)
        expect(response.body.name).toBe('Categoria atualizada')

        expect([
            '',
            null,
            undefined
        ]).toContain(response.body.description)
    })
})