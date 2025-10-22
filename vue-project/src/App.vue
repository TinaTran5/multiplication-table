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
section.web-app-container {
  min-width: 80%;
  border: 1px solid black;
  margin: 0 auto;

  section.page-content {
    background-color: lightgray;
  }

  header {
    nav {
      display: flex;
      justify-content: center;
      gap: 1em;

      a {
        text-decoration: none;
        /* only apply to a tags that are inside the nav and header and have the class */

        &.router-link-active {
          font-weight: bold;
        }
      }
    }
  }

  footer {
    p {
      text-align: center;
    }
  }
}
</style>
