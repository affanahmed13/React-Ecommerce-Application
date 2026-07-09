import { useState } from 'react';
import toast from 'react-hot-toast';
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from 'react-icons/hi';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const handleSubmit = (e) => { e.preventDefault(); toast.success('Message sent! We will get back to you soon.'); setForm({ name: '', email: '', subject: '', message: '' }); };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
      <h1 className="text-4xl md:text-5xl font-bold mb-2">Contact Us</h1>
      <p className="text-gray-500 mb-10">Have a question? We'd love to hear from you.</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl border p-6 md:p-8 space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div><label className="block text-sm font-medium mb-1.5">Name</label><input type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full px-4 py-3 rounded-xl border focus:border-black outline-none" required /></div>
              <div><label className="block text-sm font-medium mb-1.5">Email</label><input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="w-full px-4 py-3 rounded-xl border focus:border-black outline-none" required /></div>
            </div>
            <div><label className="block text-sm font-medium mb-1.5">Subject</label><input type="text" value={form.subject} onChange={e => setForm({...form, subject: e.target.value})} className="w-full px-4 py-3 rounded-xl border focus:border-black outline-none" required /></div>
            <div><label className="block text-sm font-medium mb-1.5">Message</label><textarea rows={5} value={form.message} onChange={e => setForm({...form, message: e.target.value})} className="w-full px-4 py-3 rounded-xl border focus:border-black outline-none resize-none" required /></div>
            <button type="submit" className="btn-primary">Send Message</button>
          </form>
        </div>
        <div className="space-y-6">
          {[
            { icon: HiOutlineMail, label: 'Email', value: 'support@shophub.com' },
            { icon: HiOutlinePhone, label: 'Phone', value: '+1 (800) 123-4567' },
            { icon: HiOutlineLocationMarker, label: 'Address', value: '123 Commerce St, New York, NY 10001' },
          ].map((item, i) => (
            <div key={i} className="bg-white rounded-2xl border p-6">
              <item.icon size={24} className="text-gray-700 mb-3" />
              <h3 className="font-medium text-sm mb-1">{item.label}</h3>
              <p className="text-sm text-gray-500">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
