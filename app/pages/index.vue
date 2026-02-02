<script setup>
definePageMeta({
  redirect: () => {
    if (import.meta.client) {
      const token = localStorage.getItem('token')
      return token ? '/dashboard' : '/login'
    }
    return '/login'
  }
})
</script>
