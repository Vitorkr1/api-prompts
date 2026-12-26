const express = require('express')
const {GoogleGenAI} = require('@google/genai');

require('dotenv').config()

// criando a instancia e enformando a chave api
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
})

//enviando prompt

const app = express()
const PORT = process.env.PORT || 3000
app.use(express.json())

app.get('/', (req,res) => {
  res.status(200).json({Message:"api funcionando!"})
})

app.post('/api/v1/chat', async (req,res) => {
  try{
     const {prompt} = req.body;
      if( typeof prompt !== 'string' ||!prompt.trim()){
      return res.status(400).json({message:"Seu prompt não pode esta vaziu, é precisa ser uma string!"})
      }
      const resposta = await ai.models.generateContent({
        model:'gemini-2.5-flash',
        contents:prompt
      })
      res.status(200).json({message:resposta.text})

  }catch(error){
    console.error(error);
    
    res.status(500).json({message:"error no servidor"})
  }
})

app.listen(PORT, () => {
  console.log(`servidor rodando em http://localhost:${PORT}`);
  
})