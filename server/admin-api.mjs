import express from 'express'
import cors from 'cors'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = 3001

app.use(cors())
app.use(express.json())

// Path to seed-data.ts
const seedDataPath = path.join(__dirname, '../src/lib/seed-data.ts')

// Read current obras
app.get('/api/obras', (req, res) => {
  try {
    const content = fs.readFileSync(seedDataPath, 'utf-8')
    const jsonMatch = content.match(/\[\s*{[\s\S]*}\s*\]/)
    if (jsonMatch) {
      const obrasArray = eval(jsonMatch[0])
      res.json(obrasArray)
    } else {
      res.json([])
    }
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Add new obra
app.post('/api/obras', (req, res) => {
  try {
    const newObra = req.body
    const content = fs.readFileSync(seedDataPath, 'utf-8')
    
    // Parse existing obras
    const jsonMatch = content.match(/\[\s*{[\s\S]*}\s*\]/)
    const obrasArray = jsonMatch ? eval(jsonMatch[0]) : []
    
    // Generate new ID
    const newId = (Math.max(...obrasArray.map(o => parseInt(o.id) || 0), 0) + 1).toString()
    newObra.id = newId
    newObra.created_at = new Date().toISOString()
    newObra.updated_at = new Date().toISOString()
    
    obrasArray.push(newObra)
    
    // Generate new file content with proper TypeScript syntax
    const header = "import type { Obra } from './types'\n\n// EJEMPLOS DE PRUEBA - Uno por cada categoría de tipo_obra\n// Reemplazar estos ejemplos conforme se agreguen datos reales\nexport const OBRAS_SEED: Obra[] = "
    const newContent = header + JSON.stringify(obrasArray, null, 2) + '\n'
    
    fs.writeFileSync(seedDataPath, newContent, 'utf-8')
    res.json({ success: true, obra: newObra })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Update obra
app.put('/api/obras/:id', (req, res) => {
  try {
    const { id } = req.params
    const updatedData = req.body
    const content = fs.readFileSync(seedDataPath, 'utf-8')
    
    const jsonMatch = content.match(/\[\s*{[\s\S]*}\s*\]/)
    const obrasArray = jsonMatch ? eval(jsonMatch[0]) : []
    
    const index = obrasArray.findIndex(o => o.id === id)
    if (index === -1) {
      return res.status(404).json({ error: 'Obra not found' })
    }
    
    obrasArray[index] = { ...obrasArray[index], ...updatedData, updated_at: new Date().toISOString() }
    
    const header = "import type { Obra } from './types'\n\n// EJEMPLOS DE PRUEBA - Uno por cada categoría de tipo_obra\n// Reemplazar estos ejemplos conforme se agreguen datos reales\nexport const OBRAS_SEED: Obra[] = "
    const newContent = header + JSON.stringify(obrasArray, null, 2) + '\n'
    
    fs.writeFileSync(seedDataPath, newContent, 'utf-8')
    res.json({ success: true, obra: obrasArray[index] })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Delete obra
app.delete('/api/obras/:id', (req, res) => {
  try {
    const { id } = req.params
    const content = fs.readFileSync(seedDataPath, 'utf-8')
    
    const jsonMatch = content.match(/\[\s*{[\s\S]*}\s*\]/)
    const obrasArray = jsonMatch ? eval(jsonMatch[0]) : []
    
    const filtered = obrasArray.filter(o => o.id !== id)
    
    const header = "import type { Obra } from './types'\n\n// EJEMPLOS DE PRUEBA - Uno por cada categoría de tipo_obra\n// Reemplazar estos ejemplos conforme se agreguen datos reales\nexport const OBRAS_SEED: Obra[] = "
    const newContent = header + JSON.stringify(filtered, null, 2) + '\n'
    
    fs.writeFileSync(seedDataPath, newContent, 'utf-8')
    res.json({ success: true })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.listen(PORT, () => {
  console.log(`Admin API running at http://localhost:${PORT}`)
})
