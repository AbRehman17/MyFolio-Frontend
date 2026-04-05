'use client'
import { useEffect, useState, useRef } from 'react'
import api from '@/lib/api'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'
import { Trash2, Pencil, X } from 'lucide-react'
import Image from 'next/image'

interface Project {
  _id: string
  title: string
  description: string
  techStack: string[]
  imageUrl?: string
  liveUrl?: string
  githubUrl?: string
  featured: boolean
}

const empty = {
  title: '',
  description: '',
  techStack: '',
  liveUrl: '',
  githubUrl: '',
  featured: false,
}

export default function ProjectsEditor() {
  const fileRef = useRef<HTMLInputElement>(null)
  const [projects, setProjects] = useState<Project[]>([])
  const [form, setForm] = useState(empty)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [preview, setPreview] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const fetchProjects = () =>
    api.get('/api/projects').then(({ data }) => setProjects(data))

  useEffect(() => {
    fetchProjects()
  }, [])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }))
  }

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setImageFile(file)
    setPreview(URL.createObjectURL(file))
  }

  const handleEdit = (project: Project) => {
    setEditingId(project._id)
    setForm({
      title: project.title,
      description: project.description,
      techStack: project.techStack.join(', '),
      liveUrl: project.liveUrl || '',
      githubUrl: project.githubUrl || '',
      featured: project.featured,
    })
    setPreview(project.imageUrl || '')
    setImageFile(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleCancel = () => {
    setEditingId(null)
    setForm(empty)
    setPreview('')
    setImageFile(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const formData = new FormData()
      formData.append('title', form.title)
      formData.append('description', form.description)
      formData.append('techStack', form.techStack)
      formData.append('liveUrl', form.liveUrl)
      formData.append('githubUrl', form.githubUrl)
      formData.append('featured', String(form.featured))
      if (imageFile) formData.append('image', imageFile)

      if (editingId) {
        await api.put(`/api/projects/${editingId}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        })
        toast.success('Project updated!')
      } else {
        await api.post('/api/projects', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        })
        toast.success('Project added!')
      }

      handleCancel()
      fetchProjects()
    } catch {
      toast.error('Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await api.delete(`/api/projects/${id}`)
      fetchProjects()
      toast.success('Project deleted.')
    } catch {
      toast.error('Could not delete project.')
    }
  }

  return (
    <div className="max-w-2xl">
      <h1 className="mb-8 text-2xl font-bold text-white">Manage Projects</h1>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="mb-10 rounded-xl border border-neutral-800 bg-neutral-900 p-6"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold text-white">
            {editingId ? 'Edit Project' : 'Add New Project'}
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
          {/* Image upload */}
          <div className="flex items-center gap-4">
            {preview && (
              <div className="relative h-20 w-32 overflow-hidden rounded-lg border border-neutral-700">
                <Image
                  src={preview}
                  alt="preview"
                  fill
                  className="object-cover"
                />
              </div>
            )}
            <div>
              <Button
                type="button"
                variant="outline"
                onClick={() => fileRef.current?.click()}
              >
                {preview ? 'Change Image' : 'Upload Image'}
              </Button>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFile}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label className="text-neutral-300">Title</Label>
            <Input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="My Awesome Project"
              required
              className="border-neutral-700 bg-neutral-800 text-white"
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label className="text-neutral-300">Description</Label>
            <Textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="What does this project do?"
              rows={3}
              required
              className="border-neutral-700 bg-neutral-800 text-white"
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label className="text-neutral-300">
              Tech Stack{' '}
              <span className="text-neutral-500">(comma separated)</span>
            </Label>
            <Input
              name="techStack"
              value={form.techStack}
              onChange={handleChange}
              placeholder="React, Node.js, MongoDB"
              className="border-neutral-700 bg-neutral-800 text-white"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label className="text-neutral-300">Live URL</Label>
              <Input
                name="liveUrl"
                value={form.liveUrl}
                onChange={handleChange}
                placeholder="https://..."
                className="border-neutral-700 bg-neutral-800 text-white"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label className="text-neutral-300">GitHub URL</Label>
              <Input
                name="githubUrl"
                value={form.githubUrl}
                onChange={handleChange}
                placeholder="https://github.com/..."
                className="border-neutral-700 bg-neutral-800 text-white"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="featured"
              checked={form.featured}
              onChange={(e) =>
                setForm((p) => ({ ...p, featured: e.target.checked }))
              }
              className="h-4 w-4 accent-blue-500"
            />
            <Label
              htmlFor="featured"
              className="text-neutral-300 cursor-pointer"
            >
              Mark as featured project
            </Label>
          </div>
        </div>

        <Button type="submit" disabled={loading} className="mt-6">
          {loading
            ? editingId
              ? 'Updating...'
              : 'Adding...'
            : editingId
              ? 'Update Project'
              : 'Add Project'}
        </Button>
      </form>

      {/* Projects list */}
      <div className="flex flex-col gap-3">
        {projects.length === 0 && (
          <p className="text-sm text-neutral-500">
            No projects yet. Add one above.
          </p>
        )}
        {projects.map((project) => (
          <div
            key={project._id}
            className="flex items-start justify-between gap-4 rounded-lg border border-neutral-800 bg-neutral-900 p-4"
          >
            <div className="flex items-start gap-3">
              {project.imageUrl && (
                <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-md border border-neutral-700">
                  <Image
                    src={project.imageUrl}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-medium text-white">
                    {project.title}
                  </span>
                  {project.featured && (
                    <span className="rounded-full bg-blue-500/20 px-2 py-0.5 text-xs text-blue-400">
                      Featured
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-xs text-neutral-500 line-clamp-1">
                  {project.techStack.join(' · ')}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleEdit(project)}
                className="text-neutral-500 hover:text-blue-400"
              >
                <Pencil className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleDelete(project._id)}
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
