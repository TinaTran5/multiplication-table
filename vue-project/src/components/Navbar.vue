<script setup>

</script>

<template>
  <nav>
    <router-link :to="{ name: 'Home'}">Home</router-link> |
    <router-link :to="{ name: 'MultiplicationTable'}">Multiplication Table</router-link> |
    <router-link :to="{ name: 'AboutMe'}">About Me</router-link>
  </nav>
</template>

<style scoped>
nav {
  display: flex;
  gap: 15px;
  justify-content: center;
  /* code here would apply to the contents of nav (like the links) */

  a {
    text-decoration: none;

    &.router-link-active {
      font-weight: bold;
      text-decoration: underline;
    }
  }
}
</style>
