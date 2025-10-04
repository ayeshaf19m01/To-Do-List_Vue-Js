import { reactive } from 'vue'

const store = reactive({
  state: {
    activities: []
  },
  
  init() {
    const savedActivities = localStorage.getItem('activities')
    if (savedActivities) {
      this.state.activities = JSON.parse(savedActivities)
    }
  },
  
  persist() {
    localStorage.setItem('activities', JSON.stringify(this.state.activities))
  },
  
  addActivity(text) {
    const newActivity = {
      id: Date.now(),
      text: text.trim(),
      completed: false,
      createdAt: new Date().toISOString()
    }
    
    this.state.activities.unshift(newActivity)
    this.persist()
  },
  
  toggleActivity(id) {
    const activity = this.state.activities.find(a => a.id === id)
    if (activity) {
      activity.completed = !activity.completed
      this.persist()
    }
  },
  
  deleteActivity(id) {
    const index = this.state.activities.findIndex(a => a.id === id)
    if (index !== -1) {
      this.state.activities.splice(index, 1)
      this.persist()
    }
  }
})

// Initialize the store
store.init()

export default store