'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function addDeadline(title: string, subject: string, dueDate: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Unauthorized' }

  const { error } = await supabase.from('deadlines').insert({
    user_id: user.id,
    title,
    subject,
    due_date: dueDate
  })

  if (error) return { error: error.message }
  revalidatePath('/deadlines')
  revalidatePath('/')
  return { success: true }
}

export async function deleteDeadline(id: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Unauthorized' }

  const { error } = await supabase.from('deadlines').delete().eq('id', id).eq('user_id', user.id)

  if (error) return { error: error.message }
  revalidatePath('/deadlines')
  revalidatePath('/')
  return { success: true }
}
