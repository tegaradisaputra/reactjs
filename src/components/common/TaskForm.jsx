import { useState } from "react"

function TaskForm() {
    // local state untuk masing-masing input form
    const [title, setTitle] = useState('');
    const [description, setDescrition] = useState('');
    const [priority, setPriority] =  useState('Medium');

    // menangani saat form disubmit
    const handleSubmit = (e) => {
        e.preventDefault() // mencegah halamann me-refresh seperti submit form biasa

        if (!title.trim()) return alert('Judul harus diisi!');

        const newTask = {
            id: Date.now(),
            title: title,
            description: description,
            priority: priority,
            status: 'Todo',
            deadline: new Date().toLocaleDateString('id-ID', {
                day: 'numeric',
                month: 'short',
                year: 'numeric'
            })
        };

        onsubmit(newTask);

        setTitle('')
        setDescrition('')
        setPriority('Medium')

        
    };

  return (
    <div>
        
    </div>
  )
}

export default TaskForm