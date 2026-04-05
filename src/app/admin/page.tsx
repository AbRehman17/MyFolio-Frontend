import Link from 'next/link'
import { User, Code2, FolderKanban, Briefcase } from 'lucide-react'

const sections = [
  {
    href: '/admin/hero',
    label: 'Hero Section',
    icon: User,
    desc: 'Name, title, photo, bio, links',
  },
  {
    href: '/admin/skills',
    label: 'Skills',
    icon: Code2,
    desc: 'Add, edit or remove skills',
  },
  {
    href: '/admin/projects',
    label: 'Projects',
    icon: FolderKanban,
    desc: 'Manage your project showcase',
  },
  {
    href: '/admin/experience',
    label: 'Experience',
    icon: Briefcase,
    desc: 'Work history and timeline',
  },
]

export default function AdminHome() {
  return (
    <div>
      <h1 className="mb-2 text-3xl font-bold text-white">Dashboard</h1>
      <p className="mb-10 text-neutral-400">
        Select a section below to edit your portfolio content.
      </p>

      <div className="grid gap-4 md:grid-cols-2">
        {sections.map(({ href, label, icon: Icon, desc }) => (
          <Link
            key={href}
            href={href}
            className="flex items-start gap-4 rounded-xl border border-neutral-800 bg-neutral-900 p-6 transition-colors hover:border-blue-500/50 hover:bg-neutral-800"
          >
            <div className="rounded-lg bg-blue-500/10 p-2.5">
              <Icon className="h-5 w-5 text-blue-400" />
            </div>
            <div>
              <h2 className="font-semibold text-white">{label}</h2>
              <p className="text-sm text-neutral-400">{desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
