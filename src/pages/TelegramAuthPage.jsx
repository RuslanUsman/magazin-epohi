import { useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'
import { useNavigate } from 'react-router-dom'

function TelegramAuthPage() {
  const navigate = useNavigate()

  useEffect(() => {
    const url = new URL(window.location.href)
    const data = Object.fromEntries(url.searchParams.entries())

    async function login() {
      const response = await fetch('https://ivpqzfaobrszrlvhyrjl.supabase.co/functions/v1/smart-responder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })

      const result = await response.json()

      if (result.session) {
        await supabase.auth.setSession(result.session)
        navigate('/profile')
      }
    }

    login()
  }, [])

  return <div>Авторизация через Telegram...</div>
}

export default TelegramAuthPage
