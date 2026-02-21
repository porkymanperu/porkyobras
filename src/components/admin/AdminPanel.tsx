import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const OBRA_TYPES = [
  'mega_obras',
  'agua_emergencia',
  'hospitales_solidaridad',
  'ollas_comunes',
  'motos_policia',
  'centro_historico',
  'anulacion_peajes',
  'infraestructura_lima_este',
  'infraestructura_lima_sur',
  'infraestructura_lima_norte',
  'infraestructura_lima_centro'
]

const ESTADOS = ['ejecutado', 'en_ejecucion', 'adjudicado']

export function AdminPanel() {
  const [obras, setObras] = useState([])
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    ubicacion_lat: '',
    ubicacion_lng: '',
    ubicacion_texto: '',
    tipo_obra: 'mega_obras',
    foto_actual_url: '',
    foto_anterior_url: '',
    link_mas_info: '',
    estado: 'adjudicado',
    fecha_foto_actual: '',
    fecha_foto_anterior: '',
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    fetchObras()
  }, [])

  const fetchObras = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/obras')
      const data = await response.json()
      setObras(data)
    } catch (error) {
      setMessage(`Error cargando obras: ${error.message}`)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const response = await fetch('http://localhost:3001/api/obras', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          ubicacion_lat: parseFloat(formData.ubicacion_lat),
          ubicacion_lng: parseFloat(formData.ubicacion_lng),
        })
      })
      
      if (response.ok) {
        setMessage('✅ Obra agregada exitosamente')
        setFormData({
          nombre: '',
          descripcion: '',
          ubicacion_lat: '',
          ubicacion_lng: '',
          ubicacion_texto: '',
          tipo_obra: 'mega_obras',
          foto_actual_url: '',
          foto_anterior_url: '',
          link_mas_info: '',
          estado: 'adjudicado',
          fecha_foto_actual: '',
          fecha_foto_anterior: '',
        })
        fetchObras()
      }
    } catch (error) {
      setMessage(`Error: ${error.message}`)
    }
    setLoading(false)
  }

  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:3001/api/obras/${id}`, { method: 'DELETE' })
      setMessage('✅ Obra eliminada')
      fetchObras()
    } catch (error) {
      setMessage(`Error: ${error.message}`)
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-2">🔧 Panel de Administración</h1>
        <p className="text-slate-400 mb-8">Gestiona las obras del mapa en tiempo real</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Formulario */}
          <div className="lg:col-span-1">
            <Card className="bg-slate-900 border-slate-700 p-6">
              <h2 className="text-xl font-bold mb-4">Agregar Nueva Obra</h2>
              <form onSubmit={handleSubmit} className="space-y-3">
                <Input
                  placeholder="Nombre"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  required
                  className="bg-slate-800 border-slate-600"
                />
                
                <Textarea
                  placeholder="Descripción"
                  value={formData.descripcion}
                  onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                  required
                  className="bg-slate-800 border-slate-600 h-24"
                />

                <Input
                  placeholder="Latitud"
                  type="number"
                  step="0.0001"
                  value={formData.ubicacion_lat}
                  onChange={(e) => setFormData({ ...formData, ubicacion_lat: e.target.value })}
                  required
                  className="bg-slate-800 border-slate-600"
                />

                <Input
                  placeholder="Longitud"
                  type="number"
                  step="0.0001"
                  value={formData.ubicacion_lng}
                  onChange={(e) => setFormData({ ...formData, ubicacion_lng: e.target.value })}
                  required
                  className="bg-slate-800 border-slate-600"
                />

                <Input
                  placeholder="Ubicación texto"
                  value={formData.ubicacion_texto}
                  onChange={(e) => setFormData({ ...formData, ubicacion_texto: e.target.value })}
                  required
                  className="bg-slate-800 border-slate-600"
                />

                <Select value={formData.tipo_obra} onValueChange={(value) => setFormData({ ...formData, tipo_obra: value })}>
                  <SelectTrigger className="bg-slate-800 border-slate-600">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-600">
                    {OBRA_TYPES.map(type => (
                      <SelectItem key={type} value={type}>{type}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Input
                  placeholder="URL foto actual"
                  value={formData.foto_actual_url}
                  onChange={(e) => setFormData({ ...formData, foto_actual_url: e.target.value })}
                  className="bg-slate-800 border-slate-600"
                />

                <Input
                  placeholder="URL foto anterior"
                  value={formData.foto_anterior_url}
                  onChange={(e) => setFormData({ ...formData, foto_anterior_url: e.target.value })}
                  className="bg-slate-800 border-slate-600"
                />

                <Select value={formData.estado} onValueChange={(value) => setFormData({ ...formData, estado: value })}>
                  <SelectTrigger className="bg-slate-800 border-slate-600">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-600">
                    {ESTADOS.map(est => (
                      <SelectItem key={est} value={est}>{est}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Input
                  placeholder="Link más info"
                  value={formData.link_mas_info}
                  onChange={(e) => setFormData({ ...formData, link_mas_info: e.target.value })}
                  className="bg-slate-800 border-slate-600"
                />

                <Button 
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                >
                  {loading ? 'Guardando...' : 'Agregar Obra'}
                </Button>

                {message && (
                  <p className={`text-sm p-2 rounded ${message.includes('✅') ? 'bg-green-900 text-green-200' : 'bg-red-900 text-red-200'}`}>
                    {message}
                  </p>
                )}
              </form>
            </Card>
          </div>

          {/* Lista de obras */}
          <div className="lg:col-span-2">
            <Card className="bg-slate-900 border-slate-700 p-6">
              <h2 className="text-xl font-bold mb-4">Obras Actuales ({obras.length})</h2>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {obras.map(obra => (
                  <div key={obra.id} className="bg-slate-800 p-3 rounded flex justify-between items-start hover:bg-slate-700 transition">
                    <div className="flex-1">
                      <p className="font-semibold text-sm">{obra.nombre}</p>
                      <p className="text-xs text-slate-400">{obra.tipo_obra} • {obra.estado}</p>
                      <p className="text-xs text-slate-500">{obra.ubicacion_texto}</p>
                    </div>
                    <Button
                      onClick={() => handleDelete(obra.id)}
                      size="sm"
                      className="bg-red-600 hover:bg-red-700"
                    >
                      Eliminar
                    </Button>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
