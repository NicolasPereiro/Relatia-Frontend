import React, { useState } from "react";
import { createCompany, getCompanies } from "../services/companyService";
import MessageAlert from "./MessageAlert";
import type { Company } from "../models/company";

interface Props {
  setCompanies: React.Dispatch<React.SetStateAction<Company[]>>;
}

function CompanyAddForm({ setCompanies }: Props) {
  const [form, setForm] = useState({
    name: "",
    address: "",
    website: "",
    logo: null,
  });

  const [alert, setAlert] = useState<{ description: string; severity: 'success' | 'info' | 'warn' | 'error' } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, files } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "file" ? files?.[0] : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAlert(null);
    await createCompany(form)
      .then(async () => {
        setAlert({
          description: "Company created successfully!",
          severity: "success",
        });
        setForm({
          name: "",
          address: "",
          website: "",
          logo: null,
        }); 
        const updatedCompanies = await getCompanies();
        setCompanies(updatedCompanies);
      })
      .catch((error) => {
        setAlert({
          description: error.message || "Error creating company.",
          severity: "error",
        });
      });
  };

  return (
    <div className="flex items-center min-h-screen">
      <div className="w-full max-w-3xl ml-8 flex flex-col relative">
        <h2 className="text-3xl font-bold text-gray-100 mb-8">Create new company</h2>
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-2 gap-6 p-6 bg-gray-900 rounded shadow-lg border border-gray-700"
          encType="multipart/form-data"
          id="company-form"
        >
          <div className="flex flex-col">
            <label htmlFor="name" className="mb-2 font-semibold text-gray-200">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="border border-gray-700 bg-gray-800 text-gray-100 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all duration-200 ease-in-out focus:scale-105"
              placeholder="Company name"
              required
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="address" className="mb-2 font-semibold text-gray-200">Address</label>
            <input
              type="text"
              id="address"
              name="address"
              value={form.address}
              onChange={handleChange}
              className="border border-gray-700 bg-gray-800 text-gray-100 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all duration-200 ease-in-out focus:scale-105"
              placeholder="Company address"
              required
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="website" className="mb-2 font-semibold text-gray-200">Website</label>
            <input
              type="url"
              id="website"
              name="website"
              value={form.website}
              onChange={handleChange}
              className="border border-gray-700 bg-gray-800 text-gray-100 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all duration-200 ease-in-out focus:scale-105"
              placeholder="https://example.com"
              required
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="logo" className="mb-2 font-semibold text-gray-200">Logo</label>
            <input
              type="file"
              id="logo"
              name="logo"
              accept="image/*"
              onChange={handleChange}
              className="border border-gray-700 bg-gray-800 text-gray-100 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all duration-200 ease-in-out focus:scale-105 file:bg-gray-700 file:text-gray-100"
              placeholder="Upload company logo"
              required
            />
          </div>
          <div className="col-span-2 flex justify-end mt-4">
            <button
              type="submit"
              className="bg-blue-700 text-white px-6 py-2 rounded hover:bg-blue-800 font-semibold shadow"
            >
              Add Company
            </button>
          </div>
        </form>
        {alert && (
          <div
            className="absolute left-0 w-full z-20 flex justify-center"
            style={{
              top: '100%', 
              marginTop: '24px',
            }}
          >
            <MessageAlert description={alert.description} severity={alert.severity} />
          </div>
        )}
      </div>
    </div>
  );
}

export default CompanyAddForm;