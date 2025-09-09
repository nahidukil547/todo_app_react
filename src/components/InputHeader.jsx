import React, { useState } from 'react';

const InputHeader = ({ onAddTask }) => {
    const [text, setText] = useState()

    const submitHandler = (e) => {
        e.preventDefault();
        if (!text.trim()) return; // prevent empty tasks
        onAddTask(text.trim());
        setText("");
    };
    return (

        <form className="mb-6" onSubmit={submitHandler}>
            <div className="flex gap-2">
                <input
                    type="text"
                    id="todoInput"
                    value={text}
                    placeholder="Add a new task..."
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    required
                    onChange={(e) => { setText(e.target.value) }}
                />
                <button
                    type="submit"
                    className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 transform hover:scale-105 active:scale-95"
                >
                    Add
                </button>
            </div>
        </form>

    );
};

export default InputHeader;