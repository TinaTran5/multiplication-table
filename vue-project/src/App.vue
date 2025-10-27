<script setup>
</script>

<template>
  <section class="web-app-container">
    <header>
      <h1>Multiplication Table Project</h1>
      <nav>
        <router-link :to="{ name: 'Home'}">Home</router-link> |
        <router-link :to="{ name: 'MultiplicationTable'}">Multiplication Table</router-link> |
        <router-link :to="{ name: 'AboutMe'}">About Me</router-link>
      </nav>

    </header>

    <section class="page-content">
      <router-view/>
    </section>

    <footer>
      <p>&copy; Tina 2025</p>
    </footer>
  </section>
</template>

<style scoped>
h1 {
  text-align: center;
}
section.web-app-container {
  max-width: 80%;
  border: 1px solid black;
  margin: 0 auto;

  header {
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
    }

  section.page-content {
    margin: 10px 0;
    background-color: lightgray;
    padding: 20px;
    }

  footer {
    p {
      text-align: center;
      }
    }
}
</style>
<!--<script setup lang="ts">-->
<!--import MultiplicationTable from "./views/MultiplicationTable.vue";-->
<!--</script>-->

