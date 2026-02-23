<template>
  <div>
    <h1>Users List</h1>
    <ul>
      <li v-for="user in users" :key="user.id">
        <RouterLink :to="`/user/${user.id}`">{{ user.name }}</RouterLink>
      </li>
    </ul>
  </div>
</template>

<script setup>
const users = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
  { id: 3, name: 'Charlie' },
  { id: 4, name: 'Diana' },
  { id: 5, name: 'Eve' }
];
</script>