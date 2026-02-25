"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { 
  Building2, 
  Plus,
  MapPin,
  Star,
  MoreHorizontal,
  X,
  Check,
  MessageSquare,
  Globe,
  TrendingUp,
  Edit3,
  Trash2,
  Search,
  Download,
  AlertCircle,
  Loader2,
  ExternalLink,
  Settings
} from 'lucide-react';

interface Location {
  id: number;
  name: string;
  address: string;
  rating: number;
  reviews: number;
  platforms: string[];
  status: 'active' | 'pending';
  trend: string;
  responseRate?: number;
  monthlyReviews?: number;
}

const initialLocations: Location[] = [
  { 
    id: 1, 
    name: 'Downtown', 
    address: '123 Main St, San Francisco, CA 94102',
    rating: 4.8,
    reviews: 724,
    platforms: ['Google', 'Yelp', 'Facebook'],
    status: 'active',
    trend: '+12%',
    responseRate: 96,
    monthlyReviews: 28
  },
  { 
    id: 2, 
    name: 'Marina District', 
    address: '456 Chestnut St, San Francisco, CA 94123',
    rating: 4.6,
    reviews: 412,
    platforms: ['Google', 'Yelp'],
    status: 'active',
    trend: '+8%',
    responseRate: 91,
    monthlyReviews: 19
  },
];

