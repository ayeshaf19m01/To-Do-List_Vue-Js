<template>
  <div id="app">
    <div class="container">
      <div class="header">
        <h1>Activity Tracker</h1>
        <p>Manage your daily activities</p>
      </div>

      <ActivityInput @add-activity="addActivity" />

      <ActivityFilter :current-filter="filter" @filter-change="setFilter" />

      <ActivityList
        :activities="filteredActivities"
        @toggle-activity="toggleActivity"
        @delete-activity="deleteActivity"
      />
    </div>
  </div>
</template>

<script>
import ActivityInput from "./components/ActivityInput.vue";
import ActivityFilter from "./components/ActivityFilter.vue";
import ActivityList from "./components/ActivityList.vue";
import store from "./store";

export default {
  name: "App",
  components: {
    ActivityInput,
    ActivityFilter,
    ActivityList,
  },
  data() {
    return {
      filter: "all",
    };
  },
  computed: {
    filteredActivities() {
      switch (this.filter) {
        case "active":
          return store.state.activities.filter(
            (activity) => !activity.completed
          );
        case "completed":
          return store.state.activities.filter(
            (activity) => activity.completed
          );
        default:
          return store.state.activities;
      }
    },
  },
  methods: {
    addActivity(text) {
      store.addActivity(text);
    },
    toggleActivity(id) {
      store.toggleActivity(id);
    },
    deleteActivity(id) {
      store.deleteActivity(id);
    },
    setFilter(filter) {
      this.filter = filter;
    },
  },
};
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
}

body {
  background: linear-gradient(135deg, #ffffff 0%, #709ae1 100%);
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

#app {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.container {
  width: 100%;
  max-width: 500px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  overflow: hidden;
}

.header {
  background: #4a6fc7;
  color: white;
  padding: 20px;
  text-align: center;
}

.header h1 {
  font-size: 24px;
  margin-bottom: 5px;
}

.header p {
  opacity: 0.8;
}

@media (max-width: 500px) {
  .container {
    border-radius: 8px;
  }
}
</style>
