import { useState, useEffect } from 'react';
import Header from './components/Header';
import EntryList from './components/EntryList';
import AddEntryModal from './components/AddEntryModal';

function App() {

  const [entries, setEntries] = useState(() => {
    const saved = localStorage.getItem("diaryEntries");
    return saved ? JSON.parse(saved) : [];
  });

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const deleteEntry = (id) => {
    setEntries(entries.filter((entry) => entry.id !== id));
  };

  useEffect(() => {
    localStorage.setItem("diaryEntries", JSON.stringify(entries));
  }, [entries]);

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <Header onAddClick={() => setIsAddModalOpen(true)} />

      <EntryList entries={entries} onDelete={deleteEntry} />

      {isAddModalOpen && (
        <AddEntryModal
          onClose={() => setIsAddModalOpen(false)}
          setEntries={setEntries}
          entries={entries}
        />
      )}
    </div>
  );
}

export default App;