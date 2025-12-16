import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

export default async function LabLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const cookieStore = await cookies()
  const userDataCookie = cookieStore.get('userData')
  
  if (!userDataCookie) {
    redirect('/')
  }

  try {
    // Just verify the cookie is valid JSON
    JSON.parse(userDataCookie.value)
  } catch {
    redirect('/')
  }

  return (
    <div className="max-w-4xl mx-auto prose dark:prose-invert">
      {children}
    </div>
  )
}
