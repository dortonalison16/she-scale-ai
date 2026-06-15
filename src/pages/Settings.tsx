import { Hash as Slack, Calendar, ShieldCheck } from 'lucide-react';

const Settings = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-2xl border border-brand-bg-soft shadow-sm text-brand-text">
        <h2 className="text-xl font-bold mb-6">Profile Settings</h2>
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-brand-secondary mb-1">Business Name</label>
              <input 
                type="text" 
                className="w-full p-3 bg-brand-bg-soft/30 border border-brand-bg-soft rounded-xl outline-none focus:ring-2 focus:ring-brand-primary"
                defaultValue="SheScale Founder"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-brand-secondary mb-1">Email Address</label>
              <input 
                type="email" 
                className="w-full p-3 bg-brand-bg-soft/30 border border-brand-bg-soft rounded-xl outline-none focus:ring-2 focus:ring-brand-primary"
                defaultValue="founder@shescale.ai"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-brand-secondary mb-1">Business Niche</label>
            <select className="w-full p-3 bg-brand-bg-soft/30 border border-brand-bg-soft rounded-xl outline-none focus:ring-2 focus:ring-brand-primary">
              <option>SaaS</option>
              <option>Digital Products</option>
              <option>Coaching</option>
              <option>E-commerce</option>
            </select>
          </div>
          <div className="pt-4">
            <button className="bg-brand-primary text-white px-8 py-3 rounded-xl font-bold hover:opacity-90 transition-opacity shadow-lg shadow-brand-primary/20">
              Save Changes
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl border border-brand-bg-soft shadow-sm text-brand-text">
        <h2 className="text-xl font-bold mb-6">Integrations & Sync</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-brand-bg-soft/30 rounded-2xl">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-[#4A154B] text-white rounded-xl">
                <Slack size={20} />
              </div>
              <div>
                <h4 className="font-bold">Slack Community</h4>
                <p className="text-sm text-brand-secondary font-medium">Connect to your cohort's private channel.</p>
              </div>
            </div>
            <button className="bg-white border border-brand-bg-soft px-4 py-2 rounded-xl text-sm font-bold hover:bg-brand-bg-soft/50 transition-colors">
              Connect Slack
            </button>
          </div>

          <div className="flex items-center justify-between p-4 bg-brand-bg-soft/30 rounded-2xl">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-blue-500 text-white rounded-xl">
                <Calendar size={20} />
              </div>
              <div>
                <h4 className="font-bold">Google Calendar</h4>
                <p className="text-sm text-brand-secondary font-medium">Sync all cohort calls and sprint milestones.</p>
              </div>
            </div>
            <button className="bg-white border border-brand-bg-soft px-4 py-2 rounded-xl text-sm font-bold hover:bg-brand-bg-soft/50 transition-colors">
              Sync Calendar
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl border border-brand-bg-soft shadow-sm text-brand-text">
        <h2 className="text-xl font-bold mb-6">Membership Tier</h2>
        <div className="flex items-center justify-between p-6 bg-brand-primary/5 rounded-2xl border border-brand-primary/20">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-brand-primary text-white rounded-xl">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h4 className="font-black text-brand-primary uppercase tracking-wider text-xs">Current Plan</h4>
              <p className="text-xl font-black">Launch Sprint ($2,997)</p>
            </div>
          </div>
          <button className="text-brand-secondary text-sm font-bold hover:text-brand-primary transition-colors">
            Manage Billing
          </button>
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl border border-brand-bg-soft shadow-sm text-brand-text">
        <h2 className="text-xl font-bold mb-6 text-red-600">Danger Zone</h2>
        <p className="text-brand-secondary font-medium mb-4">Deleting your account will remove all your data and access to the platform.</p>
        <button className="border border-red-200 text-red-600 px-8 py-3 rounded-xl font-bold hover:bg-red-50 transition-colors">
          Delete Account
        </button>
      </div>
    </div>
  );
};

export default Settings;
