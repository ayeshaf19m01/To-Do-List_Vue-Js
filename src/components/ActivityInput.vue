<template>
  <div class="input-section">
    <div class="input-group">
      <input 
        v-model="newActivity" 
        @keyup.enter="addActivity" 
        placeholder="What do you need to do?" 
        type="text"
      >
      <button @click="addActivity">Add</button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ActivityInput',
  data() {
    return {
      newActivity: ''
    }
  },
  methods: {
    addActivity() {
      if (this.newActivity.trim()) {
        this.$emit('add-activity', this.newActivity)
        this.newActivity = ''
      }
    }
  }
}
</script>

<style scoped>
.input-section {
  padding: 20px;
  border-bottom: 1px solid #eee;
}

.input-group {
  display: flex;
  gap: 10px;
}

input {
  flex: 1;
  padding: 12px 15px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 16px;
  outline: none;
  transition: border 0.3s;
}

input:focus {
  border-color: #4a6fc7;
}

button {
  background: #4a6fc7;
  color: white;
  border: none;
  border-radius: 6px;
  padding: 12px 20px;
  cursor: pointer;
  font-weight: 600;
  transition: background 0.3s;
}

button:hover {
  background: #3b5a9f;
}

@media (max-width: 500px) {
  .input-group {
    flex-direction: column;
  }
}
</style>