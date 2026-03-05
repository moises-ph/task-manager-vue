import type { SingleTask } from '../interfaces/TaskInterfaces';

export const mockTasks: SingleTask[] = [
    {
        id: '1',
        Icon: '📝',
        Name: 'Configurar el proyecto con Vite',
        Description: 'Instalar dependencias iniciales y configurar Tailwind CSS.',
        Priority: 'Alta', // Alta
        Status: 'En progreso',   // En progreso
        tags: ['Setup', 'Frontend'],
        position: 1,
        selected: false
    },
    {
        id: '2',
        Icon: '🎨',
        Name: 'Diseñar el componente DataTable',
        Description: 'Crear una tabla genérica que reciba props dinámicas.',
        Priority: 'Media', // Media
        Status: 'Por hacer',   // Pendiente
        tags: ['UI', 'Vue'],
        position: 2,
        selected: true
    },
    {
        id: '3',
        Icon: '🚀',
        Name: 'Implementar Composition API',
        Description: 'Migrar los componentes de Options API a Script Setup.',
        Priority: 'Baja',
        Status: 'Terminada',   // Completada
        tags: ['Refactor', 'TS'],
        position: 3,
        selected: false
    },
    {
        id: '4',
        Icon: '🔍',
        Name: 'Unit Testing de Helpers',
        Description: 'Escribir pruebas para las funciones de extracción de keys.',
        Priority: 'Baja', // Baja
        Status: 'Por hacer',
        tags: ['Testing'],
        position: 4,
        selected: false
    }
];