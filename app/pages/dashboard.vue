<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold">Dashboard</h1>

    <Card class="mt-4 max-w-sm">
      <CardHeader>
        <CardTitle>Status Login</CardTitle>
      </CardHeader>
      <CardContent>
        <p class="text-sm text-muted-foreground">
          Token: {{ token }}
        </p>
      </CardContent>
    </Card>

    <Button class="mt-4" @click="logout">
      Logout
    </Button>
  </div>
</template>

<script setup>
const token = process.client
  ? localStorage.getItem('token')
  : null

const logout = () => {
  localStorage.removeItem('token')
  navigateTo('/login')
}

definePageMeta({
  middleware: 'auth'
})

</script>
