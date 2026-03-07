import { Injectable } from "@angular/core";
import { NewTaskInterface } from "./new-task/new-task.model";

@Injectable({providedIn:"root"})
export class TasksService {
    private tasks = [
        {
            id: 't1',
            userId: 'u1',
            title: 'Master Angular',
            summary:
                'Learn all the basic and advanced features of Angular & how to apply them.',
            dueDate: '2025-12-31',
        },
        {
            id: 't2',
            userId: 'u3',
            title: 'Build first prototype',
            summary: 'Build a first prototype of the online shop website',
            dueDate: '2024-05-31',
        },
        {
            id: 't3',
            userId: 'u3',
            title: 'Prepare issue template',
            summary:
                'Prepare and describe an issue template which will help with project management',
            dueDate: '2024-06-15',
        },
    ]

    constructor(){
        const tasks = localStorage.getItem("tasks");
        if (tasks) {
            this.tasks = JSON.parse(tasks);
        }else{
            [];
        }
    }

    getUserTasks(userId: string) {
        return this.tasks.filter(e => e.userId == userId);
    }
    addTask(newTask: NewTaskInterface, userId: string) {
        this.tasks.push({
            id: new Date().getMilliseconds.toString(),
            userId: userId,
            title: newTask.title,
            summary: newTask.summary,
            dueDate: newTask.date,
        });
        this.saveTasksLocalStorage();
    }
    removeTask(id:string){
        this.tasks = this.tasks.filter(e => e.id != id);
        this.saveTasksLocalStorage();
    }
    private saveTasksLocalStorage(){
        localStorage.setItem("tasks", JSON.stringify(this.tasks));
    }
}