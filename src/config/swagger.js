const swaggerJsdoc = require('swagger-jsdoc')

const responses = {
    200: { description: 'Sucesso' },
    400: { description: 'Dados inválidos' },
    404: { description: 'Registro não encontrado' },
    500: { description: 'Erro interno' }
}

function body(schema) {
    return {
        required: true,
        content: {
            'application/json': {
                schema: {
                    $ref: `#/components/schemas/${schema}`
                }
            }
        }
    }
}

function parametro(nome) {
    return {
        name: nome,
        in: 'path',
        required: true,
        schema: {
            type: 'string',
            format: 'uuid'
        }
    }
}

const swaggerSpec = swaggerJsdoc({
    definition: {
        openapi: '3.0.0',

        info: {
            title: 'API de Prompts',
            version: '1.0.0',
            description: 'API desenvolvida no 7 Days of Code'
        },

        servers: [
            { url: '/' }
        ],

        tags: [
            { name: 'Templates' },
            { name: 'Categorias' },
            { name: 'Gemini' }
        ],

        components: {
            schemas: {
                Template: {
                    type: 'object',
                    required: ['title', 'content'],
                    properties: {
                        title: {
                            type: 'string',
                            example: 'Node.js'
                        },
                        content: {
                            type: 'string',
                            example: 'Explique o Express'
                        }
                    }
                },

                Category: {
                    type: 'object',
                    required: ['name'],
                    properties: {
                        name: {
                            type: 'string',
                            example: 'Backend'
                        },
                        description: {
                            type: 'string',
                            example: 'Desenvolvimento de APIs'
                        }
                    }
                },

                Chat: {
                    type: 'object',
                    required: ['prompt'],
                    properties: {
                        prompt: {
                            type: 'string',
                            example: 'O que é Node.js?'
                        }
                    }
                }
            }
        },

        paths: {
            '/api/v1/templates': {
                get: {
                    tags: ['Templates'],
                    summary: 'Listar templates',
                    responses
                },
                post: {
                    tags: ['Templates'],
                    summary: 'Cadastrar template',
                    requestBody: body('Template'),
                    responses: {
                        201: { description: 'Template criado' },
                        400: responses[400],
                        500: responses[500]
                    }
                }
            },

            '/api/v1/templates/{id}': {
                parameters: [parametro('id')],

                get: {
                    tags: ['Templates'],
                    summary: 'Buscar template',
                    responses
                },

                put: {
                    tags: ['Templates'],
                    summary: 'Atualizar template',
                    requestBody: body('Template'),
                    responses
                },

                delete: {
                    tags: ['Templates'],
                    summary: 'Excluir template',
                    responses: {
                        204: { description: 'Template excluído' },
                        404: responses[404],
                        500: responses[500]
                    }
                }
            },

            '/api/v1/categories': {
                get: {
                    tags: ['Categorias'],
                    summary: 'Listar categorias',
                    responses
                },

                post: {
                    tags: ['Categorias'],
                    summary: 'Cadastrar categoria',
                    requestBody: body('Category'),
                    responses: {
                        201: { description: 'Categoria criada' },
                        400: responses[400],
                        500: responses[500]
                    }
                }
            },

            '/api/v1/categories/{id}': {
                parameters: [parametro('id')],

                get: {
                    tags: ['Categorias'],
                    summary: 'Buscar categoria',
                    responses
                },

                put: {
                    tags: ['Categorias'],
                    summary: 'Atualizar categoria',
                    requestBody: body('Category'),
                    responses
                },

                delete: {
                    tags: ['Categorias'],
                    summary: 'Excluir categoria',
                    responses: {
                        204: { description: 'Categoria excluída' },
                        404: responses[404],
                        500: responses[500]
                    }
                }
            },

            '/api/v1/templates/{id}/categories/{categoryId}': {
                parameters: [
                    parametro('id'),
                    parametro('categoryId')
                ],

                post: {
                    tags: ['Templates'],
                    summary: 'Associar categoria ao template',
                    responses
                },

                delete: {
                    tags: ['Templates'],
                    summary: 'Remover associação',
                    responses
                }
            },

            '/api/v1/chat': {
                post: {
                    tags: ['Gemini'],
                    summary: 'Enviar prompt para a IA',
                    requestBody: body('Chat'),
                    responses
                }
            }
        }
    },

    apis: []
})

module.exports = swaggerSpec