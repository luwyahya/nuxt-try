<template>
  <div class="flex min-h-screen items-center justify-center bg-muted">
    <Card class="w-full max-w-sm">
      <CardHeader>
        <CardTitle class="text-center text-2xl">Login</CardTitle>
      </CardHeader>

      <CardContent>
        <form @submit.prevent="handleLogin" class="space-y-4">
          <div>
            <Label>Email</Label>
            <Input v-model="email" type="email" required />
          </div>

          <div>
            <Label>Password</Label>
            <Input v-model="password" type="password" required />
          </div>

          <p v-if="error" class="text-sm text-red-500">
            {{ error }}
          </p>

          <Button class="w-full" :disabled="loading">
            {{ loading ? 'Loading...' : 'Login' }}
          </Button>
        </form>
      </CardContent>
    </Card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { loginApi } from '@/services/auth.service'

const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')

const handleLogin = async () => {
  loading.value = true
  error.value = ''

  try {
    const res = await loginApi(email.value, password.value)
    localStorage.setItem('token', res.token)
    await navigateTo('/dashboard')
  } catch (e: any) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}
</script>
