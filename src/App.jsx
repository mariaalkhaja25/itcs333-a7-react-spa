import { useEffect, useState } from 'react';
import ItemList from './components/ItemList';
import ItemDetail from './components/ItemDetail';
import AddItemForm from './components/AddItemForm';

export default function App() {
  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');


  async function loadItems() {
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/items');
      if (!res.ok) throw new Error('Failed to load items');
      const data = await res.json();
      setItems(Array.isArray(data) ? data : []);
    } catch {
      setError('Failed to load items.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadItems();
  }, []);

  async function handleAddItem(newItem) {
    const res = await fetch('/api/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newItem),
    });

    if (!res.ok) throw new Error('Failed to create item');
    const created = await res.json();
    setItems((prev) => [...prev, created]);
  }

  return (
    <div>
      <h1>Items</h1>

      <AddItemForm onAdd={handleAddItem} />

      {loading && <p role="status">Loading...</p>}
      {error && <p role="alert">{error}</p>}

      {!loading && !error && (
        <>
          <ItemList
            items={items}
            selectedId={selectedItem?.id}
            onSelect={setSelectedItem}
          />
          <ItemDetail item={selectedItem} />
        </>
      )}
    </div>
  );
}