import React from 'react';
import TaskItem from './TaskItem';
const TaskList = ({ tasks, onToggle,onDelete, onUpdate }) => {
    
    return (
        <div>

            <ul id="todoList" className="space-y-3">
                {tasks.map((task) => (
                    <TaskItem 
                     key={task.id}
                    task={task}
                    onToggle={onToggle}
                    onDelete={onDelete}
                    onUpdate={onUpdate}
                    />
                
                ))}              
            </ul>

        </div>
    );
};

export default TaskList;