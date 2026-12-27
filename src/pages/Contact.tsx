import React, { useState } from 'react';
import { contact } from '../data/portfolio';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [opened, setOpened] = useState(false);

  const update = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Message from ${formData.name.trim()} (${formData.email})`);
    const body = encodeURIComponent(formData.message.trim());
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    // The text stays in the form in case no email app opened.
    setOpened(true);
  };

  return (
    <div className="page grid gap-x-20 gap-y-14 pb-28 pt-16 md:pt-24 lg:grid-cols-2">
      <div>
        <h1 className="type-display">Contact me</h1>
        <p className="mt-7 max-w-[30rem] text-xl text-muted">
          Write to me about a job, a project, or teaching robotics and programming.
        </p>
        <dl className="mt-10 border-t-2 border-ink">
          {[
            ['Email', <a key="e" href={`mailto:${contact.email}`} className="link break-all">{contact.email}</a>],
            ['LinkedIn', <a key="l" href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="link">Oheneba Ntim</a>],
            ['Location', contact.location],
          ].map(([label, value]) => (
            <div key={label as string} className="grid grid-cols-[6rem_1fr] gap-4 border-b border-rule py-4">
              <dt className="text-muted">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <label className="block">
          <span className="mb-2 block font-semibold">Your name</span>
          <input type="text" required pattern=".*\S.*" name="name" autoComplete="name" value={formData.name} onChange={update} className="field" />
        </label>
        <label className="block">
          <span className="mb-2 block font-semibold">Your email</span>
          <input type="email" required name="email" autoComplete="email" value={formData.email} onChange={update} className="field" />
        </label>
        <label className="block">
          <span className="mb-2 block font-semibold">Your message</span>
          <textarea required name="message" rows={6} value={formData.message} onChange={update} className="field resize-y" />
        </label>
        <button type="submit" className="btn w-full sm:w-auto">Write the email</button>
        <p role="status" className="text-base text-muted">
          {opened
            ? `Your email app should now show this message, ready to send. If nothing opened, email ${contact.email} directly.`
            : 'This opens your email app with the message filled in.'}
        </p>
      </form>
    </div>
  );
};
