'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function updateProfileSettings(midsemDate: string, endsemDate: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Unauthorized' }

  const { error } = await supabase.from('profile_settings').upsert({
    user_id: user.id,
    midsem_date: midsemDate,
    endsem_date: endsemDate,
    updated_at: new Date().toISOString()
  })

  if (error) return { error: error.message }
  revalidatePath('/settings')
  revalidatePath('/')
  return { success: true }
}

export async function addSubject(name: string, time: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Unauthorized' }

  const { error } = await supabase.from('subjects').insert({
    user_id: user.id,
    name,
    time
  })

  if (error) return { error: error.message }
  revalidatePath('/settings')
  revalidatePath('/attendance')
  revalidatePath('/')
  return { success: true }
}
