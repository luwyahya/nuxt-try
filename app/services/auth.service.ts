export const loginApi = async (email: string, password: string) => {
  // MODE LATIHAN (MOCK)
  if (email === 'admin@test.com' && password === 'password') {
    return {
      token: 'dummy-token-123',
      user: { name: 'Admin' }
    }
  }

  throw new Error('Email atau password salah')
}
