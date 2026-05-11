import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,

      login: (email, password) => {
        const users = JSON.parse(localStorage.getItem('huytruongstore-users') || '[]')
        const user = users.find((u) => u.email === email && u.password === password)
        if (user) {
          const { password: _, ...safeUser } = user
          set({ user: safeUser, isAuthenticated: true })
          return { success: true }
        }
        return { success: false, error: 'Email hoặc mật khẩu không đúng' }
      },

      register: (userData) => {
        const users = JSON.parse(localStorage.getItem('huytruongstore-users') || '[]')
        if (users.some((u) => u.email === userData.email)) {
          return { success: false, error: 'Email đã được sử dụng' }
        }
        const newUser = {
          id: `user-${Date.now()}`,
          ...userData,
          addresses: [],
          createdAt: new Date().toISOString(),
        }
        users.push(newUser)
        localStorage.setItem('huytruongstore-users', JSON.stringify(users))
        const { password: _, ...safeUser } = newUser
        set({ user: safeUser, isAuthenticated: true })
        return { success: true }
      },

      logout: () => set({ user: null, isAuthenticated: false }),

      updateProfile: (data) => {
        set((state) => ({ user: { ...state.user, ...data } }))
      },
    }),
    { name: 'huytruongstore-auth' }
  )
)
