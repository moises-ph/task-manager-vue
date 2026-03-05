<script setup lang="ts">
    interface Props{
        isCreating : boolean
    }
    const props = defineProps<Props>();

    const emit= defineEmits<{(e: 'update:isCreating', value : boolean) : void}>();

    const toggle = () => {
        emit('update:isCreating', !props.isCreating)
    }
</script>

<template>
    <header class="w-full flex flex-col items-center gap-10">
        <h1 class="text-7xl text-center w-fit">Task Manager</h1>
        <div class="w-fit">
            <div class="flex gap-2 p-2">
                <input type="search" placeholder="Buscar tarea" class="p-2 border border-solid border-black rounded-md" />
                <button class="hover:cursor-pointer active:bg-blue-950  border boreder-solid border-black rounded-md p-2 transition-colors"><i class="pi pi-search"></i></button>
                <button @click="toggle" class="hover:cursor-pointer active:bg-blue-950  border boreder-solid border-black rounded-md p-2"><i class="pi pi-plus"> Create new Task</i></button>
            </div>
        </div>
    </header>
</template>