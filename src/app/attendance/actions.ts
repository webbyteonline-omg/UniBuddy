'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function markAttendance(subjectId: string, date: string, status: 'present' | 'absent') {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Unauthorized' }

  // Check if an attendance record for this date and subject already exists
  const { data: existingLog } = await supabase
    .from('attendance_log')
    .select('*')
    .eq('user_id', user.id)
    .eq('subject_id', subjectId)
    .eq('date', date)
    .single()

  let oldStatus = null;
  if (existingLog) {
    oldStatus = existingLog.status;
    const { error: updateError } = await supabase
      .from('attendance_log')
      .update({ status })
      .eq('id', existingLog.id)
    if (updateError) return { error: updateError.message }
  } else {
    // Wait, let's just insert a new log. Wait, we should probably calculate classes_attended and total_classes!
    // If we mark present for the first time: total_classes + 1, classes_attended + 1
    // If we mark absent for the first time: total_classes + 1
    // If we switch from present to absent: classes_attended - 1
    // If we switch from absent to present: classes_attended + 1
    const { error: insertError } = await supabase
      .from('attendance_log')
      .insert({
        user_id: user.id,
        subject_id: subjectId,
        date: date,
        status: status
      })
    if (insertError) return { error: insertError.message }
  }

  // Calculate new totals for the subject
  const { data: subject } = await supabase
    .from('subjects')
    .select('*')
    .eq('id', subjectId)
    .single()
    
  if (subject) {
    let totalClasses = subject.total_classes;
    let classesAttended = subject.classes_attended;
    
    if (!existingLog) {
      totalClasses += 1;
      if (status === 'present') classesAttended += 1;
    } else {
      if (oldStatus === 'present' && status === 'absent') classesAttended -= 1;
      if (oldStatus === 'absent' && status === 'present') classesAttended += 1;
    }
    
    await supabase.from('subjects').update({
      total_classes: totalClasses,
      classes_attended: classesAttended
    }).eq('id', subjectId)
  }

  revalidatePath('/attendance')
  revalidatePath('/')
  return { success: true }
}
