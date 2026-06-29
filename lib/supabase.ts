import { createClient } from '@supabase/supabase-js'

// Initialize Supabase client with environment variables (set these in
// .env.local locally, and in Vercel/Netlify env vars when deployed).
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

const isValidUrl = (url: string) => /^https?:\/\//i.test(url)

// `supabase` is null until the env vars are set. Every function below checks
// for null first, so the public site works perfectly even before Supabase is
// configured — admin features simply stay dormant.
export const supabase =
  supabaseUrl && supabaseAnonKey && isValidUrl(supabaseUrl)
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null

export const isSupabaseConfigured = () => supabase !== null

// ---- Types -----------------------------------------------------------------

export type QuoteRequest = {
  id: string
  name: string
  phone: string
  service: string
  message: string
  created_at: string
}

export type Project = {
  id: string
  title: string
  before_url: string
  after_url: string
  display_order: number
  created_at: string
}

// ---- Quote requests (the contact form "inbox") -----------------------------

/** Save a quote request from the contact form so it appears in the admin inbox. */
export async function submitQuoteRequest(
  data: Omit<QuoteRequest, 'id' | 'created_at'>
) {
  try {
    if (!supabase) throw new Error('Supabase is not configured.')
    const { data: result, error } = await supabase
      .from('quote_requests')
      .insert([{ ...data, created_at: new Date().toISOString() }])
      .select()
    if (error) throw error
    return { success: true, data: result }
  } catch (error) {
    console.error('Error submitting quote request:', error)
    return { success: false, error }
  }
}

/** Read all quote requests, newest first (admin only — RLS enforces this). */
export async function getQuoteRequests() {
  try {
    if (!supabase) throw new Error('Supabase is not configured.')
    const { data, error } = await supabase
      .from('quote_requests')
      .select('*')
      .order('created_at', { ascending: false })
    if (error) throw error
    return { success: true, data: data as QuoteRequest[] }
  } catch (error) {
    console.error('Error fetching quote requests:', error)
    return { success: false, error, data: [] as QuoteRequest[] }
  }
}

/** Delete a quote request once it's been dealt with. */
export async function deleteQuoteRequest(id: string) {
  try {
    if (!supabase) throw new Error('Supabase is not configured.')
    const { error } = await supabase.from('quote_requests').delete().eq('id', id)
    if (error) throw error
    return { success: true }
  } catch (error) {
    console.error('Error deleting quote request:', error)
    return { success: false, error }
  }
}

// ---- Projects (before / after gallery) -------------------------------------

/** Read the before/after projects shown on the public site, in order. */
export async function getProjects() {
  try {
    if (!supabase) throw new Error('Supabase is not configured.')
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('display_order', { ascending: true })
    if (error) throw error
    return { success: true, data: data as Project[] }
  } catch (error) {
    console.error('Error fetching projects:', error)
    return { success: false, error, data: [] as Project[] }
  }
}

/** Add a before/after project to the gallery. */
export async function addProject(data: {
  title: string
  before_url: string
  after_url: string
  display_order?: number
}) {
  try {
    if (!supabase) throw new Error('Supabase is not configured.')
    const { data: result, error } = await supabase
      .from('projects')
      .insert([
        {
          title: data.title,
          before_url: data.before_url,
          after_url: data.after_url,
          display_order: data.display_order ?? 0,
          created_at: new Date().toISOString(),
        },
      ])
      .select()
    if (error) throw error
    return { success: true, data: result }
  } catch (error) {
    console.error('Error adding project:', error)
    return { success: false, error }
  }
}

/** Delete a project from the gallery. */
export async function deleteProject(id: string) {
  try {
    if (!supabase) throw new Error('Supabase is not configured.')
    const { error } = await supabase.from('projects').delete().eq('id', id)
    if (error) throw error
    return { success: true }
  } catch (error) {
    console.error('Error deleting project:', error)
    return { success: false, error }
  }
}

// ---- Image upload to Supabase storage --------------------------------------

/** Upload an image file and return its public URL. */
export async function uploadImage(file: File, folder = 'projects') {
  try {
    if (!supabase) throw new Error('Supabase is not configured.')
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_')
    const filePath = `${folder}/${Date.now()}_${safeName}`
    const { data, error } = await supabase.storage
      .from('public')
      .upload(filePath, file, { cacheControl: '3600', upsert: false })
    if (error) throw error
    const { data: urlData } = supabase.storage.from('public').getPublicUrl(data.path)
    return { success: true, url: urlData.publicUrl }
  } catch (error) {
    console.error('uploadImage error:', error)
    return { success: false, error }
  }
}
