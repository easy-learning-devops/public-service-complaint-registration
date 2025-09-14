
import React from 'react';
import UploadIcon from './icons/UploadIcon';

interface FileUploadFieldProps {
  label: string;
  name: string;
  file?: File;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  accept?: string;
  required?: boolean;
}

const FileUploadField: React.FC<FileUploadFieldProps> = ({ label, name, file, onChange, accept, required = false }) => {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-600 mb-2">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 border-dashed rounded-md">
        <div className="space-y-1 text-center">
          <UploadIcon className="mx-auto h-12 w-12 text-slate-400" />
          <div className="flex text-sm text-slate-600">
            <label
              htmlFor={name}
              className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500"
            >
              <span>Upload a file</span>
              <input id={name} name={name} type="file" className="sr-only" onChange={onChange} accept={accept} required={required} />
            </label>
            <p className="pl-1">or drag and drop</p>
          </div>
          {file ? (
            <p className="text-sm text-slate-500 truncate max-w-xs">{file.name}</p>
          ) : (
            <p className="text-xs text-slate-500">PNG, JPG, PDF, DOC up to 10MB</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default FileUploadField;
