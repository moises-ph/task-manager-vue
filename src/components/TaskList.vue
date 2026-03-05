<script setup lang="ts">
    import { computed, ref } from 'vue';
    import type { SingleTask, TasksProps } from '@/interfaces/TaskInterfaces';
    import DataTable from './DataTable.vue';

    const props = defineProps<TasksProps>();

    const keys: (keyof SingleTask)[] = [
        // 'id', 
        'Icon', 
        'Name', 
        'Description', 
        'Priority', 
        'Status', 
        'tags', 
        // 'position', 
        // 'selected'
    ];

    const fields : Array<{label : keyof SingleTask}> = keys.map(key => ({
        label: key
    }));

    const TableData = computed(() => ({
        fields : fields,
        data : props.Tasks
    }));
</script>

<template>
    <DataTable :fields="TableData.fields" :data="TableData.data && TableData.data.length > 0 ? TableData.data : []"  />
</template>