'use client'
import { useEffect, useState } from 'react'
import api from '@/lib/api'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'
import { Trash2, Pencil, X } from 'lucide-react'

interface Experience {
  _id: string
  company: string
  role: string
  startDate: string
  endDate?: string
  description?: string
}

const empty = {
  company: '',
  role: '',
  startDate: '',
  endDate: '',
  description: '',
}

export default function ExperienceEditor() {
  const [experiences, setExperiences] = useState<Experience[]>([])
  const [form, setForm] = useState(empty)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const fetchExperiences = () =>
    api.get('/api/experience').then(({ data }) => setExperiences(data))

  useEffect(() => {
    fetchExperiences()
  }, [])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }))
  }

  const handleEdit = (exp: Experience) => {
    setEditingId(exp._id)
    setForm({
      company: exp.company,
      role: exp.role,
      startDate: exp.startDate,
      endDate: exp.endDate || '',
      description: exp.description || '',
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleCancel = () => {
    setEditingId(null)
    setForm(empty)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      if (editingId) {
        await api.put(`/api/experience/${editingId}`, form)
        toast.success('Experience updated!')
      } else {
        await api.post('/api/experience', form)
        toast.success('Experience added!')
      }
      handleCancel()
      fetchExperiences()
    } catch {
      toast.error('Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await api.delete(`/api/experience/${id}`)
      fetchExperiences()
      toast.success('Experience deleted.')
    } catch {
      toast.error('Could not delete experience.')
    }
  }

  return (
    <div className="max-w-2xl">
      <h1 className="mb-8 text-2xl font-bold text-white">Manage Experience</h1>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="mb-10 rounded-xl border border-neutral-800 bg-neutral-900 p-6"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold text-white">
            {editingId ? 'Edit Experience' : 'Add New Experience'}
          </h2>
          {editingId && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={handleCancel}
              className="text-neutral-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>

        <div className="flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label className="text-neutral-300">Company</Label>
              <Input
                name="company"
                value={form.company}
                onChange={handleChange}
                placeholder="Google"
                required
                className="border-neutral-700 bg-neutral-800 text-white"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label className="text-neutral-300">Role</Label>
              <Input
                name="role"
                value={form.role}
                onChange={handleChange}
                placeholder="Senior Developer"
                required
                className="border-neutral-700 bg-neutral-800 text-white"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label className="text-neutral-300">Start Date</Label>
              <Input
                name="startDate"
                value={form.startDate}
                onChange={handleChange}
                placeholder="Jan 2022"
                required
                className="border-neutral-700 bg-neutral-800 text-white"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label className="text-neutral-300">
                End Date{' '}
                <span className="text-neutral-500">
                  (leave blank for Present)
                </span>
              </Label>
              <Input
                name="endDate"
                value={form.endDate}
                onChange={handleChange}
                placeholder="Dec 2023"
                className="border-neutral-700 bg-neutral-800 text-white"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label className="text-neutral-300">Description</Label>
            <Textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="What did you do in this role?"
              rows={3}
              className="border-neutral-700 bg-neutral-800 text-white"
            />
          </div>
        </div>

        <Button type="submit" disabled={loading} className="mt-6">
          {loading
            ? editingId
              ? 'Updating...'
              : 'Adding...'
            : editingId
              ? 'Update Experience'
              : 'Add Experience'}
        </Button>
      </form>

      {/* Experience list */}
      <div className="relative border-l border-neutral-800 pl-6">
        {experiences.length === 0 && (
          <p className="text-sm text-neutral-500">
            No experience yet. Add one above.
          </p>
        )}
        {experiences.map((exp) => (
          <div key={exp._id} className="relative mb-6 last:mb-0">
            <div className="absolute -left-[31px] h-3 w-3 rounded-full border-2 border-blue-500 bg-black" />
            <div className="rounded-xl border border-neutral-800 bg-neutral-900 p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-semibold text-white">{exp.role}</p>
                  <p className="text-sm text-blue-400">{exp.company}</p>
                  <p className="mt-0.5 text-xs text-neutral-500">
                    {exp.startDate} — {exp.endDate || 'Present'}
                  </p>
                  {exp.description && (
                    <p className="mt-2 text-sm text-neutral-400 line-clamp-2">
                      {exp.description}
                    </p>
                  )}
                </div>
                <div className="flex shrink-0 gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleEdit(exp)}
                    className="text-neutral-500 hover:text-blue-400"
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDelete(exp._id)}
                    className="text-neutral-500 hover:text-red-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
