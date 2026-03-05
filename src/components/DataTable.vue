<script setup lang="ts">
import type { SingleTask } from '../interfaces/TaskInterfaces';

    interface IDataTable{
        fields : Array<{label : keyof SingleTask}>,
        data : Array<SingleTask>
    }

    const props = defineProps<IDataTable>();
    const rowSelector = false;
</script>

<template>
    <table class="table-auto text-left">
        <thead class="">
            <th
                v-for="(item, idx) in fields"
                :key="idx"
                >
                    {{ item.label }}
            </th>
        </thead>
        <tbody>
            <tr v-for="(item, index) in data" :key="index">
                <td v-if="rowSelector">
                    <div>
                        <input
                        :id="`task-${index}`"
                        v-model="item.selected"
                        type="checkbox"
                        >
                    </div>
                </td>
                <!-- ICON <td></td> -->
                <td
                    v-for="(field, fidx) in fields"
                    :key="fidx"
                >
                    <span
                        v-if="field.label == 'tags'"
                        v-for="(tag, i) in item[field.label]"
                        :key="i"
                        class="px-2 py-0.5 bg-blue-100 text-blue-800 text-xs rounded-full border border-blue-200 hover:text-sm hover:cursor-pointer hover:bg-blue-400 transition-all"
                    >
                        {{`#${tag}`}}
                    </span>
                    <span v-else>{{ item[field.label] }}</span>
                </td>
            </tr>
        </tbody>
    </table>
</template>