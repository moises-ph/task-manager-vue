<script setup lang="ts">
  import Header from './components/Header.vue'
  import { ref, computed } from 'vue';
  import CreateTask from './components/CreateTask.vue';
  import TaskList from './components/TaskList.vue';
  import TaskGrid from './components/TaskGrid.vue';
  import { type SingleTask, type TasksProps } from './interfaces/TaskInterfaces';
  import { mockTasks } from './resources/mockTasks';

  const toggleView = ref(false); // False = List | True = Grid
  const currentView = computed(() => {
    return toggleView ? TaskList : TaskGrid
  })

  // const tasks = ref<TasksProps>({Tasks : new Array<SingleTask>()});
    const tasks = ref<TasksProps>({Tasks : mockTasks});

  const isCreating = ref(false)
</script>

<template>
  <Header v-model:isCreating="isCreating" />
  <body class="p-20 gap-5">
    <div class="w-full flex flex-col">
      <component :is="currentView" :Tasks="tasks.Tasks" />
    </div>
    <Transition :class="isCreating ? '' : ''" class="fixed inset-y-0 right-0">
      <CreateTask v-if="isCreating" :isCreating v-model:cancelCreating="isCreating"/>
    </Transition>
  </body>
  <Transition name="fade">
    <div v-if="isCreating" class="fixed z-40 top-0 w-screen h-screen bg-black/40 transition-all"></div>
  </Transition>
</template>

<style scoped>
.v-enter-active,
.v-leave-active {
  transition: transform 0.3s ease-in-out;
}

.v-enter-from,
.v-leave-to {
  transform: translateX(100%);
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
