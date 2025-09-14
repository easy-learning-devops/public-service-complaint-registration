import React from 'react';
import { COMPLAINT_CATEGORIES } from '../constants';
import type { FormSectionProps } from '../types';
import SelectField from './SelectField';
import InputField from './InputField';
import FileUploadField from './FileUploadField';

const ComplaintDetailsForm: React.FC<FormSectionProps> = ({ formData, handleChange, handleFileChange }) => {
  return (
    <section className="space-y-6">
      <div className="flex items-center space-x-4">
        <div className="bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold text-xl">2</div>
        <h2 className="text-2xl font-bold text-slate-700">Complaint Details</h2>
      </div>

      <SelectField
        label="Complaint Category"
        name="complaintCategory"
        value={formData.complaintCategory}
        onChange={handleChange}
        options={COMPLAINT_CATEGORIES}
        required
      />

      <InputField
        label="Complaint Title"
        name="complaintTitle"
        value={formData.complaintTitle}
        onChange={handleChange}
        required
      />

      <div>
        <label htmlFor="complaintDetails" className="block text-sm font-medium text-slate-600 mb-2">
          Complaint Details <span className="text-red-500">*</span>
        </label>
        <textarea
          id="complaintDetails"
          name="complaintDetails"
          rows={6}
          value={formData.complaintDetails}
          onChange={handleChange}
          className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          placeholder="Please describe the issue in detail..."
          required
        ></textarea>
      </div>

      <FileUploadField
        label="Upload Supporting Document (PDF, DOC, Image)"
        name="supportingDocument"
        file={formData.supportingDocument}
        onChange={handleFileChange}
        accept=".pdf,.doc,.docx,image/*"
      />
    </section>
  );
};

export default ComplaintDetailsForm;