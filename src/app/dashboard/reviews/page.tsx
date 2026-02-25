"use client";

import React, { useState } from 'react';
import { 
  Star, 
  Search,
  MoreHorizontal,
  Sparkles,
  Clock,
  Check,
  X,
  ChevronDown,
  MessageSquare,
  ExternalLink,
  Loader2
} from 'lucide-react';

const allReviews = [
  { id: 1, name: 'Sarah M.', rating: 5, text: 'Amazing coffee and even better service! The barista remembered my usual order. Will definitely be back!', platform: 'Google', time: '2 hours ago', responded: false, sentiment: 'positive' },
  { id: 2, name: 'Mike R.', rating: 4, text: 'Great atmosphere for working. WiFi is fast and the pastries are delicious. Only wish they had more seating.', platform: 'Yelp', time: '5 hours ago', responded: true, sentiment: 'positive' },
  { id: 3, name: 'Emily L.', rating: 5, text: 'Best latte in town! The staff is so friendly and the space is beautiful. My new favorite spot.', platform: 'Facebook', time: '1 day ago', responded: false, sentiment: 'positive' },
  { id: 4, name: 'David K.', rating: 3, text: 'Coffee was good but service was slow during rush hour. Had to wait 15 minutes for my order.', platform: 'Google', time: '2 days ago', responded: true, sentiment: 'neutral' },
  { id: 5, name: 'Jessica T.', rating: 2, text: 'Disappointed with my visit. The espresso was burnt and the staff seemed disinterested.', platform: 'Yelp', time: '3 days ago', responded: false, sentiment: 'negative' },
  { id: 6, name: 'Chris P.', rating: 5, text: 'Incredible cold brew! This place has become my daily stop. Love the vibe here.', platform: 'Google', time: '4 days ago', responded: true, sentiment: 'positive' },
  { id: 7, name: 'Amanda H.', rating: 4, text: 'Really enjoyed the oat milk latte. Prices are a bit high but quality matches.', platform: 'TripAdvisor', time: '5 days ago', responded: false, sentiment: 'positive' },
  { id: 8, name: 'Robert M.', rating: 1, text: 'Terrible experience. Wrong order twice and no apology. Will not return.', platform: 'Google', time: '1 week ago', responded: true, sentiment: 'negative' },
];

const platforms = ['All', 'Google', 'Yelp', 'Facebook', 'TripAdvisor'];
const statuses = ['All', 'Needs Response', 'Responded'];

