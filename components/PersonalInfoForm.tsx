
import React from 'react';
import type { FormSectionProps } from '../types';
import InputField from './InputField';
import FileUploadField from './FileUploadField';

const PersonalInfoForm: React.FC<FormSectionProps> = ({ formData, handleChange, handleFileChange }) => {
  return (
    <section className="space-y-6">
      <div className="flex items-center space-x-4">
        <div className="bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold text-xl">1</div>
        <h2 className="text-2xl font-bold text-slate-700">Personal Details</h2>
      </div>

      <InputField
        label="Date of Complaint"
        name="dateOfComplaint"
        type="date"
        value={formData.dateOfComplaint}
        onChange={handleChange}
        required
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InputField label="Name of Complainant" name="complainantName" value={formData.complainantName} onChange={handleChange} required />
        <InputField label="Father's Name" name="fatherName" value={formData.fatherName} onChange={handleChange} required />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-600 mb-2">Gender</label>
        <div className="flex items-center space-x-6">
          <label className="flex items-center">
            <input type="radio" name="gender" value="male" checked={formData.gender === 'male'} onChange={handleChange} className="h-4 w-4 text-blue-600 border-slate-300 focus:ring-blue-500" required/>
            <span className="ml-2 text-slate-700">Male</span>
          </label>
          <label className="flex items-center">
            <input type="radio" name="gender" value="female" checked={formData.gender === 'female'} onChange={handleChange} className="h-4 w-4 text-blue-600 border-slate-300 focus:ring-blue-500"/>
            <span className="ml-2 text-slate-700">Female</span>
          </label>
          <label className="flex items-center">
            <input type="radio" name="gender" value="other" checked={formData.gender === 'other'} onChange={handleChange} className="h-4 w-4 text-blue-600 border-slate-300 focus:ring-blue-500"/>
            <span className="ml-2 text-slate-700">Other</span>
          </label>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FileUploadField label="Photo" name="photo" file={formData.photo} onChange={handleFileChange} accept="image/*" required/>
        <FileUploadField label="Voter ID Image" name="voterIdImage" file={formData.voterIdImage} onChange={handleFileChange} accept="image/*" required/>
      </div>

      <h3 className="text-xl font-semibold text-slate-700 pt-4 border-t border-slate-200 mt-8">Address Details</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <InputField label="House No." name="houseNo" value={formData.houseNo} onChange={handleChange} required />
        <InputField label="Ward No." name="wardNo" value={formData.wardNo} onChange={handleChange} />
        <InputField label="Village / Mohalla" name="villageMohalla" value={formData.villageMohalla} onChange={handleChange} required />
        <InputField label="Panchayat / Nagar Parishad" name="panchayatNagarParishad" value={formData.panchayatNagarParishad} onChange={handleChange} required />
        <InputField label="Block" name="block" value={formData.block} onChange={handleChange} required />
        <InputField label="Sub-Division" name="subDivision" value={formData.subDivision} onChange={handleChange} required />
        <InputField label="District" name="district" value={formData.district} onChange={handleChange} required />
        <InputField label="State" name="state" value={formData.state} onChange={handleChange} required />
        <InputField label="Pin Code" name="pinCode" value={formData.pinCode} onChange={handleChange} type="number" required />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InputField label="Mobile Number" name="mobileNumber" value={formData.mobileNumber} onChange={handleChange} type="tel" required />
      </div>
    </section>
  );
};

export default PersonalInfoForm;