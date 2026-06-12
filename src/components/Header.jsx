export default function Header({ onAddClick }) {
  return (
    <header className="flex justify-between items-center p-6 bg-white shadow-md">
      <h1 className="text-2xl font-bold text-gray-800">My Personal Diary</h1>
      <button 
        onClick={onAddClick}
        className="px-4 py-2 bg-green-800 text-white rounded hover:bg-green-900"
      >
        + Add Entry
      </button>
    </header>
  );
}