import { useState } from 'react';

export default function AddEntryModal({ onClose, setEntries, entries }) {
  const [formData, setFormData] = useState({ title: '', date: '', image: '', content: '' });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title || !formData.date || !formData.image || !formData.content) {
      alert("Please fill in all fields.");
      return;
    }
    // Create new entry object
    const newEntry = { ...formData, id: Date.now() };

    const entryExists = entries.some(entry => entry.date === formData.date);
    if (entryExists) {
      alert("An entry for this date already exists. Please choose a different date.");
      return;
    }
    
    // Add to entries list and close modal
    setEntries((prev) => [newEntry, ...prev]);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg w-full max-w-md shadow-xl">
        <h2 className="text-xl font-bold mb-4">New Diary Entry</h2>
        
        <input 
          type="text" placeholder="Title" required className="w-full border p-2 mb-2 rounded"
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        />
        <input 
          type="date" required className="w-full border p-2 mb-2 rounded"
          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
        />
        <input 
          type="url" placeholder="Image URL" required className="w-full border p-2 mb-2 rounded"
          onChange={(e) => setFormData({ ...formData, image: e.target.value })}
        />
        <textarea 
          placeholder="Content" required className="w-full border p-2 mb-4 rounded h-24"
          onChange={(e) => setFormData({ ...formData, content: e.target.value })}
        />
        
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="px-4 py-2 text-gray-500 hover:text-gray-700">Cancel</button>
          <button type="submit" className="px-4 py-2 bg-green-800 text-white rounded hover:bg-green-900">Save Entry</button>
        </div>
      </form>
    </div>
  );
}