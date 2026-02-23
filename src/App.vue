<script setup>
import { RouterView } from 'vue-router';

</script>

<template>
  <nav class="navbar navbar-expand-lg bg-primary">
    <router-link style="color: white;" to="/home">Home |</router-link>
    <router-link style="color: white;" to="/info"> user |</router-link>
  </nav>
  <RouterView/>
</template>
