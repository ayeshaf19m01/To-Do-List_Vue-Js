<template>
  <div class="filters">
    <button 
      :class="['filter-btn', currentFilter === 'all' ? 'active' : '']" 
      @click="setFilter('all')"
    >
      All
    </button>
    <button 
      :class="['filter-btn', currentFilter === 'active' ? 'active' : '']" 
      @click="setFilter('active')"
    >
      Active
    </button>
    <button 
      :class="['filter-btn', currentFilter === 'completed' ? 'active' : '']" 
      @click="setFilter('completed')"
    >
      Completed
    </button>
  </div>
</template>

<script>
export default {
  name: 'ActivityFilter',
  props: {
    currentFilter: String
  },
  methods: {
    setFilter(filter) {
      this.$emit('filter-change', filter)
    }
  }
}
</script>

<style scoped>
.filters {
  display: flex;
  justify-content: center;
  padding: 10px 20px;
  background: #f8f9fa;
  border-bottom: 1px solid #eee;
}

.filter-btn {
  background: transparent;
  color: #666;
  padding: 6px 12px;
  font-size: 14px;
  border: none;
  cursor: pointer;
}

.filter-btn.active {
  color: #4a6fc7;
  font-weight: bold;
}
</style>