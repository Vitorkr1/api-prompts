const express = require('express');
const { GoogleGenAI } = require('@google/genai');

const templateController = require('./Controllers/templatesControllers');
const categoryController = require('./Controllers/categoryController');

const swaggerUi = require('swagger-ui-express')
const swaggerSpec = require('./config/swagger')

require('dotenv').config();

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const app = express();

app.use(express.json());

app.use(
    '/api-docs',
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec)
)

// Rota principal
app.get('/', (req, res) => {
    return res.status(200).json({
        message: 'API funcionando!'
    });
});

// Integração com Gemini
app.post('/api/v1/chat', async (req, res) => {
    try {
        const { prompt } = req.body;

        if (typeof prompt !== 'string' || !prompt.trim()) {
            return res.status(400).json({
                message: 'O prompt deve ser uma string não vazia!'
            });
        }

        const resposta = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt
        });

        return res.status(200).json({
            message: resposta.text
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: 'Erro interno no servidor'
        });
    }
});

// Rotas de templates
app.use('/api/v1/templates', templateController);

// Rotas de categorias
app.use('/api/v1/categories', categoryController);

// Middleware de tratamento de erros
app.use((err, req, res, next) => {
    if (err.statusCode) {
        return res.status(err.statusCode).json({
            message: err.message
        });
    }

    console.error(err);

    return res.status(500).json({
        message: 'Erro interno no servidor'
    });
});

module.exports = app;