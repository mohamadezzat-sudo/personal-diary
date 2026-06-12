import EntryCard from './EntryCard';

export default function EntryList({ entries, onDelete, onEntryClick }) {
  // FR011: Display entries sorted newest-first
  const sortedEntries = [...entries].sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {sortedEntries.map((entry) => (
        <EntryCard
        key={entry.id}
        entry={entry}
        onDelete={onDelete} 
        onClick={() => onEntryClick(entry)}
         />
      ))}
    </div>
  );
}