"use client";

import React, { useState } from "react";

const TestParametersModal = ({ parameters, setParameters, onClose }) => {
  const [form, setForm] = useState({
    name: "",
    min: "",
    max: "",
    unit: "",
    cost: "",
    discount: "",
  });

  const addParameter = () => {
    if (!form.name) return;

    setParameters([...parameters, form]);
    setForm({
      name: "",
      min: "",
      max: "",
      unit: "",
      cost: "",
      discount: "",
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-[9999] p-4 ">
      <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full overflow-hidden h-[500px] overflow-y-scroll">

        {/* Header */}
        <div className="bg-gradient-to-r from-teal-500 to-teal-600 text-white p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold">Add Test Parameter</h2>
          <button
            onClick={onClose}
            className="p-2 px-3 hover:bg-white/20 rounded-lg transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6 ">

          {/* Parameter Info */}
          <section>
            <h3 className="text-lg font-semibold text-slate-700 mb-4">
              Parameter Information
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              <div className="md:col-span-2">
                <label className="text-sm text-gray-600 mb-1 block">
                  Parameter Name
                </label>
                <input
                  className="input w-full"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="text-sm text-gray-600 mb-1 block">
                  Min Value
                </label>
                <input
                  className="input w-full"
                  value={form.min}
                  onChange={(e) =>
                    setForm({ ...form, min: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="text-sm text-gray-600 mb-1 block">
                  Max Value
                </label>
                <input
                  className="input w-full"
                  value={form.max}
                  onChange={(e) =>
                    setForm({ ...form, max: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="text-sm text-gray-600 mb-1 block">
                  Unit
                </label>
                <input
                  className="input w-full"
                  value={form.unit}
                  onChange={(e) =>
                    setForm({ ...form, unit: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="text-sm text-gray-600 mb-1 block">
                  Cost
                </label>
                <input
                  type="number"
                  className="input w-full"
                  value={form.cost}
                  onChange={(e) =>
                    setForm({ ...form, cost: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="text-sm text-gray-600 mb-1 block">
                  Discount
                </label>
                <input
                  type="number"
                  className="input w-full"
                  value={form.discount}
                  onChange={(e) =>
                    setForm({ ...form, discount: e.target.value })
                  }
                />
              </div>

            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 border-t border-gray-300 p-4">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded-md border-gray-300 text-gray-500"
          >
            Cancel
          </button>
          <button
            onClick={addParameter}
            className="px-5 py-2 bg-teal-600 text-white rounded-md"
          >
            Add Parameter
          </button>
        </div>
      </div>

      {/* Shared styles (same as TestModal) */}
      <style>{`
        .input {
          height: 40px;
          border: 1px solid #e5e7eb;
          border-radius: 6px;
          padding: 0 10px;
          font-size: 14px;
        }
      `}</style>
    </div>
  );
};

export default TestParametersModal;
