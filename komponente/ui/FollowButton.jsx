'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import clsx from 'clsx'

export default function FollowButton({ userId, initialFollow }) {
  const [following, setFollowing] = useState(initialFollow)
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const toggle = async () => {
    if (loading) return
    setLoading(true)
    try {
      const res = await fetch(`/api/korisnici/${userId}/prati`, { method: 'POST' })
      if (!res.ok) throw new Error('Greška prilikom slanja zahtjeva.')
      setFollowing(!following)
      router.refresh()
    } catch (err) {
      console.error('Greška:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <button
      onClick={toggle}
      disabled={loading}
      className={clsx(
        'px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center',
        loading && 'opacity-50 cursor-not-allowed',
        following
          ? 'bg-gray-600 text-white hover:bg-gray-700'
          : 'bg-yellow-400 text-yellow-900 hover:bg-yellow-500'
      )}
    >
      {loading
        ? '...'
        : following
        ? 'Prestani pratiti'
        : 'Prati'}
    </button>
  )
}
