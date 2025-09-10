import React, { useState } from "react";

export default function ReRegistrationForm({ onSubmit }) {
  const [showUpdatedDetails, setShowUpdatedDetails] = useState(false);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-center text-lg md:text-xl font-extrabold mb-6">
        Apply For Udyam Re-registration | Udyog Aadhaar To Udyam Consultancy
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* LEFT: FORM CARD */}
        <section className="bg-white rounded-lg shadow overflow-hidden">
          {/* header */}
          <div className="bg-[#e54f07] text-white text-sm md:text-base font-semibold uppercase px-6 py-3 rounded-t-lg">
            Udyam Re-registration Consultancy Form
          </div>

          {/* body */}
          <div className="px-6 py-6 bg-gray-50">
            <form
              id="main-form"
              action="https://eudyogaadhaar.org/submit.php"
              method="post"
              encType="multipart/form-data"
              className="space-y-4"
              onSubmit={(e) => {
                if (onSubmit) {
                  e.preventDefault();
                  const form = new FormData(e.currentTarget);
                  const data = Object.fromEntries(form.entries());
                  onSubmit(data);
                }
              }}
            >
              {/* Applicant Name */}
              <label className="block">
                <span className="text-sm font-semibold text-slate-700">
                  Applicant Name <span className="text-rose-600">*</span>
                </span>
                <input
                  name="applicant_name"
                  type="text"
                  required
                  className="mt-2 w-full rounded-full border-2 border-emerald-600/60 bg-white px-4 py-2 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-300"
                />
              </label>

              {/* Mobile */}
              <label className="block">
                <span className="text-sm font-semibold text-slate-700">
                  Mobile Number <span className="text-rose-600">*</span>
                </span>
                <input
                  name="mobile_number"
                  type="tel"
                  maxLength={10}
                  minLength={10}
                  required
                  inputMode="numeric"
                  placeholder="Enter 10 digit mobile (without +91)"
                  className="mt-2 w-full rounded-full border-2 border-emerald-600/60 bg-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
                />
              </label>

              {/* Email */}
              <label className="block">
                <span className="text-sm font-semibold text-slate-700">
                  Email ID <span className="text-rose-600">*</span>
                </span>
                <input
                  name="email_id"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-full border-2 border-emerald-600/60 bg-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
                />
              </label>

              {/* UAM */}
              <label className="block">
                <span className="text-sm font-semibold text-slate-700">
                  UAM Number <span className="text-rose-600">*</span>
                </span>
                <input
                  name="uam_number"
                  type="text"
                  required
                  placeholder="Enter existing UAM"
                  className="mt-2 w-full rounded-full border-2 border-emerald-600/60 bg-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
                />
              </label>

              {/* State */}
              <label className="block">
                <span className="text-sm font-semibold text-slate-700">
                  State <span className="text-rose-600">*</span>
                </span>
                <select
                  id="office-state"
                  name="office_state"
                  required
                  className="mt-2 w-full rounded-full border-2 border-emerald-600/60 bg-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
                >
                  <option value="">Select state</option>
                  <option>Andhra Pradesh</option>
                  <option>Arunachal Pradesh</option>
                  <option>Assam</option>
                  <option>Bihar</option>
                  <option>Chhattisgarh</option>
                  <option>Chandigarh</option>
                  <option>Delhi</option>
                  <option>Goa</option>
                  <option>Gujarat</option>
                  <option>Haryana</option>
                  <option>Himachal Pradesh</option>
                  <option>Jammu & Kashmir</option>
                  <option>Jharkhand</option>
                  <option>Karnataka</option>
                  <option>Kerala</option>
                  <option>Madhya Pradesh</option>
                  <option>Maharashtra</option>
                  <option>Manipur</option>
                  <option>Meghalaya</option>
                  <option>Mizoram</option>
                  <option>Nagaland</option>
                  <option>Odisha</option>
                  <option>Puducherry</option>
                  <option>Punjab</option>
                  <option>Rajasthan</option>
                  <option>Sikkim</option>
                  <option>Tamil Nadu</option>
                  <option>Telangana</option>
                  <option>Tripura</option>
                  <option>Uttar Pradesh</option>
                  <option>Uttarakhand</option>
                  <option>West Bengal</option>
                </select>
              </label>

              {/* Changes radios */}
              <div>
                <div className="text-sm font-semibold text-slate-700 mb-2">
                  Do you want to make any changes to details of your existing Udyog/Udyam certificate?
                </div>

                <div className="flex items-center gap-6">
                  <label className="inline-flex items-center gap-2">
                    <input
                      type="radio"
                      name="any_changes_in_udyog_aadhaar"
                      value="yes"
                      onChange={() => setShowUpdatedDetails(true)}
                      className="h-4 w-4 text-emerald-600"
                    />
                    <span className="text-sm">Yes</span>
                  </label>

                  <label className="inline-flex items-center gap-2">
                    <input
                      type="radio"
                      name="any_changes_in_udyog_aadhaar"
                      value="no"
                      defaultChecked
                      onChange={() => setShowUpdatedDetails(false)}
                      className="h-4 w-4 text-emerald-600"
                    />
                    <span className="text-sm">No</span>
                  </label>
                </div>
              </div>

              {/* Updated details (toggle) */}
              {showUpdatedDetails && (
                <label className="block">
                  <span className="text-sm font-semibold text-slate-700">
                    Provide details to be updated on certificate
                  </span>
                  <textarea
                    name="updated_details"
                    rows={4}
                    maxLength={400}
                    className="mt-2 w-full rounded-md border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
                  />
                </label>
              )}

              {/* File uploads (optional) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <label className="block">
                  <span className="text-sm text-slate-700 block mb-1">Upload Aadhaar (front)</span>
                  <input name="upload_aadhaar_card_front1" type="file" accept="image/*" className="text-sm" />
                </label>

                <label className="block">
                  <span className="text-sm text-slate-700 block mb-1">Upload MSME certificate (if any)</span>
                  <input name="upload_aadhaar_card_back" type="file" accept="image/*" className="text-sm" />
                </label>
              </div>

              {/* Verification + Terms */}
              <div>
                <label className="block">
                  <span className="text-sm font-semibold text-slate-700">Verification Code *</span>
                  <input
                    name="vercode"
                    type="text"
                    required
                    placeholder="Enter verification code"
                    className="mt-2 w-full rounded-md border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
                  />
                </label>

                <div className="mt-3 flex items-center gap-3">
                  <input type="checkbox" name="terms_of_service" required className="h-4 w-4" />
                  <label className="text-sm">
                    I agree to the <a href="/terms-of-service" className="text-amber-600 underline">Terms of Service</a> <span className="text-xs text-slate-500">[updated]</span>
                  </label>
                </div>
              </div>

              {/* Submit */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-md bg-[#e54f07] hover:bg-[#d64702] text-white font-semibold px-5 py-2 shadow"
                >
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* RIGHT: INSTRUCTIONS PANEL */}
        <aside className="bg-[#fbe6dd] rounded-lg shadow overflow-hidden">
          <div className="bg-[#e54f07] text-white text-sm md:text-base font-semibold uppercase px-6 py-3 rounded-t-lg text-center">
            Read the instructions carefully to fill Udyam Re-registration Consultancy Form
          </div>

          <div className="px-6 py-6 text-sm text-slate-800 space-y-4 leading-relaxed">
            <p><strong>Applicant Name :</strong> Applicant should enter their full name (first name & last).</p>
            <p><strong>Mobile Number :</strong> Enter correct mobile number, please don't enter +91.</p>
            <p><strong>Email ID :</strong> Fill correct e-mail ID as certificate & acknowledgement will be sent to registered mail ID.</p>
            <p><strong>UAM Number :</strong> Provide applicant's UAM exactly as on Udyam certificate.</p>
            <p><strong>State :</strong> Enter the correct state where you are located.</p>
            <p><strong>Make Changes :</strong> Select Yes/No to indicate if you want to update existing certificate details.</p>
            <p><strong>Verification Code :</strong> Input the verification code from image into the field.</p>
            <p><strong>Terms & Conditions :</strong> Mark checkbox to agree to our terms.</p>

            <div className="text-xs text-slate-500">
              Note: After payment (if applicable) you may need to submit documents (Aadhaar / MSME certificate).
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
