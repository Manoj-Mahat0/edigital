import React from "react";

export default function ReRegistrationCTA({ latest }) {
  return (
    <aside className="space-y-6">
      {/* Top card (overview) */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold mb-3">Udyam re-registration :</h2>
        <p className="text-sm text-slate-700 leading-relaxed">
          <a className="text-amber-600 underline" href="/re-registration">
            Udyam re-registration
          </a>{" "}
          refers to the process of updating and renewing the Udyam Registration
          for Micro, Small and Medium Enterprises (MSMEs) in India. The Udyam
          portal simplifies registration and lets businesses continue to avail
          benefits and incentives.
        </p>
      </div>

      {/* Why (benefits) card */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold mb-3">Why re-register?</h3>
        <ul className="space-y-3 text-sm text-slate-700">
          <li>
            <strong>Accurate Classification:</strong> ensures businesses are
            correctly classified as their investment/turnover changes.
          </li>
          <li>
            <strong>Support & Schemes:</strong> keeps access to subsidies,
            preferential procurement, and scheme eligibility.
          </li>
          <li>
            <strong>Database Updates:</strong> maintains current MSME records
            for policy & research.
          </li>
          <li>
            <strong>Credibility:</strong> enhances trust with customers,
            suppliers, and partners.
          </li>
        </ul>
      </div>

      {/* Process / steps card */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold mb-3">Re-registration process</h3>

        <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-700">
          <li>Visit the Udyam Registration portal.</li>
          <li>Fill the re-registration application form (UAM required).</li>
          <li>Double-check details & submit.</li>
          <li>Our executive may contact you for any clarifications.</li>
          <li>Receive certificate on registered email (usually 2–3 working hours).</li>
        </ol>
      </div>

      {/* Latest submitted preview CTA */}
      <div className="bg-amber-50 ring-1 ring-amber-200 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-sm font-semibold">Latest submission</h4>
            <p className="text-xs text-slate-600">
              {latest
                ? `Name: ${latest.applicant_name ?? "—"}, UAM: ${latest.uam_number ?? "—"}`
                : "You haven't submitted anything yet."}
            </p>
          </div>

          <button
            type="button"
            className="bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold px-3 py-2 rounded-md shadow"
          >
            Contact Us
          </button>
        </div>
      </div>

      {/* SOP banner */}
      <div className="rounded-lg overflow-hidden">
        <div className="bg-amber-600 text-white text-center py-3 font-semibold">
          UDYAM REGISTRATION PROCEDURE - FAST AND EASY..!!
        </div>
        <div className="bg-amber-50 p-4">
          {/* If you have a local image path, use next <img> src. Keep responsive. */}
          <img
            src="/assets/img/re-registration.png"
            alt="udyam steps"
            className="w-full object-cover rounded-md shadow-sm"
          />
        </div>
      </div>
    </aside>
  );
}
