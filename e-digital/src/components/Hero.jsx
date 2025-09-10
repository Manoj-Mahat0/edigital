import React from "react";

function Input({ label, name, type = "text", required, ...props }) {
  return (
    <div className="mb-4">
      <label className="block text-xs font-semibold text-gray-700 mb-1">
        <span className="uppercase">{label}</span>
        {required && <span className="text-red-600"> *</span>}
      </label>
      <input
        name={name}
        type={type}
        {...props}
        className="w-full text-sm px-3 py-2 border-2 border-green-600 rounded-full bg-white focus:outline-none focus:ring-2 focus:ring-green-200"
      />
    </div>
  );
}

function Select({ label, name, children, required, ...props }) {
  return (
    <div className="mb-4">
      <label className="block text-xs font-semibold text-gray-700 mb-1">
        <span className="uppercase">{label}</span>
        {required && <span className="text-red-600"> *</span>}
      </label>
      <select
        name={name}
        {...props}
        className="w-full text-sm px-3 py-2 border-2 border-green-600 rounded-full bg-white focus:outline-none focus:ring-2 focus:ring-green-200"
      >
        {children}
      </select>
    </div>
  );
}

export default function FormLanding() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto py-8 px-4">
        {/* Page title */}
        <h1 className="text-center font-bold text-lg md:text-xl mb-6">
          Udyog Aadhaar registration | Udyam registration online Consultancy
        </h1>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: form (span 7/12) */}
          <div className="lg:col-span-7">
            <div className="rounded-md overflow-hidden shadow-sm border">
              <div className="bg-[#e54f07] text-white text-center text-sm font-semibold py-2 rounded-t-md">
                UDYAM REGISTRATION CONSULTANCY ONLINE FORM
              </div>

              <div className="p-6 bg-white">
                <form id="main-form" className="space-y-2">
                  <Input label="Applicant Name" name="applicant_name" required />
                  <Input
                    label="Mobile Number"
                    name="mobile_number"
                    type="tel"
                    maxLength={10}
                    required
                  />
                  <Input label="Email ID" name="email_id" type="email" required />
                  <Input label="Office Address" name="office_address" required />
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        PINCODE <span className="text-red-600">*</span>
                      </label>
                      <input
                        name="office_pincode"
                        maxLength={6}
                        className="w-full text-sm px-3 py-2 border-2 border-green-600 rounded-full bg-white focus:outline-none focus:ring-2 focus:ring-green-200"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        STATE <span className="text-red-600">*</span>
                      </label>
                      <select
                        name="office_state"
                        className="w-full text-sm px-3 py-2 border-2 border-green-600 rounded-full bg-white focus:outline-none focus:ring-2 focus:ring-green-200"
                      >
                        <option value="">Select State</option>
                        <option>Andhra Pradesh</option>
                        <option>Bihar</option>
                        <option>Delhi</option>
                        <option>Maharashtra</option>
                        {/* add the rest */}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        DISTRICT <span className="text-red-600">*</span>
                      </label>
                      <select
                        name="office_district"
                        className="w-full text-sm px-3 py-2 border-2 border-green-600 rounded-full bg-white focus:outline-none focus:ring-2 focus:ring-green-200"
                      >
                        <option value="">Please select District</option>
                      </select>
                    </div>
                  </div>

                  <Select label="Social Category" name="social_category" required>
                    <option value="">--Select--</option>
                    <option value="General">General</option>
                    <option value="SC">SC</option>
                    <option value="ST">ST</option>
                    <option value="OBC">OBC</option>
                  </Select>

                  <Select label="Type of Organisation" name="type_of_organisation" required>
                    <option value="">--Select--</option>
                    <option>Proprietorship Firm</option>
                    <option>Partnership Firm</option>
                    <option>Private Limited</option>
                    <option>Public Limited</option>
                    <option>One Person Company</option>
                    <option>Society</option>
                    <option>Trust</option>
                    <option>Other</option>
                  </Select>

                  <Input label="Business Name" name="business_name" />
                  <Input
                    label="Date of Commencement of Business"
                    name="date_of_commencement_of_business"
                    placeholder="dd/mm/yyyy"
                  />

                  <Select label="Main Business Activity of Enterprise" name="main_business_activity_of_enterprise">
                    <option value="">--Select--</option>
                    <option>Manufacturer</option>
                    <option>Service Provider</option>
                    <option>Traders</option>
                  </Select>

                  <Input label="Additional Details About Business" name="additional_details_about_business" />

                  {/* Persons employed row */}
                  <div className="mt-2">
                    <label className="block text-xs font-semibold text-gray-700 mb-2 uppercase">
                      Number of persons employed
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      <div>
                        <label className="text-xs text-gray-600">Male</label>
                        <input
                          name="persons_employed_male"
                          type="number"
                          min={0}
                          className="w-full text-sm px-3 py-2 border-2 border-green-600 rounded-full bg-white focus:outline-none focus:ring-2 focus:ring-green-200"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-gray-600">Female</label>
                        <input
                          name="persons_employed_female"
                          type="number"
                          min={0}
                          className="w-full text-sm px-3 py-2 border-2 border-green-600 rounded-full bg-white focus:outline-none focus:ring-2 focus:ring-green-200"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-gray-600">Other</label>
                        <input
                          name="persons_employed_other"
                          type="number"
                          min={0}
                          className="w-full text-sm px-3 py-2 border-2 border-green-600 rounded-full bg-white focus:outline-none focus:ring-2 focus:ring-green-200"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-gray-600">Total</label>
                        <input
                          name="persons_employed_total"
                          type="number"
                          readOnly
                          className="w-full text-sm px-3 py-2 border-2 border-green-600 rounded-full bg-gray-50 focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Terms + submit */}
                  <div className="flex items-center gap-3 mt-4">
                    <label className="inline-flex items-center text-sm">
                      <input type="checkbox" name="terms_of_service" className="h-4 w-4 text-green-600 rounded" />
                      <span className="ml-2 text-xs">
                        I agree to the <a href="/terms" className="text-green-700 underline">terms of service</a>
                      </span>
                    </label>
                  </div>

                  <div className="mt-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center px-5 py-2 rounded bg-[#e54f07] text-white font-semibold text-sm hover:opacity-95 shadow"
                    >
                      SUBMIT APPLICATION
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* Right: instructions (span 5/12) */}
          <aside className="lg:col-span-5">
            <div className="rounded-md overflow-hidden border">
              <div className="bg-[#e54f07] text-white text-sm font-semibold py-2 text-center rounded-t-md">
                READ THE INSTRUCTIONS TO FILL UDYAM REGISTRATION CONSULTANCY FORM
              </div>

              <div className="p-6 bg-rose-50">
                <div className="space-y-4 text-xs text-gray-800">
                  <p><strong>APPLICANT NAME :</strong> Applicant should enter their full name (first name as well as last name).</p>
                  <p><strong>MOBILE NUMBER :</strong> Enter the correct mobile number of the applicant, please don't enter +91.</p>
                  <p><strong>EMAIL ID :</strong> Fill correct e-mail ID of the applicant, as the certificate & acknowledgement will be sent to the registered mail ID.</p>
                  <p><strong>OFFICE ADDRESS :</strong> Applicant should enter their complete office address.</p>
                  <p><strong>SOCIAL CATEGORY :</strong> Applicants need to choose social categories from the given options.</p>
                  <p><strong>DATE OF COMMENCEMENT OF BUSINESS :</strong> Enter the date of your company's incorporation or registration, which will be printed on your Udyam certificate.</p>
                  <p><strong>TYPE OF ORGANISATION :</strong> Select the type of organization from the given options, as it will be printed on the certificate.</p>
                  <p><strong>MAIN BUSINESS ACTIVITY :</strong> Select the main business activity from the given options.</p>
                  <p><strong>ADDITIONAL DETAILS ABOUT BUSINESS :</strong> If you want you can fill in more details about your business.</p>
                  <p><strong>NUMBER OF PERSONS EMPLOYED :</strong> Enter the number of active employees in your organization.</p>
                  <p><strong>INVESTMENT :</strong> Enter the applicant's total investment in plant, machinery, and equipment etc.</p>
                  <p><strong>SUBMIT APPLICATION :</strong> Click on the submit button once the applicant has submitted all required details and documents.</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
