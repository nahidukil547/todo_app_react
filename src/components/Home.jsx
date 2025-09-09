import React, { useEffect, useState } from 'react';
import InputHeader from './InputHeader';
import TaskList from './TaskList';
// import js from '@eslint/js';

const Home = () => {
    // const [tasks, setTasks] = useState([])
    const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });
    const [filter, setFilter] = useState('all')
    const addTask = (text) => {
        const newTask = {
            id: Date.now(),
            text,
            completed: false,
        }
        setTasks([...tasks, newTask])

    }
    useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) {
        setTasks(JSON.parse(savedTasks));
    }
}, []);

    useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);

    const deleteTask = (id) => {
        setTasks(tasks.filter(task => task.id !== id))
    }
    const handleToggle = (id) => {
        setTasks(
            tasks.map((task) =>
                task.id === id ? { ...task, completed: !task.completed } : task));
    };

    const updateTask = (id, newText) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, text: newText } : task
        ))
    }

    const filteredTasks = tasks.filter(task => {
        if (filter === 'completed') return task.completed
        if (filter === 'incomplete') return !task.completed
        return true
    })





return (
        <div>
            <div className="max-w-md mx-auto bg-white rounded-xl shadow-lg p-6 fade-in">

                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-800 mb-2">{'📝 Todo App'}</h1>
                    <p className="text-gray-600">{'Stay organized and productive'}</p>
                </div>
                <InputHeader
                    onAddTask={addTask}

                />

                <div className="flex justify-between text-sm text-gray-600 mb-4 px-2">
                    <button
                        onClick={() => setFilter('all')}
                        className={`px-4 py-2 rounded-lg transition-colors ${filter === 'all'
                                ? 'bg-cyan-600 text-white'
                                : 'bg-gray-200 text-black hover:bg-gray-100'
                            }`}
                    >
                        All ({tasks.length})
                    </button>
                    <button
                        onClick={() => setFilter('incomplete')}
                        className={`px-4 py-2 rounded-lg transition-colors ${filter === 'incomplete'
                                ? 'bg-cyan-600 text-white'
                                : 'bg-gray-200 text-black hover:bg-gray-100'
                            }`}
                    >
                        Pending ({tasks.filter(t => !t.completed).length})
                    </button>
                    <button
                    
                        onClick={() => setFilter('completed')}
                        className={`px-4 text-black py-2 rounded-lg transition-colors ${filter === 'completed'
                                ? 'bg-cyan-600 text-white'
                                : 'bg-gray-200 text-black hover:bg-gray-100'
                            }`}
                    >
                        Completed ({tasks.filter(t => t.completed).length})
                    </button>
                </div>

                <TaskList
                    tasks={filteredTasks}
                    onToggle={handleToggle}
                    onDelete={deleteTask}
                    onUpdate={updateTask}
                />

                {filteredTasks.length === 0 && (
                    <div id="emptyState" className="text-center py-12 text-gray-500">
                        <div className="text-6xl mb-4">{'✨'}</div>
                        <p className="text-lg font-medium mb-2">No tasks yet</p>
                        <p className="text-sm">{'Add your first task above to get started!'}</p>
                    </div>
                )}


                <button
                    id="clearCompleted"
                    className="w-full mt-6 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all duration-200 transform hover:scale-105 active:scale-95 hidden"
                >
                    Clear Completed Tasks
                </button>
            </div>


        </div>
    );
};

export default Home;