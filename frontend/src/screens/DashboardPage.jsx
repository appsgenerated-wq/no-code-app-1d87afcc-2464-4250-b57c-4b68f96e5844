import React, { useEffect, useState } from 'react';
import config from '../constants.js';

const DashboardPage = ({ user, onLogout, manifest }) => {
  const [restaurants, setRestaurants] = useState([]);
  const [myRestaurant, setMyRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [newRestaurantData, setNewRestaurantData] = useState({ name: '', description: '', address: '', cuisine: 'Italian' });
  const [newMenuItemData, setNewMenuItemData] = useState({ name: '', description: '', price: '' });

  const isOwner = user.role === 'owner';

  const loadData = async () => {
    if (isOwner) {
      const response = await manifest.from('Restaurant').find({ filter: { owner: user.id }, include: ['owner'] });
      if (response.data.length > 0) {
        setMyRestaurant(response.data[0]);
        loadMenuItems(response.data[0].id);
      }
    } else {
      const response = await manifest.from('Restaurant').find({ include: ['owner'], sort: { createdAt: 'desc' } });
      setRestaurants(response.data);
    }
  };

  const loadMenuItems = async (restaurantId) => {
    const response = await manifest.from('MenuItem').find({ filter: { restaurant: restaurantId }, sort: { createdAt: 'asc' } });
    setMenuItems(response.data);
  };

  useEffect(() => {
    loadData();
  }, [user, manifest]);

  const handleCreateRestaurant = async (e) => {
    e.preventDefault();
    try {
      const createdRestaurant = await manifest.from('Restaurant').create(newRestaurantData);
      setMyRestaurant(createdRestaurant);
      setNewRestaurantData({ name: '', description: '', address: '', cuisine: 'Italian' });
    } catch (error) {
      console.error('Failed to create restaurant:', error);
      alert('Error: Could not create restaurant.');
    }
  };

  const handleCreateMenuItem = async (e) => {
    e.preventDefault();
    if (!myRestaurant) return;
    try {
      const itemData = { 
        ...newMenuItemData, 
        price: parseFloat(newMenuItemData.price),
        restaurant: myRestaurant.id
      };
      const createdItem = await manifest.from('MenuItem').create(itemData);
      setMenuItems([...menuItems, createdItem]);
      setNewMenuItemData({ name: '', description: '', price: '' });
    } catch (error) {
      console.error('Failed to create menu item:', error);
      alert('Error: Could not create menu item.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">FlavorFind Dashboard</h1>
            <p className="text-gray-600">Welcome, {user.name}! (Role: {user.role})</p>
          </div>
          <div className="flex items-center gap-4">
            <a href={`${config.BACKEND_URL}/admin`} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-blue-600 hover:text-blue-800">Admin Panel</a>
            <button onClick={onLogout} className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-red-700 transition-colors">
              Logout
            </button>
          </div>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isOwner ? (
          <div>
            {myRestaurant ? (
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-semibold mb-2">My Restaurant: {myRestaurant.name}</h2>
                  <p className="text-gray-500">{myRestaurant.cuisine} - {myRestaurant.address}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow">
                  <h3 className="text-xl font-semibold mb-4">Add New Menu Item</h3>
                  <form onSubmit={handleCreateMenuItem} className="space-y-4">
                    <input type="text" placeholder="Item Name" value={newMenuItemData.name} onChange={(e) => setNewMenuItemData({...newMenuItemData, name: e.target.value})} className="w-full p-2 border rounded-md" required />
                    <textarea placeholder="Description" value={newMenuItemData.description} onChange={(e) => setNewMenuItemData({...newMenuItemData, description: e.target.value})} className="w-full p-2 border rounded-md" />
                    <input type="number" placeholder="Price (USD)" value={newMenuItemData.price} onChange={(e) => setNewMenuItemData({...newMenuItemData, price: e.target.value})} className="w-full p-2 border rounded-md" step="0.01" min="0" required />
                    <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700">Add Item</button>
                  </form>
                </div>
                 <div className="bg-white p-6 rounded-lg shadow">
                  <h3 className="text-xl font-semibold mb-4">Current Menu</h3>
                  {menuItems.length > 0 ? (
                    <ul className="space-y-3">
                      {menuItems.map(item => (
                        <li key={item.id} className="p-3 border rounded-md flex justify-between items-center">
                          <div>
                            <p className="font-semibold">{item.name}</p>
                            <p className="text-sm text-gray-500">{item.description}</p>
                          </div>
                          <p className="font-bold text-green-700">${item.price.toFixed(2)}</p>
                        </li>
                      ))}
                    </ul>
                  ) : <p className="text-gray-500">No menu items yet. Add one above.</p>}
                </div>
              </div>
            ) : (
              <div className="bg-white p-6 rounded-lg shadow">
                 <h2 className="text-2xl font-semibold mb-4">Create Your Restaurant</h2>
                 <form onSubmit={handleCreateRestaurant} className="space-y-4">
                    <input type="text" placeholder="Restaurant Name" value={newRestaurantData.name} onChange={(e) => setNewRestaurantData({...newRestaurantData, name: e.target.value})} className="w-full p-2 border rounded-md" required />
                    <textarea placeholder="Description" value={newRestaurantData.description} onChange={(e) => setNewRestaurantData({...newRestaurantData, description: e.target.value})} className="w-full p-2 border rounded-md" />
                    <input type="text" placeholder="Address" value={newRestaurantData.address} onChange={(e) => setNewRestaurantData({...newRestaurantData, address: e.target.value})} className="w-full p-2 border rounded-md" required />
                    <select value={newRestaurantData.cuisine} onChange={(e) => setNewRestaurantData({...newRestaurantData, cuisine: e.target.value})} className="w-full p-2 border rounded-md bg-white">
                        <option>Italian</option><option>Mexican</option><option>Chinese</option><option>Indian</option><option>American</option><option>Other</option>
                    </select>
                    <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700">Create Restaurant</button>
                </form>
              </div>
            )}
          </div>
        ) : (
          <div>
            <h2 className="text-2xl font-semibold mb-6">Explore Restaurants</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {restaurants.map(resto => (
                <div key={resto.id} className="bg-white rounded-lg shadow overflow-hidden">
                  {resto.photo && <img src={resto.photo.thumbnail.url} alt={resto.name} className="w-full h-48 object-cover" />}
                  <div className="p-4">
                    <h3 className="font-bold text-lg">{resto.name}</h3>
                    <p className="text-sm text-gray-600">{resto.cuisine}</p>
                    <p className="text-sm text-gray-500 mt-1">{resto.address}</p>
                    <p className="mt-2 text-gray-700">{resto.description}</p>
                    <p className="text-xs text-gray-400 mt-4">Owner: {resto.owner.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default DashboardPage;
