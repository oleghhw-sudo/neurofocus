import { create } from 'zustand'
import { supabase } from '@/lib/supabase'
import type { Session } from '@supabase/supabase-js'

interface AuthStore {
  session: Session | null
  isLoading: boolean
  bootstrap: () => Promise<void>
  signOut: () => Promise<void>
}

export const useAuthStore = create<AuthStore>((set) => ({
  session: null,
  isLoading: true,

  bootstrap: async () => {
    // Register listener FIRST so it catches the URL hash token exchange
    // before getSession() resolves. This prevents the race where
    // getSession returns null, sets isLoading=false, and the hash
    // event fires after the UI already rendered the unauthenticated state.
    supabase.auth.onAuthStateChange((_event, session) => {
      set({ session, isLoading: false })
    })

    // getSession picks up any already-persisted session (native/localStorage).
    // On web with a hash callback, the listener above will fire with the
    // new session shortly after this resolves.
    const { data } = await supabase.auth.getSession()
    set({ session: data.session, isLoading: false })
  },

  signOut: async () => {
    await supabase.auth.signOut()
  },
}))
