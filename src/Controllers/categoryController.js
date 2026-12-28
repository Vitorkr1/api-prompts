const express = require('express');
const CategoryRepository = require('../repositories/categoryRepository');
const CategoryService = require('../services/categoryService');

const router = express.Router();

const repository = new CategoryRepository();
const service = new CategoryService(repository);

// CREATE
router.post('/', (req, res) => {
    const { name, description } = req.body;

    if (typeof name !== 'string' || !name.trim()) {
        return res.status(400).json({
            message: 'Nome obrigatório'
        });
    }

    if (description !== undefined &&
        typeof description !== 'string') {
        return res.status(400).json({
            message: 'Descrição inválida'
        });
    }

    const category = service.create(name, description);

    return res.status(201).json(category);
});

// READ ALL
router.get('/', (req, res) => {
    return res.status(200).json(service.findAll());
});

// READ BY ID
router.get('/:id', (req, res) => {
    const { id } = req.params;

    const category = service.findById(id);

    if (!category) {
        return res.status(404).json({
            message: 'Categoria não encontrada'
        });
    }

    return res.status(200).json(category);
});

// UPDATE
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { name, description } = req.body;

    if (typeof name !== 'string' || !name.trim()) {
        return res.status(400).json({
            message: 'Nome obrigatório'
        });
    }

    if (description !== undefined &&
        typeof description !== 'string') {
        return res.status(400).json({
            message: 'Descrição inválida'
        });
    }

    const category = service.update(id, name, description);

    if (!category) {
        return res.status(404).json({
            message: 'Categoria não encontrada'
        });
    }

    return res.status(200).json(category);
});

// DELETE
router.delete('/:id', (req, res) => {
    const { id } = req.params;

    const deleted = service.delete(id);

    if (!deleted) {
        return res.status(404).json({
            message: 'Categoria não encontrada'
        });
    }

    return res.status(204).send();
});

module.exports = router;