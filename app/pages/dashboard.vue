<template>
  <div class="min-h-screen bg-muted p-6">
    
    <div class="flex items-center justify-between mb-6">
      <h1 class="text-2xl font-bold">Dashboard</h1>
      <Button>Tambah Data</Button>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <Card>
        <CardHeader>
          <CardTitle>Total User</CardTitle>
        </CardHeader>
        <CardContent>
          <p class="text-3xl font-bold">128</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Transaksi</CardTitle>
        </CardHeader>
        <CardContent>
          <p class="text-3xl font-bold">76</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Status Server</CardTitle>
        </CardHeader>
        <CardContent>
          <Badge variant="success">Online</Badge>
        </CardContent>
      </Card>
    </div>

    <!-- Table -->
    <Card>
      <CardHeader>
        <CardTitle>Aktivitas Terbaru</CardTitle>
      </CardHeader>
      <CardContent>
        <table class="w-full text-sm">
          <thead class="border-b">
            <tr class="text-left">
              <th class="py-2">User</th>
              <th>Aksi</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b">
              <td class="py-2">Yahya</td>
              <td>Login</td>
              <td>
                <Badge>Success</Badge>
              </td>
            </tr>
            <tr class="border-b">
              <td class="py-2">Admin</td>
              <td>Update Data</td>
              <td>
                <Badge variant="destructive">Failed</Badge>
              </td>
            </tr>
          </tbody>
        </table>
      </CardContent>
    </Card>
  </div>
</template>

<script setup>
</script>
