const express = require('express')
const CategoryService = require('../services/categoryService')

const {
    categoryRepository,
    templateRepository
} = require('../repositories/instances')

const router = express.Router()

const service = new CategoryService(
    categoryRepository,
    templateRepository
)