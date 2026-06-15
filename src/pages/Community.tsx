import React, { useState, useEffect } from 'react';
import { MessageSquare, ThumbsUp, Send, Lock, Zap, Calendar, Hash as SlackIcon, TrendingUp } from 'lucide-react';
import { trackEvent } from '../utils/analytics';

interface Post {
  id: string;
  user_name: string;
  user_avatar: string;
  user_tier: string;
  content: string;
  created_at: string;
}

const PostCard: React.FC<{ post: Post }> = ({ post }) => (
  <div className="bg-white p-6 rounded-2xl border border-brand-bg-soft shadow-sm space-y-4 hover:border-brand-primary/20 transition-colors">
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <img src={post.user_avatar} alt={post.user_name} className="w-10 h-10 rounded-full border-2 border-brand-bg-soft" />
        <div>
          <div className="font-bold text-sm">{post.user_name}</div>
          <div className="text-xs text-brand-secondary flex items-center space-x-1">
            <span className={`px-1.5 py-0.5 rounded text-[10px] font-black uppercase ${post.user_tier === 'Sprint' ? 'bg-brand-primary/10 text-brand-primary' : post.user_tier === 'Mastermind' ? 'bg-purple-500/10 text-purple-600' : 'bg-brand-bg-soft text-brand-secondary'}`}>
              {post.user_tier}
            </span>
            <span>•</span>
            <span>{new Date(post.created_at).toLocaleDateString()}</span>
          </div>
        </div>
      </div>
    </div>
    <p className="text-sm leading-relaxed">{post.content}</p>
    <div className="flex items-center space-x-6 pt-2">
      <button className="flex items-center space-x-2 text-brand-secondary hover:text-brand-primary transition-colors text-sm">
        <ThumbsUp size={16} />
        <span className="font-medium">Like</span>
      </button>
      <button className="flex items-center space-x-2 text-brand-secondary hover:text-brand-primary transition-colors text-sm">
        <MessageSquare size={16} />
        <span className="font-medium">Comment</span>
      </button>
    </div>
  </div>
);

