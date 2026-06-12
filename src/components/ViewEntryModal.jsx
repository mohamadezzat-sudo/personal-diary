export default function ViewEntryModal({ entry, onClose }) {

    if (!entry) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white p-6 rounded-lg w-full max-w-lg">
        <h2 className="text-2xl font-bold">{entry.title}</h2>
        <p className="text-gray-500 mb-4">{entry.date}</p>
        <img src={entry.image} alt={entry.title} className="w-full h-64 object-cover rounded mb-4" />
        <p className="text-gray-700 whitespace-pre-wrap">{entry.content}</p>
        <button 
          onClick={onClose}
          className="mt-6 bg-blue-600 text-white px-4 py-2 rounded"
        >
          Close
        </button>
      </div>
    </div>
  );
}