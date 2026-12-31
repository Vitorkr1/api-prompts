const express = require('express')
const TemplateService = require('../services/templateService')

const {
    templateRepository,
    categoryRepository
} = require('../repositories/instances')

const router = express.Router()

const service = new TemplateService(
    templateRepository,
    categoryRepository
)

router.post('/', (req, res) => {
    const { title, content } = req.body

    return res.status(201).json(
        service.create(title, content)
    )
})

router.get('/', (req, res) => {
    return res.status(200).json(service.findAll())
})

router.get('/:id', (req, res) => {
    return res.status(200).json(
        service.findById(req.params.id)
    )
})

router.put('/:id', (req, res) => {
    const { title, content } = req.body

    return res.status(200).json(
        service.update(req.params.id, title, content)
    )
})

router.delete('/:id', (req, res) => {
    service.delete(req.params.id)

    return res.status(204).send()
})

// Associar categoria
router.post('/:id/categories/:categoryId', (req, res) => {
    const { id, categoryId } = req.params

    return res.status(200).json(
        service.addCategory(id, categoryId)
    )
})

// Remover associação
router.delete('/:id/categories/:categoryId', (req, res) => {
    const { id, categoryId } = req.params

    return res.status(200).json(
        service.removeCategory(id, categoryId)
    )
})

module.exports = router