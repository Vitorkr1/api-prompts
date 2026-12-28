const CategoryService = require('../src/services/categoryService');

describe('CategoryService', () => {
    let repository;
    let service;

    beforeEach(() => {
        repository = {
            create: jest.fn(),
            findAll: jest.fn(),
            findById: jest.fn(),
            update: jest.fn(),
            delete: jest.fn()
        };

        service = new CategoryService(repository);
    });

    test('Deve criar uma categoria', () => {
        const category = {
            id: '123',
            name: 'Programação',
            description: 'Node.js'
        };

        repository.create.mockReturnValue(category);

        expect(service.create('Programação', 'Node.js'))
            .toEqual(category);
    });

    test('Deve listar categorias', () => {
        const categories = [
            { id: '123', name: 'Programação' }
        ];

        repository.findAll.mockReturnValue(categories);

        expect(service.findAll()).toEqual(categories);
    });

    test('Deve buscar categoria pelo ID', () => {
        const category = {
            id: '123',
            name: 'Programação'
        };

        repository.findById.mockReturnValue(category);

        expect(service.findById('123')).toEqual(category);
    });

    test('Deve atualizar categoria', () => {
        const category = {
            id: '123',
            name: 'Backend',
            description: 'APIs'
        };

        repository.update.mockReturnValue(category);

        expect(service.update('123', 'Backend', 'APIs'))
            .toEqual(category);
    });

    test('Deve excluir categoria', () => {
        repository.delete.mockReturnValue(true);

        expect(service.delete('123')).toBe(true);

        expect(repository.delete)
            .toHaveBeenCalledWith('123');
    });

    test('Deve tratar categoria inexistente', () => {
        repository.findById.mockReturnValue(undefined);

        expect(service.findById('999')).toBeUndefined();
    });
});