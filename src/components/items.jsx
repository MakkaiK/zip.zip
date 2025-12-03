import React from 'react'

export default function targyak() {
    return (
        <div className='targyak' style={{backgroundColor: '#222', color: '#fff', minHeight: '100vh', padding: 20}}>
                {(() => {
                        function ItemsCards() {
                                const [items, setItems] = React.useState([]);
                                const [loading, setLoading] = React.useState(true);
                                const [error, setError] = React.useState(null);
                                const [selectedItem, setSelectedItem] = React.useState(null);

                                React.useEffect(() => {
                                        let mounted = true;
                                        fetch('http://192.168.50.49:3005/items')
                                                .then((res) => {
                                                        if (!res.ok) throw new Error(res.statusText || 'Fetch failed');
                                                        return res.json();
                                                })
                                                .then((data) => {
                                                        if (!mounted) return;
                                                        let itemsArray = [];
                                                        if (Array.isArray(data)) {
                                                                itemsArray = data;
                                                        } else if (typeof data === 'object' && data !== null) {
                                                                if (data.data && typeof data.data === 'object' && !Array.isArray(data.data)) {
                                                                        const values = Object.values(data.data);
                                                                        if (values.length > 0 && typeof values[0] === 'object') {
                                                                                itemsArray = values;
                                                                        } else {
                                                                                itemsArray = [data];
                                                                        }
                                                                } else {
                                                                        itemsArray = [data];
                                                                }
                                                        }
                                                        setItems(itemsArray);
                                                })
                                                .catch((err) => mounted && setError(err.message || 'Error'))
                                                .finally(() => mounted && setLoading(false));

                                        return () => {
                                                mounted = false;
                                        };
                                }, []);

                                if (loading) return <div className="loading" style={{color: '#fff'}}>Loading items…</div>;
                                if (error) return <div className="error" style={{color: '#fff'}}>Error: {error}</div>;
                                if (!items.length) return <div className="empty" style={{color: '#fff'}}>No items found</div>;

                                if (selectedItem) {
                                        return (
                                                <div className="item-details" style={{padding: 20, border: '1px solid #555', borderRadius: 6, background: '#333', color: '#fff'}}>
                                                        <h2>{selectedItem.name}</h2>
                                                        <p><strong>ID:</strong> {selectedItem.id}</p>
                                                        <p><strong>Price:</strong> {selectedItem.price} Ft</p>
                                                        <button onClick={() => setSelectedItem(null)} style={{marginTop: 16, padding: '8px 16px', background: '#007bff', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer'}}>Back to List</button>
                                                </div>
                                        );
                                }

                                return (
                                        <div
                                            className="cards"
                                            style={{
                                                display: 'grid',
                                                gridTemplateColumns: '1fr',
                                                gap: 16,
                                                alignItems: 'start'
                                            }}
                                        >
                                                {items.map((item, idx) => {
                                                        const title = item.name || item.title || `Item ${idx + 1}`;
                                                        const subtitle = item.subtitle || item.category || '';
                                                        const desc = item.description || item.desc || '';
                                                        const img = item.image || item.img || item.thumbnail || null;
                                                        return (
                                                                <div
                                                                    className="card"
                                                                    key={item.id ?? idx}
                                                                    style={{
                                                                        border: '1px solid #555',
                                                                        borderRadius: 6,
                                                                        padding: 12,
                                                                        margin: 0,
                                                                        width: '100%',
                                                                        boxSizing: 'border-box',
                                                                        background: '#333',
                                                                        color: '#fff'
                                                                    }}
                                                                >
                                                                        {img && <img src={img} alt={title} style={{width: '100%', height: 140, objectFit: 'cover', borderRadius: 4, marginBottom: 8}} />}
                                                                        <h3 style={{margin: '6px 0'}}>{title}</h3>
                                                                        {subtitle && <small style={{color: '#ccc'}}>{subtitle}</small>}
                                                                        {desc && <p style={{marginTop: 8, fontSize: 14, color: '#ddd'}}>{desc}</p>}
                                                                        <button onClick={() => setSelectedItem(item)} style={{marginTop: 8, padding: '6px 12px', background: '#28a745', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer'}}>Details</button>
                                                                </div>
                                                        );
                                                })}
                                        </div>
                                );
                        }

                        return <ItemsCards />;
                })()}
        </div>
    )
}