const Community: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [newPost, setNewPost] = useState('');
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'general' | 'sprint' | 'mastermind' | 'messages'>('general');
  const [members, setMembers] = useState<any[]>([]);
  const [selectedPeer, setSelectedPeer] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [msgContent, setMsgContent] = useState('');

  useEffect(() => {
    fetchUser();
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    const res = await fetch('/api/admin/members');
    const data = await res.json();
    setMembers(data);
  };

  const fetchMessages = async (peerId: string) => {
    if (!user) return;
    const res = await fetch(`/api/messages/${user.id}/${peerId}`);
    const data = await res.json();
    setMessages(data);
  };

  useEffect(() => {
    if (activeTab === 'messages' && selectedPeer) {
      fetchMessages(selectedPeer.id);
      const interval = setInterval(() => fetchMessages(selectedPeer.id), 3000);
      return () => clearInterval(interval);
    }
  }, [activeTab, selectedPeer]);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!msgContent.trim() || !selectedPeer || !user) return;

    await fetch('/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        senderId: user.id,
        receiverId: selectedPeer.id,
        content: msgContent
      })
    });

    setMsgContent('');
    fetchMessages(selectedPeer.id);
  };

  useEffect(() => {
    fetchPosts();
  }, [activeTab]);

  const fetchUser = async () => {
    const res = await fetch('/api/users/me');
    const data = await res.json();
    setUser(data);
  };

  const fetchPosts = async () => {
    const res = await fetch(`/api/community/posts?feed_type=${activeTab}`);
    const data = await res.json();
    setPosts(data);
  };

  const handlePostSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPost.trim()) return;

    await fetch('/api/community/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: newPost, userId: user.id, feed_type: activeTab })
    });

    setNewPost('');
    fetchPosts();
  };

  const handleSlackSync = async () => {
    const res = await fetch('/api/integrations/slack/sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: user.id })
    });
    const data = await res.json();
    alert(data.message || data.error);
  };

  const handleCalendarSync = async () => {
    const res = await fetch('/api/integrations/google/calendar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: user.id, eventName: 'Weekly Sprint Call', date: '2026-06-20' })
    });
    const data = await res.json();
    alert(data.message);
  };

  const isSprintMember = user?.tier === 'Sprint' || user?.tier === 'Mastermind';

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Feed Area */}
      <div className="lg:col-span-2 space-y-6">
        {/* Tabs */}
        <div className="flex space-x-1 bg-brand-bg-soft/20 p-1 rounded-xl w-fit">
          <button
            onClick={() => setActiveTab('general')}
            className={`px-6 py-2 rounded-lg font-bold text-sm transition-all ${activeTab === 'general' ? 'bg-white text-brand-primary shadow-sm' : 'text-brand-secondary hover:text-brand-primary'}`}
          >
            General Feed
          </button>
          <button
            onClick={() => setActiveTab('sprint')}
            className={`px-6 py-2 rounded-lg font-bold text-sm transition-all flex items-center space-x-2 ${activeTab === 'sprint' ? 'bg-brand-primary text-white shadow-sm' : 'text-brand-secondary hover:text-brand-primary'}`}
          >
            <Zap size={14} />
            <span>Launch Sprint</span>
          </button>
          <button
            onClick={() => setActiveTab('mastermind')}
            className={`px-6 py-2 rounded-lg font-bold text-sm transition-all flex items-center space-x-2 ${activeTab === 'mastermind' ? 'bg-brand-primary text-white shadow-sm' : 'text-brand-secondary hover:text-brand-primary'}`}
          >
            <TrendingUp size={14} />
            <span>Mastermind</span>
          </button>
          <button
            onClick={() => setActiveTab('messages')}
            className={`px-6 py-2 rounded-lg font-bold text-sm transition-all flex items-center space-x-2 ${activeTab === 'messages' ? 'bg-brand-primary text-white shadow-sm' : 'text-brand-secondary hover:text-brand-primary'}`}
          >
            <MessageSquare size={14} />
            <span>Messages</span>
          </button>
        </div>

        {activeTab === 'general' ? (
          <>
            {/* Create Post */}
            <div className="bg-white p-6 rounded-2xl border border-brand-bg-soft shadow-sm">
              <form onSubmit={handlePostSubmit} className="space-y-4">
                <textarea
                  value={newPost}
                  onChange={(e) => setNewPost(e.target.value)}
                  placeholder="Share a win or ask a question..."
                  className="w-full bg-brand-bg-soft/30 border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-brand-primary/20 outline-none resize-none h-24"
                />
                <div className="flex justify-between items-center">
                  <div className="text-xs text-brand-secondary">Posting as <span className="font-bold">{user?.name}</span></div>
                  <button type="submit" className="bg-brand-primary text-white px-6 py-2 rounded-xl font-bold text-sm hover:opacity-90 transition-opacity flex items-center space-x-2">
                    <Send size={16} />
                    <span>Post</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Post List */}
            <div className="space-y-4">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
              {posts.length === 0 && <div className="text-center py-12 text-brand-secondary italic">No posts yet.</div>}
            </div>
          </>
        ) : activeTab === 'sprint' ? (
          /* Gated Sprint Content */
          <div className="relative">
            {!isSprintMember && (
              <div className="absolute inset-0 z-10 backdrop-blur-md bg-white/40 flex flex-col items-center justify-center p-12 text-center rounded-3xl border-2 border-dashed border-brand-primary/30">
                <div className="bg-brand-primary/10 p-6 rounded-full mb-6">
                  <Lock size={48} className="text-brand-primary" />
                </div>
                <h2 className="text-2xl font-black mb-4">Sprint Tier Required</h2>
                <p className="text-brand-secondary max-w-sm mb-8">
                  The Launch Sprint is a high-intensity, cohort-based experience. Join the next cohort to unlock exclusive content, live calls, and the private Slack.
                </p>
                <button 
                  onClick={() => {
                    trackEvent('InitiateCheckout', { source: 'Community Gated', tier: 'Sprint' });
                    window.location.href = "https://buy.stripe.com/8x29ATdVPbjp5095uydAk08";
                  }}
                  className="bg-brand-primary text-white px-10 py-4 rounded-2xl font-black shadow-xl shadow-brand-primary/20 hover:scale-105 transition-transform"
                >
                  Upgrade to Sprint Tier — $2,997
                </button>
              </div>
            )}
            
            <div className={`space-y-6 ${!isSprintMember ? 'opacity-20 grayscale pointer-events-none' : ''}`}>
               {/* Post form for Sprint */}
               <div className="bg-white p-6 rounded-2xl border border-brand-bg-soft shadow-sm">
                  <form onSubmit={handlePostSubmit} className="space-y-4">
                    <textarea
                      value={newPost}
                      onChange={(e) => setNewPost(e.target.value)}
                      placeholder="Discuss this week's milestones..."
                      className="w-full bg-brand-bg-soft/30 border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-brand-primary/20 outline-none resize-none h-24"
                    />
                    <div className="flex justify-between items-center">
                      <div className="text-xs text-brand-secondary text-brand-primary font-bold flex items-center space-x-1">
                        <Zap size={12} />
                        <span>Sprint Cohort Channel</span>
                      </div>
                      <button type="submit" className="bg-brand-primary text-white px-6 py-2 rounded-xl font-bold text-sm hover:opacity-90 transition-opacity flex items-center space-x-2">
                        <Send size={16} />
                        <span>Post</span>
                      </button>
                    </div>
                  </form>
                </div>

               <div className="bg-brand-primary/5 border border-brand-primary/20 p-8 rounded-3xl space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold flex items-center space-x-3">
                      <Zap className="text-brand-primary" />
                      <span>Week 1: Foundation & Market Fit</span>
                    </h3>
                    <span className="bg-brand-primary text-white text-[10px] font-black px-2 py-1 rounded uppercase tracking-widest">Active Sprint</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-white p-4 rounded-xl border border-brand-bg-soft">
                      <div className="text-xs font-bold text-brand-secondary mb-1">Upcoming Call</div>
                      <div className="text-sm font-black">Strategic Positioning Deep Dive</div>
                      <div className="text-xs text-brand-secondary mt-2">Monday, June 16 @ 10:00 AM EST</div>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-brand-bg-soft">
                      <div className="text-xs font-bold text-brand-secondary mb-1">Sprint Milestone</div>
                      <div className="text-sm font-black">Niche Validation Framework</div>
                      <div className="text-xs text-brand-primary mt-2 flex items-center space-x-1">
                        <TrendingUp size={12} />
                        <span>Due in 2 days</span>
                      </div>
                    </div>
                  </div>
               </div>

               <div className="bg-white p-8 rounded-3xl border border-brand-bg-soft shadow-sm space-y-4">
                 <h4 className="font-bold">Sprint Tools & Integrations</h4>
                 <div className="grid grid-cols-2 gap-4">
                   <button 
                    onClick={handleSlackSync}
                    className="flex items-center justify-center space-x-3 p-4 bg-[#4A154B] text-white rounded-2xl hover:opacity-90 transition-opacity font-bold"
                   >
                     <SlackIcon size={20} />
                     <span>Sync Slack</span>
                   </button>
                   <button 
                    onClick={handleCalendarSync}
                    className="flex items-center justify-center space-x-3 p-4 bg-brand-bg-soft text-brand-charcoal rounded-2xl hover:bg-brand-bg-soft/70 transition-colors font-bold"
                   >
                     <Calendar size={20} />
                     <span>Sync Calendar</span>
                   </button>
                 </div>
               </div>

               <div className="space-y-4">
                  {posts.map((post) => (
                    <PostCard key={post.id} post={post} />
                  ))}
                </div>
            </div>
          </div>
        ) : activeTab === 'messages' ? (
          <div className="bg-white rounded-[2rem] border border-brand-bg-soft shadow-sm overflow-hidden h-[600px] flex">
            {/* Member List */}
            <div className="w-64 border-r border-brand-bg-soft flex flex-col">
              <div className="p-6 border-b border-brand-bg-soft font-black text-xs uppercase tracking-widest text-brand-secondary">
                Direct Messages
              </div>
              <div className="flex-1 overflow-y-auto">
                {members.filter(m => m.id !== user?.id).map(m => (
                  <button
                    key={m.id}
                    onClick={() => setSelectedPeer(m)}
                    className={`w-full p-4 flex items-center space-x-3 transition-colors ${selectedPeer?.id === m.id ? 'bg-brand-primary/5 border-r-2 border-brand-primary' : 'hover:bg-brand-bg-soft/30'}`}
                  >
                    <img src={m.avatar_url} className="w-8 h-8 rounded-full border border-brand-bg-soft" alt={m.name} />
                    <div className="text-left">
                      <div className="text-xs font-black text-brand-charcoal">{m.name}</div>
                      <div className="text-[10px] text-brand-secondary font-bold truncate w-32">{m.tier}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 flex flex-col bg-slate-50/30">
              {selectedPeer ? (
                <>
                  <div className="p-6 border-b border-brand-bg-soft bg-white flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <img src={selectedPeer.avatar_url} className="w-8 h-8 rounded-full" alt={selectedPeer.name} />
                      <div className="font-black text-sm">{selectedPeer.name}</div>
                    </div>
                  </div>
                  <div className="flex-1 p-6 overflow-y-auto space-y-4">
                    {messages.map(msg => (
                      <div key={msg.id} className={`flex ${msg.sender_id === user.id ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[70%] p-4 rounded-2xl text-sm ${msg.sender_id === user.id ? 'bg-brand-primary text-white' : 'bg-white border border-brand-bg-soft text-brand-charcoal'}`}>
                          {msg.content}
                          {msg.file_url && (
                             <div className="mt-2 pt-2 border-t border-white/20">
                                <a href={msg.file_url} target="_blank" className="text-[10px] underline">Attached {msg.file_type}</a>
                             </div>
                          )}
                        </div>
                      </div>
                    ))}
                    {messages.length === 0 && <div className="text-center text-brand-secondary text-xs italic py-20">No messages yet. Send a DM to {selectedPeer.name.split(' ')[0]}!</div>}
                  </div>
                  <div className="p-6 bg-white border-t border-brand-bg-soft">
                    <form onSubmit={sendMessage} className="flex space-x-3">
                      <input 
                        type="text"
                        value={msgContent}
                        onChange={(e) => setMsgContent(e.target.value)}
                        placeholder={`Message ${selectedPeer.name.split(' ')[0]}...`}
                        className="flex-1 bg-brand-bg-soft/50 border border-brand-bg-soft rounded-xl px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-brand-primary"
                      />
                      <button type="submit" className="bg-brand-primary text-white p-3 rounded-xl hover:opacity-90 transition-opacity">
                        <Send size={18} />
                      </button>
                    </form>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-12 space-y-4">
                  <div className="p-6 bg-brand-bg-soft rounded-full text-brand-secondary"><MessageSquare size={40} /></div>
                  <h3 className="text-xl font-black">Select a peer to chat</h3>
                  <p className="text-sm text-brand-secondary max-w-xs">Start a private conversation with another member of the SheScale ecosystem.</p>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Mastermind Feed */
          <div className="relative">
            {user?.tier !== 'Mastermind' && (
              <div className="absolute inset-0 z-10 backdrop-blur-md bg-white/40 flex flex-col items-center justify-center p-12 text-center rounded-3xl border-2 border-dashed border-brand-primary/30">
                <div className="bg-brand-primary/10 p-6 rounded-full mb-6">
                  <Lock size={48} className="text-brand-primary" />
                </div>
                <h2 className="text-2xl font-black mb-4">Mastermind Access Required</h2>
                <p className="text-brand-secondary max-w-sm mb-8">
                  The Scale Mastermind feed is an exclusive space for high-level operations, hiring, and exit conversations.
                </p>
                <button 
                  onClick={() => alert("Application for Mastermind is currently handled via 1:1 consultation.")}
                  className="bg-brand-primary text-white px-10 py-4 rounded-2xl font-black shadow-xl shadow-brand-primary/20 hover:scale-105 transition-transform"
                >
                  Apply for Mastermind
                </button>
              </div>
            )}
            
            <div className={`space-y-6 ${user?.tier !== 'Mastermind' ? 'opacity-20 grayscale pointer-events-none' : ''}`}>
               {/* Post form for Mastermind */}
               <div className="bg-white p-6 rounded-2xl border border-brand-bg-soft shadow-sm">
                  <form onSubmit={handlePostSubmit} className="space-y-4">
                    <textarea
                      value={newPost}
                      onChange={(e) => setNewPost(e.target.value)}
                      placeholder="Discuss high-level strategy..."
                      className="w-full bg-brand-bg-soft/30 border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-brand-primary/20 outline-none resize-none h-24"
                    />
                    <div className="flex justify-between items-center">
                      <div className="text-xs text-brand-secondary text-brand-primary font-bold flex items-center space-x-1">
                        <TrendingUp size={12} />
                        <span>Mastermind Channel</span>
                      </div>
                      <button type="submit" className="bg-brand-primary text-white px-6 py-2 rounded-xl font-bold text-sm hover:opacity-90 transition-opacity flex items-center space-x-2">
                        <Send size={16} />
                        <span>Post</span>
                      </button>
                    </div>
                  </form>
                </div>

                <div className="space-y-4">
                  {posts.map((post) => (
                    <PostCard key={post.id} post={post} />
                  ))}
                  {posts.length === 0 && <div className="text-center py-12 text-brand-secondary italic">No mastermind conversations yet. Start one?</div>}
                </div>
            </div>
          </div>
        )}
      </div>

      {/* Sidebar Area */}
      <div className="space-y-8">
        {/* User Card */}
        <div className="bg-white p-8 rounded-[2rem] border border-brand-bg-soft shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 blur-3xl"></div>
          <div className="relative z-10 flex flex-col items-center space-y-4 text-brand-charcoal">
            <img src={user?.avatar_url} alt={user?.name} className="w-24 h-24 rounded-full border-4 border-brand-bg-soft" />
            <div className="text-center">
              <h3 className="text-xl font-black tracking-tight">{user?.name}</h3>
              <p className="text-brand-secondary text-sm">{user?.email}</p>
            </div>
            <div className="bg-brand-primary/10 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest text-brand-primary border border-brand-primary/20">
              {user?.tier} Member
            </div>
          </div>
        </div>

        {/* Trending Widget */}
        <div className="bg-white p-8 rounded-[2rem] border border-brand-bg-soft shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <h4 className="font-black text-lg">Market Intelligence</h4>
            <div className="p-2 bg-brand-bg-soft rounded-lg">
              <TrendingUp size={18} className="text-brand-primary" />
            </div>
          </div>
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-brand-secondary">Sentiment Score</span>
                <span className="text-green-500">+12% 🔥</span>
              </div>
              <div className="h-2 bg-brand-bg-soft rounded-full overflow-hidden">
                <div className="h-full bg-green-500 w-[78%]"></div>
              </div>
            </div>
            <div className="space-y-3 pt-2">
              <div className="text-xs font-black text-brand-secondary uppercase tracking-widest">Trending Topics</div>
              <div className="flex flex-wrap gap-2">
                {['Micro-SaaS', 'Hiring VAs', 'Psychology Sales', 'Retention'].map(topic => (
                  <span key={topic} className="px-3 py-1.5 bg-brand-bg-soft rounded-lg text-xs font-bold text-brand-charcoal">
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <button className="w-full py-3 bg-brand-primary/10 text-brand-primary font-black rounded-xl hover:bg-brand-primary/20 transition-colors text-sm">
            View Full Report
          </button>
        </div>

        {/* Achievement Card */}
        <div className="bg-gradient-to-br from-brand-primary to-[#9D00CC] p-8 rounded-[2rem] text-white space-y-4">
          <div className="bg-white/20 w-fit p-3 rounded-2xl">
            <Zap size={24} />
          </div>
          <h4 className="font-black text-lg">Sprint Progress</h4>
          <p className="text-white/80 text-sm leading-relaxed">
            You're in the top 15% of founders this week. Keep the momentum!
          </p>
          <div className="flex -space-x-2">
             {[1,2,3,4].map(i => (
               <img key={i} src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i+10}`} className="w-8 h-8 rounded-full border-2 border-[#9D00CC]" />
             ))}
             <div className="w-8 h-8 rounded-full bg-white/20 border-2 border-[#9D00CC] flex items-center justify-center text-[10px] font-bold">
               +12
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Community;
