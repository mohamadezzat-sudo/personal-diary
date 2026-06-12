export default function EntryCard({ entry, onDelete, onClick }) {
  return (
    <div 
    onClick={onClick}
    className="bg-white p-4 rounded-lg shadow-md border border-gray-200 relative group">
      <div className="w-full h-32 bg-gray-100 rounded overflow-hidden">
<button 
  onClick={(e) => {
    e.stopPropagation(); // This prevents the click from reaching the card's div
    onDelete(entry.id);
  }}
  className="absolute top-2 right-2 text-red-500 hover:text-red-700 font-bold text-lg opacity-0 group-hover:opacity-100 transition-opacity"
>
  X
</button>

        <img src={entry.image} alt={entry.title} className="w-full h-32 object-cover rounded"
        onError={(e) => e.target.src = 'https://via.placeholder.com/150'}
        />
      </div>
      <h3 className="text-lg font-bold mt-2">{entry.title}</h3>
      <p className="text-sm text-gray-500">{entry.date}</p>
    </div>
  );
}