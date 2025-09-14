export type Gender = 'male' | 'female' | 'other' | '';

export interface FormData {
  complainantName: string;
  fatherName: string;
  gender: Gender;
  houseNo: string;
  wardNo: string;
  villageMohalla: string;
  panchayatNagarParishad: string;
  block: string;
  subDivision: string;
  district: string;
  state: string;
  pinCode: string;
  mobileNumber: string;
  photo?: File;
  voterIdImage?: File;
  dateOfComplaint: string;
  complaintTitle: string;
  complaintCategory: string;
  complaintDetails: string;
  supportingDocument?: File;
}

export interface FormSectionProps {
  formData: FormData;
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
  handleFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}
