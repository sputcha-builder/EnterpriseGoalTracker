import { NextResponse } from 'next/server'
import { getSession, defaultSession } from '@/lib/session'

export async function POST() {
  const session = await getSession()

  // Clear session
  session.userId = defaultSession.userId
  session.email = defaultSession.email
  session.role = defaultSession.role
  session.evpOrgId = defaultSession.evpOrgId
  session.isLoggedIn = defaultSession.isLoggedIn
  await session.save()

  return NextResponse.json({ success: true })
}
