const TemplateService = require('../src/services/templateService');

let repository;
let service;

beforeEach(() => {
    repository = {
        create: jest.fn(template => template),
        findAll: jest.fn(() => []),
        findById: jest.fn(),
        update: jest.fn(),
        delete: jest.fn()
    };

    service = new TemplateService(repository);
});

describe('TemplateService', () => {

    test('Deve criar um template válido', () => {
        const template = service.create('Node.js', 'Explique Express');

        expect(template.id).toBeDefined();
        expect(template.title).toBe('Node.js');
        expect(template.content).toBe('Explique Express');
        expect(repository.create).toHaveBeenCalledWith(template);
    });

    test('Deve rejeitar título vazio', () => {
        expect(() => service.create('', 'Conteúdo'))
            .toThrow();
    });

    test('Deve rejeitar conteúdo vazio', () => {
        expect(() => service.create('Node.js', ''))
            .toThrow();
    });

    test('Deve listar os templates', () => {
        expect(service.findAll()).toEqual([]);
        expect(repository.findAll).toHaveBeenCalled();
    });

    test('Deve rejeitar um ID inexistente', () => {
        expect(() => service.findById('inexistente'))
            .toThrow('Template não encontrado');
    });

});