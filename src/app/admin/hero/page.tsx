'use client'
import { useEffect, useState, useRef } from 'react'
import api from '@/lib/api'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'
import Image from 'next/image'

export default function HeroEditor() {
  const fileRef = useRef<HTMLInputElement>(null)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name: '',
    title: '',
    subtitle: '',
    bio: '',
    resumeUrl: '',
    githubUrl: '',
    linkedinUrl: '',
    photoUrl: '',
  })
  const [photoFile, setPhotoFile] = useState<File | null>(null)
  const [preview, setPreview] = useState('')

  useEffect(() => {
    api.get('/api/hero').then(({ data }) => {
      if (data) {
        setForm({ ...data })
        setPreview(data.photoUrl || '')
      }
    })
  }, [])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setPhotoFile(file)
    setPreview(URL.createObjectURL(file))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const formData = new FormData()
      Object.entries(form).forEach(([k, v]) => {
        if (k !== 'photoUrl') formData.append(k, v)
      })
      if (photoFile) formData.append('photo', photoFile)

      await api.put('/api/hero', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      toast.success('Hero section saved!')
    } catch {
      toast.error('Error saving changes.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl">
      <h1 className="mb-8 text-2xl font-bold text-white">Edit Hero Section</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        {/* Photo upload */}
        <div className="flex items-center gap-6">
          <div className="relative h-24 w-24 overflow-hidden rounded-full border-2 border-neutral-700 bg-neutral-800">
            {preview && (
              <Image
                src={preview}
                alt="preview"
                fill
                className="object-cover"
              />
            )}
          </div>
          <div>
            <Button
              type="button"
              variant="outline"
              onClick={() => fileRef.current?.click()}
            >
              Upload Photo
            </Button>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFile}
            />
            <p className="mt-1 text-xs text-neutral-500">
              JPG, PNG or WebP. Max 5MB.
            </p>
          </div>
        </div>

        {[
          { name: 'name', label: 'Full Name', placeholder: 'John Doe' },
          {
            name: 'title',
            label: 'Title',
            placeholder: 'Full Stack Developer',
          },
          {
            name: 'subtitle',
            label: 'Subtitle',
            placeholder: 'Building things for the web',
          },
          {
            name: 'resumeUrl',
            label: 'Resume URL',
            placeholder: 'https://...',
          },
          {
            name: 'githubUrl',
            label: 'GitHub URL',
            placeholder: 'https://github.com/...',
          },
          {
            name: 'linkedinUrl',
            label: 'LinkedIn URL',
            placeholder: 'https://linkedin.com/in/...',
          },
        ].map(({ name, label, placeholder }) => (
          <div key={name} className="flex flex-col gap-2">
            <Label className="text-neutral-300">{label}</Label>
            <Input
              name={name}
              value={(form as any)[name]}
              onChange={handleChange}
              placeholder={placeholder}
              className="border-neutral-700 bg-neutral-800 text-white"
            />
          </div>
        ))}

        <div className="flex flex-col gap-2">
          <Label className="text-neutral-300">Bio</Label>
          <Textarea
            name="bio"
            value={form.bio}
            onChange={handleChange}
            placeholder="A short bio about yourself..."
            rows={4}
            className="border-neutral-700 bg-neutral-800 text-white"
          />
        </div>

        <Button type="submit" disabled={loading} className="w-fit">
          {loading ? 'Saving...' : 'Save Changes'}
        </Button>
      </form>
    </div>
  )
}
