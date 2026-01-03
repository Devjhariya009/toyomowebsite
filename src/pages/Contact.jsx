import React, { useState, useEffect } from 'react';
import { postRequest } from '../apis/ApiInstence';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!/^[0-9]{10}$/.test(formData.mobile)) newErrors.mobile = 'Enter valid 10-digit number';
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.subject) newErrors.subject = 'Subject is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const res = await postRequest(`contactus`, formData);
      if (res.status === 201 || res.status === 200) {
        setSuccess(true);
        setFormData({
          name: '',
          email: '',
          mobile: '',
          subject: '',
          message: '',
        });
      }
    } catch (err) {
      console.error('❌ Submit failed:', err);
    }
  };


  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
   <section className="bg-[#f9f4ef] px-6 py-16 pt-[100px] text-gray-800">
      <div className="max-w-6xl mx-auto pt-20 grid md:grid-cols-2 gap-10">
        {/* Contact Info */}
        <div>
          <h1 className="text-4xl font-bold text-[#a1572f] mb-4">Contact Us</h1>
          <p className="text-lg text-gray-700 mb-6">
            We'd love to hear from you! Whether you have questions about our eco-friendly wooden toys, need help with your order, or just want to share your feedback — we're here to help.
          </p>
          <ul className="space-y-4 text-base">
            <li>
              <strong>Email:</strong>{' '}
              <a href="mailto:tomoyokart@gmail.com" className="text-blue-600">
                tomoyokart@gmail.com
              </a>
            </li>
          </ul>
        </div>


        {/* Form */}
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-2xl font-semibold text-[#a1572f] mb-4">Send a Message</h2>
          {success && (
            <div className="bg-green-100 text-green-800 px-4 py-2 rounded mb-4">
              Thank you! Your message has been sent.
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded px-3 py-1 focus:ring-2 focus:ring-[#a1572f] outline-none"
              />
              {errors.name && <p className="text-red-600 text-sm">{errors.name}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded px-3 py-1 focus:ring-2 focus:ring-[#a1572f] outline-none"
              />
              {errors.email && <p className="text-red-600 text-sm">{errors.email}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Mobile</label>
              <input
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded px-3 py-1 focus:ring-2 focus:ring-[#a1572f] outline-none"
              />
              {errors.mobile && <p className="text-red-600 text-sm">{errors.mobile}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Subject</label>
              <input
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded px-3 py-1 focus:ring-2 focus:ring-[#a1572f] outline-none"
              />
              {errors.subject && <p className="text-red-600 text-sm">{errors.subject}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Message</label>
              <textarea
                name="message"
                rows="2"
                value={formData.message}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded px-3 py-1 focus:ring-2 focus:ring-[#a1572f] outline-none"
              ></textarea>
            </div>
            <button
              type="submit"
              className="bg-[#a1572f] text-white px-6 py-1 rounded-full hover:bg-[#844420] transition"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
