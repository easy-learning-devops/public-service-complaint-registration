import React, { useState } from 'react';
import Header from './components/Header';
import PersonalInfoForm from './components/PersonalInfoForm';
import ComplaintDetailsForm from './components/ComplaintDetailsForm';
import type { FormData } from './types';

const App: React.FC = () => {
  const getTodayDateString = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const [formData, setFormData] = useState<FormData>({
    complainantName: '',
    fatherName: '',
    gender: '',
    houseNo: '',
    wardNo: '',
    villageMohalla: '',
    panchayatNagarParishad: '',
    block: '',
    subDivision: '',
    district: '',
    state: '',
    pinCode: '',
    mobileNumber: '',
    photo: undefined,
    voterIdImage: undefined,
    dateOfComplaint: getTodayDateString(),
    complaintTitle: '',
    complaintCategory: '',
    complaintDetails: '',
    supportingDocument: undefined,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, files } = e.target;
    if (files && files.length > 0) {
      setFormData(prev => ({ ...prev, [name]: files[0] }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    alert('Complaint submitted successfully! Check the console for the form data.');
    // Here you would typically send the data to a server
  };

  return (
    <div className="bg-slate-100 min-h-screen font-sans text-slate-800">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto bg-white p-6 sm:p-8 md:p-10 rounded-2xl shadow-lg space-y-8">
          <PersonalInfoForm formData={formData} handleChange={handleChange} handleFileChange={handleFileChange} />
          <div className="border-t border-slate-200"></div>
          <ComplaintDetailsForm formData={formData} handleChange={handleChange} handleFileChange={handleFileChange} />

          <div className="flex justify-end pt-4">
            <button
              type="submit"
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg shadow-md transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300"
            >
              Register Complaint
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default App;