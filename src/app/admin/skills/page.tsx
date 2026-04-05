'use client'
import { useEffect, useState } from 'react'
import api from '@/lib/api'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import { Trash2 } from 'lucide-react'

interface Skill {
  _id: string
  name: string
  category: string
  level: number
}

const empty = { name: '', category: '', level: 80 }

export default function SkillsEditor() {
  const [skills, setSkills] = useState<Skill[]>([])
  const [form, setForm] = useState(empty)
  const [loading, setLoading] = useState(false)

  const fetchSkills = () =>
    api.get('/api/skills').then(({ data }) => setSkills(data))

  useEffect(() => {
    fetchSkills()
  }, [])

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await api.post('/api/skills', form)
      setForm(empty)
      fetchSkills()
      toast.success('Skill added!')
    } catch {
      toast.error('Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await api.delete(`/api/skills/${id}`)
      fetchSkills()
      toast.success('Skill deleted.')
    } catch {
      toast.error('Could not delete skill.')
    }
  }

  return (
    <div className="max-w-2xl">
      <h1 className="mb-8 text-2xl font-bold text-white">Manage Skills</h1>

      {/* Add form */}
      <form
        onSubmit={handleAdd}
        className="mb-10 rounded-xl border border-neutral-800 bg-neutral-900 p-6"
      >
        <h2 className="mb-4 font-semibold text-white">Add New Skill</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="flex flex-col gap-2">
            <Label className="text-neutral-300">Name</Label>
            <Input
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              placeholder="React"
              required
              className="border-neutral-700 bg-neutral-800 text-white"
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label className="text-neutral-300">Category</Label>
            <Input
              value={form.category}
              onChange={(e) =>
                setForm((p) => ({ ...p, category: e.target.value }))
              }
              placeholder="Frontend"
              required
              className="border-neutral-700 bg-neutral-800 text-white"
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label className="text-neutral-300">Level (1–100)</Label>
            <Input
              type="number"
              min={1}
              max={100}
              value={form.level}
              onChange={(e) =>
                setForm((p) => ({ ...p, level: Number(e.target.value) }))
              }
              className="border-neutral-700 bg-neutral-800 text-white"
            />
          </div>
        </div>
        <Button type="submit" disabled={loading} className="mt-4">
          {loading ? 'Adding...' : 'Add Skill'}
        </Button>
      </form>

      {/* Skills list */}
      <div className="flex flex-col gap-2">
        {skills.length === 0 && (
          <p className="text-sm text-neutral-500">
            No skills yet. Add one above.
          </p>
        )}
        {skills.map((skill) => (
          <div
            key={skill._id}
            className="flex items-center justify-between rounded-lg border border-neutral-800 bg-neutral-900 px-4 py-3"
          >
            <div>
              <span className="font-medium text-white">{skill.name}</span>
              <span className="ml-3 text-xs text-neutral-500">
                {skill.category}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-blue-400">{skill.level}%</span>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleDelete(skill._id)}
                className="text-neutral-500 hover:text-red-400"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
