<template>
  <div class="activities">
    <div v-if="activities.length === 0" class="empty-state">
      <i class="fas fa-clipboard-list"></i>
      <p>No activities found</p>
    </div>

    <div
      v-for="activity in activities"
      :key="activity.id"
      :class="['activity-item', activity.completed ? 'completed' : '']"
    >
      <span class="activity-text">{{ activity.text }}</span>

      <button
        :class="['action-btn', 'complete']"
        @click="$emit('toggle-activity', activity.id)"
      >
        <i :class="activity.completed ? 'fas fa-redo' : 'fas fa-check'"></i>
      </button>

      <div class="actions">
        <button
          :class="['action-btn', 'delete']"
          @click="$emit('delete-activity', activity.id)"
        >
          <i class="fas fa-trash"></i>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "ActivityList",
  props: {
    activities: {
      type: Array,
      required: true,
      default: () => [],
    },
  },
  emits: ["toggle-activity", "delete-activity"],
};
</script>

<style scoped>
.activities {
  max-height: 350px;
  overflow-y: auto;
}

.activity-item {
  display: flex;
  align-items: center;
  padding: 15px 20px;
  border-bottom: 1px solid #f1f1f1;
  transition: background 0.2s;
}

.activity-item:hover {
  background: #f9f9f9;
}

.activity-item.completed .activity-text {
  text-decoration: line-through;
  color: #888;
}

.activity-text {
  flex: 1;
  margin: 0 15px;
  word-break: break-word;
}
.action-btn {
  margin-right: 10px; /* space between buttons */
}

.action-btn:last-child {
  margin-right: 0; /* remove space after last one */
}

.actions {
  display: flex;
  gap: 10px;
}

.action-btn {
  background: transparent;
  color: #666;
  padding: 5px;
  font-size: 14px;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  cursor: pointer;
  transition: background 0.2s;
}

.action-btn:hover {
  background: #f1f1f1;
}

.action-btn.delete {
  color: #ff4757;
}

.action-btn.delete:hover {
  background: rgba(255, 71, 87, 0.1);
}

.action-btn.complete {
  color: #2ed573;
}

.action-btn.complete:hover {
  background: rgba(46, 213, 115, 0.1);
}

.empty-state {
  text-align: center;
  padding: 30px;
  color: #888;
}

.empty-state i {
  font-size: 50px;
  margin-bottom: 15px;
  opacity: 0.5;
}
</style>