export default function LocationsPage() {
  const [locations, setLocations] = useState<Location[]>(initialLocations);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState<Location | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<number | null>(null);
  const [newLocation, setNewLocation] = useState({ name: '', address: '' });
  const [searchQuery, setSearchQuery] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null);

  const filteredLocations = locations.filter(loc => 
    loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    loc.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddLocation = async () => {
    if (!newLocation.name.trim() || !newLocation.address.trim()) return;
    
    setIsSubmitting(true);
    
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const location: Location = {
      id: Date.now(),
      name: newLocation.name,
      address: newLocation.address,
      rating: 0,
      reviews: 0,
      platforms: [],
      status: 'pending',
      trend: '—',
      responseRate: 0,
      monthlyReviews: 0
    };
    
    setLocations(prev => [...prev, location]);
    setNewLocation({ name: '', address: '' });
    setShowAddModal(false);
    setIsSubmitting(false);
    setSuccessMessage('Location added successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleEditLocation = async () => {
    if (!showEditModal) return;
    
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    
    setLocations(prev => prev.map(loc => 
      loc.id === showEditModal.id ? showEditModal : loc
    ));
    
    setShowEditModal(null);
    setIsSubmitting(false);
    setSuccessMessage('Location updated successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleDeleteLocation = async (id: number) => {
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    
    setLocations(prev => prev.filter(loc => loc.id !== id));
    setShowDeleteConfirm(null);
    setIsSubmitting(false);
    setSuccessMessage('Location deleted successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleCompleteSetup = (id: number) => {
    setLocations(prev => prev.map(loc => 
      loc.id === id ? { 
        ...loc, 
        status: 'active' as const, 
        platforms: ['Google'],
        rating: 4.5,
        reviews: 0,
        trend: 'New'
      } : loc
    ));
    setSuccessMessage('Location setup completed!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const exportLocations = () => {
    const csv = [
      ['Name', 'Address', 'Rating', 'Reviews', 'Status', 'Platforms'].join(','),
      ...locations.map(loc => [
        loc.name,
        `"${loc.address}"`,
        loc.rating,
        loc.reviews,
        loc.status,
        loc.platforms.join(';')
      ].join(','))
    ].join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'locations.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleClickOutside = useCallback(() => {
    setActiveDropdown(null);
  }, []);

  useEffect(() => {
    if (activeDropdown !== null) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [activeDropdown, handleClickOutside]);

  const totalReviews = locations.reduce((sum, loc) => sum + loc.reviews, 0);
  const avgRating = locations.filter(l => l.status === 'active').length > 0 
    ? (locations.filter(l => l.status === 'active').reduce((sum, loc) => sum + loc.rating, 0) / locations.filter(l => l.status === 'active').length).toFixed(1)
    : '0.0';
  const totalPlatforms = [...new Set(locations.flatMap(loc => loc.platforms))].length;
  const activeLocations = locations.filter(l => l.status === 'active').length;

  return (
    <div className="space-y-6">
      {successMessage && (
        <div className="fixed top-4 right-4 z-50 px-6 py-3 bg-[#82E9A8] border-2 border-[#005446] rounded-xl shadow-[4px_4px_0px_#005446] flex items-center gap-2 animate-in slide-in-from-right">
          <Check className="w-5 h-5 text-[#005446]" />
          <span className="text-[#005446] font-bold">{successMessage}</span>
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-[#005446] font-black text-3xl uppercase tracking-tight mb-1">Locations</h1>
          <p className="text-[#005446]/60 text-sm">Manage all your business locations in one place.</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={exportLocations}
            className="px-4 py-2.5 bg-[#F8F7F3] text-[#005446] font-bold text-sm border-2 border-[#005446] rounded-full flex items-center gap-2 hover:bg-[#005446]/5 transition-colors"
            aria-label="Export locations to CSV"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Export</span>
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-5 py-2.5 bg-[#FEFF9F] text-[#005446] font-black text-sm uppercase tracking-wider border-2 border-[#005446] rounded-full shadow-[3px_3px_0px_#005446] hover:shadow-[4px_4px_0px_#005446] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all flex items-center gap-2"
            aria-label="Add new location"
          >
            <Plus className="w-4 h-4" />
            Add Location
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Locations', value: locations.length.toString(), icon: Building2, color: '#82E9A8' },
          { label: 'Total Reviews', value: totalReviews.toLocaleString(), icon: MessageSquare, color: '#FEFF9F' },
          { label: 'Avg Rating', value: avgRating, icon: Star, color: '#A1EEF3' },
          { label: 'Platforms Connected', value: totalPlatforms.toString(), icon: Globe, color: '#FBCFE0' },
        ].map((stat, i) => (
          <div key={i} className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl p-5 shadow-[3px_3px_0px_#005446]">
            <div className="flex items-center gap-3 mb-3">
              <div 
                className="w-10 h-10 rounded-xl border-2 border-[#005446] flex items-center justify-center"
                style={{ backgroundColor: stat.color }}
                aria-hidden="true"
              >
                <stat.icon className="w-5 h-5 text-[#005446]" />
              </div>
            </div>
            <p className="text-[#005446]/60 text-xs font-bold uppercase tracking-wider mb-1">{stat.label}</p>
            <p className="text-[#005446] font-black text-2xl">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-4 bg-[#F8F7F3] border-2 border-[#005446] rounded-xl px-4 py-3 shadow-[2px_2px_0px_#005446]">
        <Search className="w-5 h-5 text-[#005446]/60" aria-hidden="true" />
        <input
          type="text"
          placeholder="Search locations by name or address..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="flex-1 bg-transparent border-none outline-none text-[#005446] placeholder:text-[#005446]/40"
          aria-label="Search locations"
        />
        {searchQuery && (
          <button 
            onClick={() => setSearchQuery('')}
            className="text-[#005446]/60 hover:text-[#005446]"
            aria-label="Clear search"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {filteredLocations.length === 0 ? (
        <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl p-12 shadow-[4px_4px_0px_#005446] text-center">
          <div className="w-16 h-16 bg-[#A1EEF3] border-2 border-[#005446] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Building2 className="w-8 h-8 text-[#005446]" />
          </div>
          {searchQuery ? (
            <>
              <h3 className="text-[#005446] font-black text-xl mb-2">No locations found</h3>
              <p className="text-[#005446]/60 text-sm mb-4">No locations match &ldquo;{searchQuery}&rdquo;</p>
              <button
                onClick={() => setSearchQuery('')}
                className="px-5 py-2.5 bg-[#82E9A8] text-[#005446] font-bold border-2 border-[#005446] rounded-full"
              >
                Clear Search
              </button>
            </>
          ) : (
            <>
              <h3 className="text-[#005446] font-black text-xl mb-2">No locations yet</h3>
              <p className="text-[#005446]/60 text-sm mb-4">Add your first location to start tracking reviews.</p>
              <button
                onClick={() => setShowAddModal(true)}
                className="px-5 py-2.5 bg-[#FEFF9F] text-[#005446] font-black uppercase tracking-wider border-2 border-[#005446] rounded-full shadow-[3px_3px_0px_#005446]"
              >
                Add Your First Location
              </button>
            </>
          )}
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-6">
          {filteredLocations.map((location) => (
            <div 
              key={location.id} 
              className={`bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl shadow-[4px_4px_0px_#005446] overflow-hidden transition-all hover:shadow-[5px_5px_0px_#005446] hover:translate-x-[-1px] hover:translate-y-[-1px] ${
                location.status === 'pending' ? 'opacity-90' : ''
              }`}
            >
              <div className={`p-6 ${location.status === 'pending' ? 'bg-[#FEFF9F]/30' : 'bg-[#82E9A8]/30'}`}>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-xl border-2 border-[#005446] flex items-center justify-center ${
                      location.status === 'active' ? 'bg-[#82E9A8]' : 'bg-[#FEFF9F]'
                    }`}>
                      <Building2 className="w-6 h-6 text-[#005446]" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-[#005446] font-black text-lg">{location.name}</h3>
                      {location.status === 'pending' && (
                        <span className="px-2 py-0.5 bg-[#FEFF9F] border border-[#005446] rounded-full text-[10px] font-bold text-[#005446]">
                          Setup Required
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="relative">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveDropdown(activeDropdown === location.id ? null : location.id);
                      }}
                      className="p-2 text-[#005446]/40 hover:text-[#005446] hover:bg-[#005446]/5 rounded-lg transition-colors"
                      aria-label="Location options"
                      aria-expanded={activeDropdown === location.id}
                    >
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                    {activeDropdown === location.id && (
                      <div className="absolute right-0 mt-1 w-48 bg-white border-2 border-[#005446] rounded-xl shadow-[4px_4px_0px_#005446] z-10 overflow-hidden">
                        <button
                          onClick={() => {
                            setShowEditModal(location);
                            setActiveDropdown(null);
                          }}
                          className="w-full flex items-center gap-2 px-4 py-3 text-[#005446] text-sm font-medium hover:bg-[#82E9A8]/20 transition-colors"
                        >
                          <Edit3 className="w-4 h-4" />
                          Edit Location
                        </button>
                        <button
                          onClick={() => {
                            setShowDeleteConfirm(location.id);
                            setActiveDropdown(null);
                          }}
                          className="w-full flex items-center gap-2 px-4 py-3 text-[#FF6B6B] text-sm font-medium hover:bg-[#FBCFE0]/30 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                          Delete Location
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="p-6 space-y-4">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#005446]/60 mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <p className="text-[#005446]/70 text-sm">{location.address}</p>
                </div>
                
                {location.status === 'active' ? (
                  <>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Star className="w-5 h-5 fill-[#FEFF9F] text-[#005446]" aria-hidden="true" />
                        <span className="text-[#005446] font-black text-xl">{location.rating}</span>
                      </div>
                      <div className="flex items-center gap-1 text-[#82E9A8]">
                        <TrendingUp className="w-4 h-4" aria-hidden="true" />
                        <span className="font-bold text-sm">{location.trend}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#005446]/60">{location.reviews} reviews</span>
                      <div className="flex gap-1 flex-wrap justify-end">
                        {location.platforms.map((p, i) => (
                          <span key={i} className="px-2 py-0.5 bg-[#A1EEF3]/50 border border-[#005446] rounded-full text-[10px] font-bold text-[#005446]">
                            {p}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <button 
                      onClick={() => setShowEditModal(location)}
                      className="w-full py-2.5 bg-[#005446] text-[#F8F7F3] font-bold text-sm rounded-xl hover:bg-[#005446]/90 transition-colors flex items-center justify-center gap-2"
                    >
                      <Settings className="w-4 h-4" />
                      Manage Location
                    </button>
                  </>
                ) : (
                  <button 
                    onClick={() => handleCompleteSetup(location.id)}
                    className="w-full py-3 bg-[#FEFF9F] text-[#005446] font-black uppercase tracking-wider border-2 border-[#005446] rounded-xl shadow-[2px_2px_0px_#005446] hover:shadow-[3px_3px_0px_#005446] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all flex items-center justify-center gap-2"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Complete Setup
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeLocations > 0 && (
        <div className="bg-[#82E9A8] border-2 border-[#005446] rounded-2xl p-6 shadow-[4px_4px_0px_#005446]">
          <h3 className="text-[#005446] font-black text-lg uppercase mb-4">Location Comparison</h3>
          <div className="overflow-x-auto">
            <table className="w-full" role="table">
              <thead>
                <tr className="border-b-2 border-[#005446]">
                  <th className="text-left py-3 text-[#005446] font-bold text-sm uppercase" scope="col">Location</th>
                  <th className="text-center py-3 text-[#005446] font-bold text-sm uppercase" scope="col">Rating</th>
                  <th className="text-center py-3 text-[#005446] font-bold text-sm uppercase" scope="col">Reviews</th>
                  <th className="text-center py-3 text-[#005446] font-bold text-sm uppercase hidden md:table-cell" scope="col">Response Rate</th>
                  <th className="text-center py-3 text-[#005446] font-bold text-sm uppercase hidden md:table-cell" scope="col">This Month</th>
                </tr>
              </thead>
              <tbody>
                {locations.filter(l => l.status === 'active').map((location) => (
                  <tr key={location.id} className="border-b border-[#005446]/20">
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-[#F8F7F3] border-2 border-[#005446] rounded-lg flex items-center justify-center">
                          <Building2 className="w-4 h-4 text-[#005446]" />
                        </div>
                        <span className="text-[#005446] font-bold">{location.name}</span>
                      </div>
                    </td>
                    <td className="py-4 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <Star className="w-4 h-4 fill-[#FEFF9F] text-[#005446]" />
                        <span className="text-[#005446] font-bold">{location.rating}</span>
                      </div>
                    </td>
                    <td className="py-4 text-center text-[#005446] font-bold">{location.reviews}</td>
                    <td className="py-4 text-center text-[#005446] font-bold hidden md:table-cell">{location.responseRate}%</td>
                    <td className="py-4 text-center text-[#005446] font-bold hidden md:table-cell">+{location.monthlyReviews}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {showAddModal && (
        <div 
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-location-title"
        >
          <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl shadow-[8px_8px_0px_#005446] w-full max-w-md">
            <div className="flex items-center justify-between p-6 border-b-2 border-[#005446]">
              <h2 id="add-location-title" className="text-[#005446] font-black text-xl uppercase">Add Location</h2>
              <button 
                onClick={() => setShowAddModal(false)} 
                className="text-[#005446]/60 hover:text-[#005446] p-1"
                aria-label="Close modal"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label htmlFor="location-name" className="block text-[#005446] font-bold text-sm uppercase tracking-wider mb-2">
                  Location Name *
                </label>
                <input
                  id="location-name"
                  type="text"
                  value={newLocation.name}
                  onChange={(e) => setNewLocation({ ...newLocation, name: e.target.value })}
                  className="w-full px-4 py-3 bg-white border-2 border-[#005446] rounded-xl text-[#005446] font-medium focus:outline-none focus:ring-2 focus:ring-[#82E9A8]"
                  placeholder="e.g., Downtown, Marina District"
                  required
                />
              </div>
              <div>
                <label htmlFor="location-address" className="block text-[#005446] font-bold text-sm uppercase tracking-wider mb-2">
                  Address *
                </label>
                <input
                  id="location-address"
                  type="text"
                  value={newLocation.address}
                  onChange={(e) => setNewLocation({ ...newLocation, address: e.target.value })}
                  className="w-full px-4 py-3 bg-white border-2 border-[#005446] rounded-xl text-[#005446] font-medium focus:outline-none focus:ring-2 focus:ring-[#82E9A8]"
                  placeholder="123 Main St, City, State ZIP"
                  required
                />
              </div>
              <div className="bg-[#A1EEF3]/30 border-2 border-dashed border-[#005446] rounded-xl p-4">
                <p className="text-[#005446] text-sm">
                  <strong>Next steps:</strong> After adding, you&apos;ll connect your review platforms (Google, Yelp, etc.) to start tracking reviews.
                </p>
              </div>
              <div className="flex items-center gap-3 pt-4">
                <button 
                  onClick={handleAddLocation}
                  disabled={!newLocation.name.trim() || !newLocation.address.trim() || isSubmitting}
                  className="flex-1 py-3 bg-[#FEFF9F] text-[#005446] font-black uppercase tracking-wider border-2 border-[#005446] rounded-xl shadow-[3px_3px_0px_#005446] hover:shadow-[4px_4px_0px_#005446] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-[3px_3px_0px_#005446] disabled:hover:translate-x-0 disabled:hover:translate-y-0 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Adding...
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      Add Location
                    </>
                  )}
                </button>
                <button 
                  onClick={() => {
                    setShowAddModal(false);
                    setNewLocation({ name: '', address: '' });
                  }}
                  className="px-6 py-3 bg-[#F8F7F3] text-[#005446] font-black uppercase tracking-wider border-2 border-[#005446] rounded-xl hover:bg-[#005446]/5 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showEditModal && (
        <div 
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-location-title"
        >
          <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl shadow-[8px_8px_0px_#005446] w-full max-w-md">
            <div className="flex items-center justify-between p-6 border-b-2 border-[#005446]">
              <h2 id="edit-location-title" className="text-[#005446] font-black text-xl uppercase">Edit Location</h2>
              <button 
                onClick={() => setShowEditModal(null)} 
                className="text-[#005446]/60 hover:text-[#005446] p-1"
                aria-label="Close modal"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label htmlFor="edit-location-name" className="block text-[#005446] font-bold text-sm uppercase tracking-wider mb-2">
                  Location Name
                </label>
                <input
                  id="edit-location-name"
                  type="text"
                  value={showEditModal.name}
                  onChange={(e) => setShowEditModal({ ...showEditModal, name: e.target.value })}
                  className="w-full px-4 py-3 bg-white border-2 border-[#005446] rounded-xl text-[#005446] font-medium focus:outline-none focus:ring-2 focus:ring-[#82E9A8]"
                />
              </div>
              <div>
                <label htmlFor="edit-location-address" className="block text-[#005446] font-bold text-sm uppercase tracking-wider mb-2">
                  Address
                </label>
                <input
                  id="edit-location-address"
                  type="text"
                  value={showEditModal.address}
                  onChange={(e) => setShowEditModal({ ...showEditModal, address: e.target.value })}
                  className="w-full px-4 py-3 bg-white border-2 border-[#005446] rounded-xl text-[#005446] font-medium focus:outline-none focus:ring-2 focus:ring-[#82E9A8]"
                />
              </div>
              <div className="flex items-center gap-3 pt-4">
                <button 
                  onClick={handleEditLocation}
                  disabled={isSubmitting}
                  className="flex-1 py-3 bg-[#82E9A8] text-[#005446] font-black uppercase tracking-wider border-2 border-[#005446] rounded-xl shadow-[3px_3px_0px_#005446] flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Check className="w-4 h-4" />
                      Save Changes
                    </>
                  )}
                </button>
                <button 
                  onClick={() => setShowEditModal(null)}
                  className="px-6 py-3 bg-[#F8F7F3] text-[#005446] font-black uppercase tracking-wider border-2 border-[#005446] rounded-xl"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showDeleteConfirm !== null && (
        <div 
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="delete-location-title"
          aria-describedby="delete-location-desc"
        >
          <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl shadow-[8px_8px_0px_#005446] w-full max-w-sm">
            <div className="p-6 text-center">
              <div className="w-16 h-16 bg-[#FBCFE0] border-2 border-[#005446] rounded-2xl flex items-center justify-center mx-auto mb-4">
                <AlertCircle className="w-8 h-8 text-[#FF6B6B]" />
              </div>
              <h2 id="delete-location-title" className="text-[#005446] font-black text-xl mb-2">Delete Location?</h2>
              <p id="delete-location-desc" className="text-[#005446]/70 text-sm mb-6">
                This will permanently delete this location and all its data. This action cannot be undone.
              </p>
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => handleDeleteLocation(showDeleteConfirm)}
                  disabled={isSubmitting}
                  className="flex-1 py-3 bg-[#FF6B6B] text-white font-black uppercase tracking-wider border-2 border-[#005446] rounded-xl flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Deleting...
                    </>
                  ) : (
                    <>
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </>
                  )}
                </button>
                <button 
                  onClick={() => setShowDeleteConfirm(null)}
                  className="flex-1 py-3 bg-[#F8F7F3] text-[#005446] font-black uppercase tracking-wider border-2 border-[#005446] rounded-xl"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}