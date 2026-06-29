'use client'

import { useEffect, useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { Inbox, Image as ImageIcon, LogOut, Trash2, Phone } from 'lucide-react'
import { supabase } from '../../../lib/supabase'
import { isAdminEmail } from '../../../lib/admin'
import {
  getQuoteRequests,
  deleteQuoteRequest,
  getProjects,
  addProject,
  deleteProject,
  uploadImage,
  type QuoteRequest,
  type Project,
} from '../../../lib/supabase'
import AlphaLogo from '../../components/AlphaLogo'

export default function AdminDashboard() {
  const router = useRouter()
  const [authorized, setAuthorized] = useState(false)
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState<'requests' | 'projects'>('requests')

  const [requests, setRequests] = useState<QuoteRequest[]>([])
  const [projects, setProjects] = useState<Project[]>([])

  // New-project form state
  const [title, setTitle] = useState('')
  const [beforeFile, setBeforeFile] = useState<File | null>(null)
  const [afterFile, setAfterFile] = useState<File | null>(null)
  const [uploading, setUploading] = useState(false)

  const refresh = useCallback(async () => {
    const [r, p] = await Promise.all([getQuoteRequests(), getProjects()])
    if (r.success) setRequests(r.data)
    if (p.success) setProjects(p.data)
  }, [])

  useEffect(() => {
    let mounted = true
    const init = async () => {
      if (!supabase) {
        router.push('/admin')
        return
      }
      const { data: { session } } = await supabase.auth.getSession()
      if (!session || !isAdminEmail(session.user?.email)) {
        if (session) await supabase.auth.signOut()
        router.push('/admin')
        return
      }
      if (mounted) setAuthorized(true)
      await refresh()
      if (mounted) setLoading(false)
    }
    init()
    return () => { mounted = false }
  }, [router, refresh])

  const handleLogout = async () => {
    if (supabase) await supabase.auth.signOut()
    router.push('/admin')
  }

  const handleAddProject = async () => {
    if (!title || !beforeFile || !afterFile) {
      alert('Please add a title and choose both a Before and After photo.')
      return
    }
    setUploading(true)
    try {
      const [b, a] = await Promise.all([
        uploadImage(beforeFile, 'projects'),
        uploadImage(afterFile, 'projects'),
      ])
      if (!b.success || !b.url || !a.success || !a.url) {
        alert('Upload failed; please try again.')
        return
      }
      const res = await addProject({
        title,
        before_url: b.url,
        after_url: a.url,
        display_order: projects.length,
      })
      if (!res.success) {
        alert('Photos uploaded but the project could not be saved.')
        return
      }
      setTitle('')
      setBeforeFile(null)
      setAfterFile(null)
      ;(document.getElementById('beforeInput') as HTMLInputElement).value = ''
      ;(document.getElementById('afterInput') as HTMLInputElement).value = ''
      await refresh()
      alert('Project added — it is now live on your website!')
    } finally {
      setUploading(false)
    }
  }

  if (!authorized || loading) return null

  return (
    <div className="min-h-screen bg-alpha-navy text-alpha-white">
      {/* Header */}
      <div className="border-b border-alpha-line px-4 sm:px-6 py-4 flex justify-between items-center bg-alpha-ink">
        <div className="flex items-center gap-3">
          <AlphaLogo size="sm" />
          <span className="hidden sm:inline text-alpha-steel-dark">|</span>
          <span className="hidden sm:inline font-display uppercase tracking-wide text-alpha-steel">
            Dashboard
          </span>
        </div>
        <button
          onClick={handleLogout}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-alpha-white bg-alpha-navy-light border border-alpha-line rounded-lg hover:border-alpha-green/40 transition-alpha"
        >
          <LogOut className="w-4 h-4" /> Logout
        </button>
      </div>

      {/* Tabs */}
      <div className="border-b border-alpha-line px-4 sm:px-6">
        <div className="flex gap-6">
          {[
            { key: 'requests', label: 'Quote Requests', icon: Inbox, count: requests.length },
            { key: 'projects', label: 'Before / After', icon: ImageIcon, count: projects.length },
          ].map((t) => {
            const Icon = t.icon
            return (
              <button
                key={t.key}
                onClick={() => setTab(t.key as typeof tab)}
                className={`py-4 px-1 border-b-2 font-semibold transition-alpha whitespace-nowrap text-sm inline-flex items-center gap-2 ${
                  tab === t.key
                    ? 'border-alpha-green text-alpha-white'
                    : 'border-transparent text-alpha-steel hover:text-alpha-white'
                }`}
              >
                <Icon className="w-4 h-4" /> {t.label}
                <span className="text-xs bg-alpha-navy-light border border-alpha-line rounded-full px-2 py-0.5">
                  {t.count}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="max-w-3xl mx-auto p-4 sm:p-6">
        {/* Quote requests inbox */}
        {tab === 'requests' && (
          <div className="space-y-4">
            <h2 className="font-display font-bold uppercase tracking-wide text-2xl">Quote Requests</h2>
            <p className="text-alpha-steel text-sm">
              Everyone who submits the contact form shows up here.
            </p>
            {requests.length === 0 ? (
              <p className="text-alpha-steel-dark py-8 text-center">No requests yet.</p>
            ) : (
              <div className="space-y-3">
                {requests.map((r) => (
                  <div key={r.id} className="card-alpha p-5">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <p className="font-semibold text-alpha-white">{r.name}</p>
                        <a
                          href={`tel:${(r.phone || '').replace(/\s/g, '')}`}
                          className="inline-flex items-center gap-1 text-alpha-green text-sm mt-0.5"
                        >
                          <Phone className="w-3.5 h-3.5" /> {r.phone}
                        </a>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-xs bg-alpha-green/15 text-alpha-green border border-alpha-green/30 rounded px-2 py-1">
                          {r.service || 'General'}
                        </span>
                        <p className="text-xs text-alpha-steel-dark mt-1">
                          {new Date(r.created_at).toLocaleString()}
                        </p>
                      </div>
                    </div>
                    {r.message && (
                      <p className="text-alpha-steel text-sm mt-3 whitespace-pre-wrap">{r.message}</p>
                    )}
                    <button
                      onClick={async () => {
                        if (!confirm('Delete this request?')) return
                        const res = await deleteQuoteRequest(r.id)
                        if (res.success) await refresh()
                      }}
                      className="inline-flex items-center gap-1 text-xs text-red-400 hover:text-red-300 mt-3"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Delete
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Before / After projects */}
        {tab === 'projects' && (
          <div className="space-y-5">
            <h2 className="font-display font-bold uppercase tracking-wide text-2xl">Before / After</h2>
            <p className="text-alpha-steel text-sm">
              Add a project with a Before and After photo — it appears in the &quot;Our Work&quot;
              section on your website straight away.
            </p>

            <div className="card-alpha p-5 space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-1">Project title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Ablution Facility Refurbishment"
                  className="w-full px-4 py-2 bg-alpha-navy border border-alpha-line rounded-lg text-alpha-white placeholder:text-alpha-steel-dark focus:outline-none focus:border-alpha-green"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">Before photo</label>
                  <input
                    id="beforeInput"
                    type="file"
                    accept="image/*"
                    onChange={(e) => setBeforeFile(e.target.files?.[0] || null)}
                    className="text-sm text-alpha-steel"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">After photo</label>
                  <input
                    id="afterInput"
                    type="file"
                    accept="image/*"
                    onChange={(e) => setAfterFile(e.target.files?.[0] || null)}
                    className="text-sm text-alpha-steel"
                  />
                </div>
              </div>
              <button
                onClick={handleAddProject}
                disabled={uploading}
                className="btn-green disabled:opacity-60"
              >
                {uploading ? 'Uploading…' : 'Add project'}
              </button>
            </div>

            <div>
              <h3 className="font-semibold mb-3">Your projects ({projects.length})</h3>
              {projects.length === 0 ? (
                <p className="text-alpha-steel-dark text-sm">No projects yet. Add your first one above.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {projects.map((p) => (
                    <div key={p.id} className="card-alpha overflow-hidden">
                      <div className="grid grid-cols-2">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={p.before_url} alt="Before" className="w-full h-28 object-cover" />
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={p.after_url} alt="After" className="w-full h-28 object-cover" />
                      </div>
                      <div className="p-3 flex justify-between items-center">
                        <span className="text-sm truncate">{p.title}</span>
                        <button
                          onClick={async () => {
                            if (!confirm('Remove this project?')) return
                            const res = await deleteProject(p.id)
                            if (res.success) await refresh()
                          }}
                          className="text-red-400 hover:text-red-300"
                          aria-label="Delete project"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
