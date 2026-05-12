'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'

export async function createLog(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('Unauthorized')
  }

  const clientName = formData.get('client_name') as string
  const date = formData.get('date') as string
  const topic = formData.get('topic') as string
  const details = formData.get('details') as string
  const nextSteps = formData.get('next_steps') as string

  // 1. Check if client exists for this user, if not create one
  let clientId = null

  const { data: existingClients } = await supabase
    .from('clients')
    .select('id')
    .eq('user_id', user.id)
    .eq('name', clientName)
    .limit(1)

  if (existingClients && existingClients.length > 0) {
    clientId = existingClients[0].id
  } else {
    const { data: newClient, error: clientError } = await supabase
      .from('clients')
      .insert({ user_id: user.id, name: clientName })
      .select('id')
      .single()

    if (clientError) throw clientError
    clientId = newClient.id
  }

  // 2. Create the counseling log
  const { error: logError } = await supabase
    .from('counseling_logs')
    .insert({
      user_id: user.id,
      client_id: clientId,
      date,
      topic,
      details,
      next_steps: nextSteps
    })

  if (logError) throw logError

  revalidatePath('/dashboard')
  redirect('/dashboard')
}

export async function updateLog(id: string, formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('Unauthorized')
  }

  const clientName = formData.get('client_name') as string
  const date = formData.get('date') as string
  const topic = formData.get('topic') as string
  const details = formData.get('details') as string
  const nextSteps = formData.get('next_steps') as string

  let clientId = null

  const { data: existingClients } = await supabase
    .from('clients')
    .select('id')
    .eq('user_id', user.id)
    .eq('name', clientName)
    .limit(1)

  if (existingClients && existingClients.length > 0) {
    clientId = existingClients[0].id
  } else {
    const { data: newClient, error: clientError } = await supabase
      .from('clients')
      .insert({ user_id: user.id, name: clientName })
      .select('id')
      .single()

    if (clientError) throw clientError
    clientId = newClient.id
  }

  const { error: logError } = await supabase
    .from('counseling_logs')
    .update({
      client_id: clientId,
      date,
      topic,
      details,
      next_steps: nextSteps,
      updated_at: new Date().toISOString()
    })
    .eq('id', id)
    .eq('user_id', user.id)

  if (logError) throw logError

  revalidatePath('/dashboard')
  revalidatePath(`/logs/${id}`)
  redirect('/dashboard')
}

export async function deleteLog(id: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('Unauthorized')
  }

  const { error } = await supabase
    .from('counseling_logs')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id)

  if (error) throw error

  revalidatePath('/dashboard')
  redirect('/dashboard')
}
