"use client";

import React, { useState, useEffect } from "react";

const TestModal = ({ onClose, onSave, editData, parameters = [] }) => {
  const [form, setForm] = useState({
    patientId: "",
    patientName: "",
    age: "",
    sex: "",
    doctor: "",
    testName: "",
    testType: "Blood Test",
    date: "",
    time: "",
    fee: "",
    paymentStatus: "Pending",
    status: "Pending",
    parameters: [{ name: "", min: "", max: "", result: "", unit: "" }],
    notes: "",
  });

  useEffect(() => {
    if (editData) setForm(editData);
  }, [editData]);

  const handleChange = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  const handleParamChange = (index, key, value) => {
    const updated = [...form.parameters];
    updated[index][key] = value;
    setForm({ ...form, parameters: updated });
  };

  const addParameter = () => {
    setForm({
      ...form,
      parameters: [...form.parameters, { name: "", min: "", max: "", result: "", unit: "" }],
    });
  };

  const removeParameter = (index) => {
    const updated = form.parameters.filter((_, i) => i !== index);
    setForm({ ...form, parameters: updated });
  };

  const handleSubmit = () => {
    onSave({ ...form, fee: Number(form.fee) });
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-[9999] p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl max-h-[90vh] overflow-y-auto">

        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-teal-500 to-teal-600 text-white p-6 rounded-t-2xl flex justify-between">
          <h2 className="text-2xl font-bold">
            {editData ? "Update Lab Test Report" : "New Lab Test Report"}
          </h2>
          <button onClick={onClose} className="p-2 px-3 hover:bg-white/20 rounded-lg transition-colors">✕</button>
        </div>

        <form className="p-6 space-y-8" onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>

          {/* Patient Info */}
          <section>
            <h3 className="text-lg font-semibold text-slate-700 mb-4">Patient Information</h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">


              <div>
                <label className="text-sm text-gray-600 mb-1 block">Patient Name</label>
                <input className="input" value={form.patientName} onChange={(e) => handleChange("patientName", e.target.value)} />
              </div>

              <div>
                <label className="text-sm text-gray-600 mb-1 block">Age</label>
                <input className="input" value={form.age} onChange={(e) => handleChange("age", e.target.value)} />
              </div>

              <div>
                <label className="text-sm text-gray-600 mb-1 block">Sex</label>
                <select className="input" value={form.sex} onChange={(e) => handleChange("sex", e.target.value)}>
                  <option value="">Select</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="text-sm text-gray-600 mb-1 block">Test Date</label>
                <input type="date" className="input" value={form.date} onChange={(e) => handleChange("date", e.target.value)} />
              </div>

              <div>
                <label className="text-sm text-gray-600 mb-1 block">Test Time</label>
                <input type="time" className="input" value={form.time} onChange={(e) => handleChange("time", e.target.value)} />
              </div>

            </div>
          </section>

          {/* Test Info */}
          <section>
            <h3 className="text-lg font-semibold text-slate-700 mb-4">Test Information</h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

              <div>
                <label className="text-sm text-gray-600 mb-1 block">Test Name</label>
                <input className="input" value={form.testName} onChange={(e) => handleChange("testName", e.target.value)} />
              </div>

              <div>
                <label className="text-sm text-gray-600 mb-1 block">Test Type</label>
                <select className="input" value={form.testType} onChange={(e) => handleChange("testType", e.target.value)}>
                  <option>Blood Test</option>
                  <option>Urine Test</option>
                  <option>X-Ray</option>
                  <option>Ultrasound</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="text-sm text-gray-600 mb-1 block">Test Fee</label>
                <input type="number" className="input" value={form.fee} onChange={(e) => handleChange("fee", e.target.value)} />
              </div>

            </div>
          </section>

          {/* Parameters */}
          <section>
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-lg font-semibold text-slate-700">Test Parameters</h3>
              <button type="button" onClick={addParameter} className="px-4 py-2 bg-teal-500 text-white rounded-md">
                + Add Parameter
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-gray-200">
                <thead className="bg-slate-100 text-gray-500">
                  <tr>
                    <th className="p-2 border">Parameter</th>
                    <th className="p-2 border">Min</th>
                    <th className="p-2 border">Max</th>
                    <th className="p-2 border">Result</th>
                    <th className="p-2 border">Unit</th>
                    <th className="p-2 border">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {form.parameters.map((p, i) => (
                    <tr key={i} className="text-center">
                      <td>
                        <select
                          className="table-input"
                          value={p.name}
                          onChange={(e) => {
                            const selected = parameters.find(param => param.name === e.target.value);
                            handleParamChange(i, "name", selected.name);
                            handleParamChange(i, "min", selected.min);
                            handleParamChange(i, "max", selected.max);
                            handleParamChange(i, "unit", selected.unit);
                          }}
                        >
                          <option value="">Select</option>
                          {parameters.map((param, idx) => (
                            <option key={idx} value={param.name}>
                              {param.name}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td><input className="table-input text-center" value={p.min} disabled /></td>
                      <td><input className="table-input text-center" value={p.max} disabled /></td>
                      <td><input className="table-input text-center" value={p.result} onChange={(e) => handleParamChange(i, "result", e.target.value)} /></td>
                      <td><input className="table-input text-center" value={p.unit} disabled /></td>
                      <td className="text-center">
                        {form.parameters.length > 1 && (
                          <button type="button" onClick={() => removeParameter(i)} className="text-red-500">✕</button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Notes */}
          <div>
            <label className="text-sm text-gray-600 mb-1 block">Additional Notes</label>
            <textarea rows={3} className="input w-full" value={form.notes} onChange={(e) => handleChange("notes", e.target.value)} />
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 border-t pt-4">
            <button onClick={onClose} className="px-4 py-2 border rounded-md">Cancel</button>
            <button className="px-5 py-2 bg-teal-600 text-white rounded-md">Save Report</button>
          </div>

        </form>
      </div>

      <style>{`
        .input {
          height: 40px;
          border: 1px solid #e5e7eb;
          border-radius: 6px;
          padding: 0 10px;
          font-size: 14px;
        }
        .table-input {
          width: 100%;
          padding: 6px;
          border: 1px solid #e5e7eb;
          border-radius: 4px;
          font-size: 13px;
        }
      `}</style>
    </div>
  );
};

export default TestModal;
