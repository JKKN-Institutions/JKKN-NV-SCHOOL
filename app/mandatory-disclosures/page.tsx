'use client';

import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const MandatoryDisclosures = () => {
  const generalInformationRows = [
    { info: 'NAME OF THE SCHOOL', details: 'NATTRAJA VIDHYALYA' },
    { info: 'COMPLETE ADDRESS WITH PIN CODE', details: 'NATTRAJA VIDHYALYA 112-2A, THIRUVALLUVAR NAGAR, SALEM MAIN ROAD, KUMARAPALAYAM TALUK, 638 183 NAMAKKAL DISTRICT, TAMILNADU - 637303' },
    { info: 'PRINCIPAL NAME', details: 'M Koshi Priya' },
    { info: 'PRINCIPAL QUALIFICATION', details: 'M.A (Eng)., M.A (His)., Diploma in M.T.T., B.Ed., TESOL' },
    { info: 'SCHOOL EMAIL ID', details: 'nattrajavidhyalya@jkkn.ac.in' },
    { info: 'CONTACT DETAILS', details: '+91-9994344986' }
  ];

  const documentsAndInformationB = [
    { label: 'NOC', url: '/pdf/MD/NOC-RECOGNITION.pdf' },
    { label: 'RECOGNITION', url: '/pdf/MD/NOC-RECOGNITION.pdf' },
    { label: 'TRUST', url: '/pdf/MD/Trust.pdf' },
    { label: 'BUILDING SAFETY AND STABILITY', url: '/pdf/MD/building-safty.pdf' },
    { label: 'BUILDING SAFETY', url: '/pdf/MD/BUILDING-SAFETY-CERTIFICATE.pdf' },
    { label: 'FIR CERTIFICATE', url: '/pdf/MD/17.safety-certificate-issued-by-fire-department.pdf' },
    { label: 'SANITARY', url: '/pdf/MD/16.Sanitary-certificate-issued-by-district-health-officer_page-0001.pdf' },
    { label: 'WATER TEST REPORT', url: '/pdf/MD/15.Facility-of-potable-water-certificate-issued-by-TWAD-Board_page-0001.pdf' },
    { label: 'SELF CERTIFICATION', url: '/pdf/MD/9.-Self-Declaration-Final.pdf' },
    { label: 'LAND AND LEASE', url: '/pdf/MD/2.-Land-and-Lease.pdf' }
  ];

  const documentsAndInformationC = [
    { label: 'FEE STRUCTURE', url: '/pdf/MD/30.School-fees-particular.pdf' },
    { label: 'ANNUAL CALENDER', url: '/pdf/MD/Academic-Planner-2025-26-Website-1.pdf' },
    { label: 'PTA', url: '' },
    { label: 'SCHOOL MANAGEMENT COMMITTEE', url: '/pdf/MD/List-of-members-of-school-management-committee' }
  ];

  return (
    <div className="min-h-screen bg-[#fbfbf3]">
      <Header />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 lg:pt-32 pb-10">
        <h1 className="sr-only">Mandatory Public Disclosure</h1>

        <div className="space-y-12">
          {/* A: General Information */}
          <section className="pt-6 sm:pt-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">A: GENERAL INFORMATION:</h2>
            <div className="overflow-x-auto">
              <table className="w-full border border-gray-200 text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="w-20 px-4 py-3 text-left font-medium text-gray-700 border-b border-gray-200">SI No.</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-700 border-b border-gray-200">INFORMATION</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-700 border-b border-gray-200">DETAILS</th>
                  </tr>
                </thead>
                <tbody>
                  {generalInformationRows.map((row, index) => (
                    <tr key={row.info} className="border-b border-gray-200 align-top">
                      <td className="px-4 py-3 text-gray-700">{index + 1}</td>
                      <td className="px-4 py-3 font-medium text-gray-800">{row.info}</td>
                      <td className="px-4 py-3 text-gray-800">{row.details}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* B: Documents and Information */}
          <section>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">B: DOCUMENTS AND INFORMATION:</h2>
            <div className="overflow-x-auto">
              <table className="w-full border border-gray-200 text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="w-20 px-4 py-3 text-left font-medium text-gray-700 border-b border-gray-200">SI No.</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-700 border-b border-gray-200">INFORMATION</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-700 border-b border-gray-200">DETAILS</th>
                  </tr>
                </thead>
                <tbody>
                  {documentsAndInformationB.map((item, index) => (
                    <tr key={item.label} className="border-b border-gray-200">
                      <td className="px-4 py-3 text-gray-700">{index + 1}</td>
                      <td className="px-4 py-3 font-medium text-gray-800">{item.label}</td>
                      <td className="px-4 py-3">
                        {item.url ? (
                          <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-green-700 hover:underline">preview</a>
                        ) : (
                          <span className="text-gray-400 cursor-not-allowed">preview</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* C: Documents and Information */}
          <section>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">C: DOCUMENTS AND INFORMATION:</h2>
            <div className="overflow-x-auto">
              <table className="w-full border border-gray-200 text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="w-20 px-4 py-3 text-left font-medium text-gray-700 border-b border-gray-200">SI No.</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-700 border-b border-gray-200">INFORMATION</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-700 border-b border-gray-200">DETAILS</th>
                  </tr>
                </thead>
                <tbody>
                  {documentsAndInformationC.map((item, index) => (
                    <tr key={item.label} className="border-b border-gray-200">
                      <td className="px-4 py-3 text-gray-700">{index + 1}</td>
                      <td className="px-4 py-3 font-medium text-gray-800">{item.label}</td>
                      <td className="px-4 py-3">
                        {item.url ? (
                          <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-green-700 hover:underline">preview</a>
                        ) : (
                          <span className="text-gray-400 cursor-not-allowed">preview</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default MandatoryDisclosures;
