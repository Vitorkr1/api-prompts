const request = require("supertest");
const app = require('../../src/app');


describe('Testando rotas de templates', () => {
  test('deve retornar uma lista vazia', async () => {
    const respose = await request(app).get('/api/v1/templates')

    expect(respose.status).toBe(200)
    expect(respose.body).toEqual([])
  })

  test('cadastro de templates', async () => {
    const template = {
      title: 'Template 1',
      content:'conteudo do template'
    }
    const respose = await request(app)
    .post('/api/v1/templates')
    .send(template)

    expect(respose.status).toBe(201)
    expect(respose.body.title).toBe(template.title)
    expect(respose.body.content).toBe(template.content)
    expect(respose.body.id).toBeDefined()

    const responseGet = await request(app)
    .get('/api/v1/templates')

    expect(responseGet.status).toBe(200)
    expect(responseGet.body).toContainEqual(respose.body)
  })

})