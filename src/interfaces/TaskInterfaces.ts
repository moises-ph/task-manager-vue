export type Priority = 'Baja'  | 'Media' | 'Alta'
export type Status = 'Por hacer' | 'En progreso' | 'Terminada'

export type IconsSet = '📝'| '🎨'| '📊'| '🔐'| '📱'| '✅'| '🚀'| '💡'

export interface SingleTask{
    id : string,
    Icon : String,
    Name : String,
    Description : String,
    Priority : Priority,
    Status : Status,
    tags : Array<String>,
    position : number,
    selected : boolean
}

export interface TasksProps{
    Tasks : Array<SingleTask>
}