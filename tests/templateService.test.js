const TemplateService = require('../src/services/templateService')

describe('Categorias dos templates', () => {
    let service
    let template
    let categoryRepository

    beforeEach(() => {
        template = {
            id: '1',
            categories: []
        }

        const repository = {
            findById: jest.fn(() => template)
        }

        categoryRepository = {
            findById: jest.fn(() => ({ id: '2' }))
        }

        service = new TemplateService(
            repository,
            categoryRepository
        )
    })

    test('Deve associar categoria', () => {
        service.addCategory('1', '2')

        expect(template.categories).toContain('2')
    })

    test('Não deve duplicar categoria', () => {
        service.addCategory('1', '2')
        service.addCategory('1', '2')

        expect(template.categories).toEqual(['2'])
    })

    test('Deve remover associação', () => {
        service.addCategory('1', '2')
        service.removeCategory('1', '2')

        expect(template.categories).toEqual([])
    })

    test('Deve rejeitar categoria inexistente', () => {
        categoryRepository.findById.mockReturnValue(undefined)

        expect(() => service.addCategory('1', '999'))
            .toThrow('Categoria não encontrada')
    })
})