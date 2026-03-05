<script setup lang="ts">
    import type { IconsSet, Priority, SingleTask, Status } from '@/interfaces/TaskInterfaces';
    import { ref, reactive, computed } from 'vue';

    const Priority : Priority[] = ['Baja', 'Media', 'Alta']
    const Status : Status[] = ['Por hacer', 'En progreso', 'Terminada']
    const IconsSet : IconsSet[] = ['📝', '🎨', '📊', '🔐', '📱', '✅', '🚀', '💡']
    const props = defineProps<{
        isCreating:boolean
    }>();

    const emitExit = defineEmits<{(e:'update:cancelCreating', value:boolean): void}>();

    const toggleExit = () => {
        emitExit('update:cancelCreating',!props.isCreating);
    }

    const CurrentTask = reactive<SingleTask>({
        id: '',
        Icon: '📝',
        Name: '',
        Description: '',
        Priority: 'Baja',
        Status: 'Por hacer',
        tags: [],
        position: 0,
        selected: false
    });

    CurrentTask.Priority = 'Baja';
    CurrentTask.Status = 'Por hacer';

    const updateCurrentTaskProperty = <K extends keyof SingleTask>(key : K, value : SingleTask[K], tagAction? : string) => {
        if(key != 'tags'){
            CurrentTask[key] = value;
        }
    }

    const getStatusColor = (status : Status) => {
        switch (status){
            case 'Por hacer':
                return 'bg-slate-400'
            case 'En progreso':
                return 'bg-blue-500'
            case 'Terminada':
                return 'bg-emerald-500'
        }
    }

    const tag = ref<string>('');

    const arrayTags = ref<string[]>([]);

    const addTags = () => {
        if(tag.value.trim() != ''){
            CurrentTask.tags.push(tag.value);
        }
        tag.value = ''
    }

    const deleteTags = (tag : string) => {
        CurrentTask.tags = CurrentTask.tags.filter(t => t !== tag);
    }

    const isButtonDisabled = computed(() => {
        return CurrentTask.Name.trim() === '';
    });

</script>

<template>
    <div class="h-full bg-white z-50 shadow-2xl p-10 gap-4 max-w-130">
        <button type="button" class="fixed right-[1%] hover:cursor-pointer" @click="toggleExit"><i class="pi pi-times" /></button>
        <h2 class="text-lg font-semibold text-foreground">Crear nueva Tarea</h2>
        <p class="text-sm text-muted-foreground">Crea una nueva tarea a tu área de trabajo. Llena los detalles aquí abajo.</p>
        <form class="flex flex-col h-full mt-3 w-full gap-3">
            <label class="font-medium" for="i-icon">Icono</label>
            <div class="mb-6 w-full flex justify-between gap-1 ">
                <button
                    v-for="icon in IconsSet"
                    type="button"
                    :class="`${CurrentTask.Icon == icon ? 'bg-blue-300 text-white border-blue-600' : 'bg-white text-black border-black/40'} hover:cursor-pointer active:bg-blue-950  border boreder-solid  hover:border-blue-400 rounded-lg font-medium text-base px-4 py-2.5 p-2 transition-colors`"
                    @click="updateCurrentTaskProperty('Icon',icon)"
                >{{ icon }}</button>
            </div>
            <label class="font-medium" for="i-name">Nombre</label>
            <input v-model="CurrentTask.Name" class="mb-6 border border-solid border-black/40 hover:border-blue-400 rounded-lg font-normal text-sm px-4 py-2.5"  type="text" name="Name" id="i-name" placeholder="Nombre"/>
            <label class="font-medium" for="i-description">Descripción</label>
            <textarea  class="mb-6 border border-solid border-black/40 hover:border-blue-400 rounded-lg font-normal text-sm px-4 py-2.5" type="text" name="Description" id="i-description" placeholder="Descripción" />
            <label class="font-medium" for="s-status">Prioridad</label>
            <div class="mb-6 w-full flex justify-between">
                <button
                    v-for="prior in Priority"
                    type="button"
                    :class="`${CurrentTask.Priority == prior ? 'bg-blue-600 text-white' : 'bg-white text-black'} hover:cursor-pointer active:bg-blue-950  border boreder-solid border-black/40 hover:border-blue-400 rounded-lg font-medium text-sm w-35 px-4 py-2.5 p-2 transition-colors`"
                    @click="updateCurrentTaskProperty('Priority',prior)"
                >{{ prior }}</button>
            </div>
            <label class="font-medium" for="s-status">Estado</label>
            <div class="mb-6 w-full flex justify-between">
                <button
                    v-for="st in Status"
                    type="button"
                    :class="`${CurrentTask.Status == st ? 'bg-blue-600 text-white' : 'bg-white text-black'} hover:cursor-pointer active:bg-blue-950  border boreder-solid border-black/40 hover:border-blue-400 rounded-lg font-medium text-sm w-35 px-4 py-2.5 p-2 transition-colors`"
                    @click="updateCurrentTaskProperty('Status',st)"
                >
                    <div class="flex items-center justify-center gap-2">
                        <span :class="`h-2 w-2 rounded-full ${getStatusColor(st)}`"></span>
                        {{st}}
                    </div>
                </button>
            </div>
            <label class="font-medium">Tags</label>
            <div class="mb-6 w-full flex flex-col gap-2">
                <input v-model="tag" @keyup.enter="addTags" class="border border-solid border-black/40 hover:border-blue-400 rounded-lg font-normal text-sm px-4 py-2.5" type="text" name="temp-tag" id="i-temp-tag" placeholder="Escriba y presione Enter para añadir Tags" />
                <div class="flex flex-wrap gap-2 w-full">
                    <span
                        v-for="(tag, i) in arrayTags"
                        :key="i"
                        class="px-2 py-0.5 bg-blue-100 text-blue-800 text-xs rounded-full border border-blue-200 transition-all"
                    >
                        {{`${tag}`}}
                        <button @click="deleteTags(tag)" type="button" class="hover:cursor-pointer" ><i class="pi pi-times" /></button>
                    </span>
                </div>
            </div>
            <div class="w-full h-fit py-4 flex justify-between">
                <button @click="toggleExit" type="button" class="hover:cursor-pointer active:text-white active:bg-blue-950  border boreder-solid border-black/40 hover:border-blue-400 rounded-lg font-medium text-sm px-4 py-2.5 p-2 transition-colors w-1/2 mx-1 ">Salir</button>
                <button :disabled="isButtonDisabled" @click="toggleExit" type="button" class="disabled:bg-blue-200 disabled:hover:cursor-default bg-blue-600 text-white hover:cursor-pointer active:text-white active:bg-blue-950 hover:border-blue-400 rounded-lg font-medium text-sm px-4 py-2.5 p-2 transition-colors w-1/2 mx-1 "><i class="pi pi-check"/> Crear Tarea</button>
            </div>
        </form>
    </div>
</template>