export default function ReviewsPage() {
  const [selectedPlatform, setSelectedPlatform] = useState('All');
  const [selectedRating, setSelectedRating] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showResponseModal, setShowResponseModal] = useState<number | null>(null);
  const [selectedTone, setSelectedTone] = useState('professional');
  const [generatedResponse, setGeneratedResponse] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [reviews, setReviews] = useState(allReviews);

  const filteredReviews = reviews.filter(review => {
    if (selectedPlatform !== 'All' && review.platform !== selectedPlatform) return false;
    if (selectedRating !== 'All' && review.rating !== parseInt(selectedRating)) return false;
    if (selectedStatus === 'Needs Response' && review.responded) return false;
    if (selectedStatus === 'Responded' && !review.responded) return false;
    if (searchQuery && !review.text.toLowerCase().includes(searchQuery.toLowerCase()) && !review.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const currentReview = reviews.find(r => r.id === showResponseModal);

  const generateResponse = async (tone: string) => {
    if (!currentReview) return;
    
    setSelectedTone(tone);
    setIsGenerating(true);
    
    try {
      const response = await fetch('/api/ai/generate-response', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reviewText: currentReview.text,
          reviewerName: currentReview.name,
          rating: currentReview.rating,
          tone: tone.toLowerCase()
        })
      });
      
      const data = await response.json();
      if (data.success) {
        setGeneratedResponse(data.response);
      }
    } catch (error) {
      console.error('Error generating response:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleOpenModal = async (reviewId: number) => {
    setShowResponseModal(reviewId);
    setGeneratedResponse('');
    setSelectedTone('professional');
    
    const review = reviews.find(r => r.id === reviewId);
    if (review) {
      setIsGenerating(true);
      try {
        const response = await fetch('/api/ai/generate-response', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            reviewText: review.text,
            reviewerName: review.name,
            rating: review.rating,
            tone: 'professional'
          })
        });
        
        const data = await response.json();
        if (data.success) {
          setGeneratedResponse(data.response);
        }
      } catch (error) {
        console.error('Error generating response:', error);
      } finally {
        setIsGenerating(false);
      }
    }
  };

  const handlePublishResponse = () => {
    if (showResponseModal) {
      setReviews(prev => prev.map(r => 
        r.id === showResponseModal ? { ...r, responded: true } : r
      ));
      setShowResponseModal(null);
      setGeneratedResponse('');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-[#005446] font-black text-3xl uppercase tracking-tight mb-1">Reviews</h1>
          <p className="text-[#005446]/60 text-sm">Manage and respond to all your reviews in one place.</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[#005446] text-sm font-bold">{reviews.filter(r => !r.responded).length} need responses</span>
        </div>
      </div>

      <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl p-4 shadow-[4px_4px_0px_#005446]">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 flex items-center gap-2 bg-white border-2 border-[#005446] rounded-xl px-4 py-2">
            <Search className="w-5 h-5 text-[#005446]/60" />
            <input
              type="text"
              placeholder="Search reviews..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-transparent border-none outline-none text-[#005446]"
            />
          </div>
          
          <div className="flex flex-wrap gap-3">
            <div className="relative">
              <select
                value={selectedPlatform}
                onChange={(e) => setSelectedPlatform(e.target.value)}
                className="appearance-none bg-[#82E9A8] border-2 border-[#005446] rounded-xl px-4 py-2 pr-10 text-[#005446] font-bold text-sm cursor-pointer"
              >
                {platforms.map(p => <option key={p} value={p}>{p === 'All' ? 'All Platforms' : p}</option>)}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#005446] pointer-events-none" />
            </div>

            <div className="relative">
              <select
                value={selectedRating}
                onChange={(e) => setSelectedRating(e.target.value)}
                className="appearance-none bg-[#FEFF9F] border-2 border-[#005446] rounded-xl px-4 py-2 pr-10 text-[#005446] font-bold text-sm cursor-pointer"
              >
                <option value="All">All Ratings</option>
                {[5,4,3,2,1].map(r => <option key={r} value={r}>{r} Stars</option>)}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#005446] pointer-events-none" />
            </div>

            <div className="relative">
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="appearance-none bg-[#A1EEF3] border-2 border-[#005446] rounded-xl px-4 py-2 pr-10 text-[#005446] font-bold text-sm cursor-pointer"
              >
                {statuses.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#005446] pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl shadow-[4px_4px_0px_#005446] overflow-hidden">
        <div className="divide-y divide-[#005446]/10">
          {filteredReviews.map((review) => (
            <div key={review.id} className="p-6 hover:bg-[#82E9A8]/5 transition-colors">
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 border-2 border-[#005446] rounded-full flex items-center justify-center flex-shrink-0 ${
                  review.sentiment === 'positive' ? 'bg-[#82E9A8]' : review.sentiment === 'negative' ? 'bg-[#FBCFE0]' : 'bg-[#FEFF9F]'
                }`}>
                  <span className="text-[#005446] font-bold">{review.name[0]}</span>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2 flex-wrap">
                    <span className="font-black text-[#005446]">{review.name}</span>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-4 h-4 ${i < review.rating ? 'fill-[#FEFF9F] text-[#005446]' : 'text-[#005446]/20'}`} 
                        />
                      ))}
                    </div>
                    <span className="px-2 py-0.5 bg-[#A1EEF3] border border-[#005446] rounded-full text-xs font-bold text-[#005446]">
                      {review.platform}
                    </span>
                    <span className="text-[#005446]/40 text-sm flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {review.time}
                    </span>
                    {review.responded && (
                      <span className="px-2 py-0.5 bg-[#82E9A8] border border-[#005446] rounded-full text-xs font-bold text-[#005446] flex items-center gap-1">
                        <Check className="w-3 h-3" />
                        Responded
                      </span>
                    )}
                  </div>
                  
                  <p className="text-[#005446] text-sm leading-relaxed mb-4">{review.text}</p>
                  
                  <div className="flex items-center gap-3">
                    {!review.responded && (
                      <button 
                        onClick={() => handleOpenModal(review.id)}
                        className="px-4 py-2 bg-[#82E9A8] border-2 border-[#005446] rounded-xl text-[#005446] font-bold text-sm flex items-center gap-2 hover:bg-[#82E9A8]/80 transition-colors shadow-[2px_2px_0px_#005446]"
                      >
                        <Sparkles className="w-4 h-4" />
                        Generate AI Response
                      </button>
                    )}
                    <button className="px-4 py-2 bg-[#F8F7F3] border-2 border-[#005446] rounded-xl text-[#005446] font-bold text-sm flex items-center gap-2 hover:bg-[#005446]/5 transition-colors">
                      <ExternalLink className="w-4 h-4" />
                      View on {review.platform}
                    </button>
                  </div>
                </div>
                
                <button className="text-[#005446]/40 hover:text-[#005446]">
                  <MoreHorizontal className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {filteredReviews.length === 0 && (
          <div className="p-12 text-center">
            <div className="w-16 h-16 bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl flex items-center justify-center mx-auto mb-4">
              <MessageSquare className="w-8 h-8 text-[#005446]/40" />
            </div>
            <h3 className="text-[#005446] font-black text-xl mb-2">No reviews found</h3>
            <p className="text-[#005446]/60 text-sm">Try adjusting your filters or search query.</p>
          </div>
        )}
      </div>

      {showResponseModal && currentReview && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl shadow-[8px_8px_0px_#005446] w-full max-w-2xl max-h-[90vh] overflow-auto">
            <div className="flex items-center justify-between p-6 border-b-2 border-[#005446]">
              <h2 className="text-[#005446] font-black text-xl uppercase">Generate Response</h2>
              <button onClick={() => setShowResponseModal(null)} className="text-[#005446]/60 hover:text-[#005446]">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="bg-[#82E9A8]/20 border-2 border-dashed border-[#005446] rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[#005446] font-bold">{currentReview.name}</span>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-3 h-3 ${i < currentReview.rating ? 'fill-[#FEFF9F] text-[#005446]' : 'text-[#005446]/20'}`} />
                    ))}
                  </div>
                </div>
                <p className="text-[#005446] text-sm">{currentReview.text}</p>
              </div>

              <div>
                <p className="text-[#005446] font-bold text-sm mb-3">Select Tone:</p>
                <div className="flex flex-wrap gap-2">
                  {['Professional', 'Friendly', 'Enthusiastic', 'Apologetic'].map((tone) => (
                    <button 
                      key={tone}
                      onClick={() => generateResponse(tone)}
                      disabled={isGenerating}
                      className={`px-4 py-2 border-2 border-[#005446] rounded-xl text-[#005446] font-bold text-sm transition-colors ${
                        selectedTone === tone.toLowerCase() 
                          ? 'bg-[#FEFF9F]' 
                          : 'bg-[#F8F7F3] hover:bg-[#FEFF9F]/50'
                      }`}
                    >
                      {tone}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[#005446] font-bold text-sm mb-3">Generated Response:</p>
                <div className="bg-white border-2 border-[#005446] rounded-xl p-4 min-h-[120px]">
                  {isGenerating ? (
                    <div className="flex items-center justify-center h-24">
                      <Loader2 className="w-8 h-8 text-[#005446] animate-spin" />
                      <span className="ml-3 text-[#005446] font-bold">Generating response...</span>
                    </div>
                  ) : (
                    <textarea
                      rows={4}
                      value={generatedResponse}
                      onChange={(e) => setGeneratedResponse(e.target.value)}
                      className="w-full bg-transparent border-none outline-none text-[#005446] resize-none"
                      placeholder="AI-generated response will appear here..."
                    />
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button 
                  onClick={handlePublishResponse}
                  disabled={!generatedResponse || isGenerating}
                  className="flex-1 py-3 bg-[#FEFF9F] text-[#005446] font-black uppercase tracking-wider border-2 border-[#005446] rounded-xl shadow-[3px_3px_0px_#005446] hover:shadow-[4px_4px_0px_#005446] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Publish Response
                </button>
                <button 
                  onClick={() => setShowResponseModal(null)}
                  className="px-6 py-3 bg-[#F8F7F3] text-[#005446] font-black uppercase tracking-wider border-2 border-[#005446] rounded-xl hover:bg-[#005446]/5 transition-colors"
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