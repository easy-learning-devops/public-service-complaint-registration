
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-5">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 text-center">
          Public Service Complaint Registration
        </h1>
        <p className="text-center text-slate-500 mt-1">
          Voice your concerns, help us improve our community.
        </p>
      </div>
    </header>
  );
};

export default Header;
