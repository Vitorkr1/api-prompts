const express = require('express')
const TemplateRepository = require('../repositories/templateRepository')
const TemplateService = require('../services/templateService')

const router = express.Router()

const repository = new TemplateRepository();
const service = new TemplateService(repository);

router.post('/', (req,res) => {
  const {title, content} = req.body;
  const template = service.create(title,content)

  return res.status(201).json(template);
});
router.get('/', (req, res) => {
    return res.status(200).json(service.findAll());
});

router.get('/:id', (req,res) => {
  return res.status(200).json(service.findById(req.params.id));
})

router.put('/:id', (req,res) => {
  const {title, content} = req.body;
  const template = service.update(req.params.id, title,content);
  
  return res.status(200).json(template);
})

router.delete('/:id', (req,res) => {
  service.delete(req.params.id);

  return res.status(204).send();
})

module.exports = router
