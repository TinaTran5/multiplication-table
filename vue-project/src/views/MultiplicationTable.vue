<script setup>
import { ref } from 'vue'

let rows = ref(10)
let cols = ref(10)
let name = ref(null)
</script>

<template>
  <h1>Multiplication Table</h1>
  <div>
    <div class="inputs">
      <label id="name">
        <span>Name: </span>
        <input id="name" v-model="name" />
      </label>

      <label id="row">
        <span>Rows: </span>
        <input id="rows" type="number" v-model.number="rows" />
      </label>

      <label id="column">
        <span>Columns: </span>
        <input id="cols" type="number" v-model.number="cols" />
      </label>

      <p>Hi there {{ name }}, let's build our table:</p>
      <p>Hi there <span v-html="name" />, let's build our table:</p>

      <!--      vue conditional -->
      <p v-if="name">Hi there {{ name }}, let's build our table:</p>
      <p v-else>Hi there!</p>

      <p>You want {{ rows }} rows</p>
      <p>You want {{ cols }} cols</p>

      <table>
        <tr v-for="row in rows" :key="row">
          <td v-for="col in cols" :key="col">
            {{ row * col }}
          </td>
        </tr>
      </table>
    </div>
  </div>
</template>

<style scoped>
h1 {
  text-align: center;
}

div.inputs {
  width: 50%;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin: 0 auto;
}

label {
  padding: 1em;
  border: 1px solid black;
}
</style>
