"use client";

import React, { useState, useEffect } from "react";
import { Plus, Edit, Trash2, CheckCircle, AlertTriangle } from "lucide-react";
import PurchasesModal from "../../components/purchases/PurchasesModal";
import EditPurchaseModal from "../../components/purchases/EditPurchaseModal";
import { apiRequest } from "@/app/authservice/api";

const PurchasesPage = () => {
  const [openModal, setOpenModal] = useState(false);
  const [editingPurchase, setEditingPurchase] = useState(null);
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(false);

  // Success / Error modal state
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Fetch all purchases
  const fetchPurchases = async () => {
    setLoading(true);
    try {
      const response = await apiRequest("/purchases", "GET");
      setPurchases(response?.data || []);
    } catch (error) {
      console.error("Failed to fetch purchases:", error);
      setErrorMessage("Failed to fetch purchases");
      setShowError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPurchases();
  }, []);

  const handleEdit = (purchase) => {
    setEditingPurchase(purchase);
    setOpenModal(true);
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this purchase?")) return;

    try {
      await apiRequest(`/purchases/${id}`, "DELETE");
      setPurchases((prev) => prev.filter((p) => p._id !== id));
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2000); // Auto hide success modal
    } catch (error) {
      console.error("Failed to delete purchase:", error);
      setErrorMessage("Failed to delete purchase");
      setShowError(true);
    }
  };

  return (
    <main className="p-4 space-y-4">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-2">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Purchases</h1>
          <p className="text-slate-600 text-sm mt-1">
            Manage purchase orders and goods received
          </p>
        </div>

        <button
          onClick={() => {
            setEditingPurchase(null);
            setOpenModal(true);
          }}
          className="inline-flex items-center gap-1 h-8 px-3 rounded-md text-sm font-medium 
                     bg-gradient-to-r from-teal-500 to-teal-600 
                     hover:from-teal-600 hover:to-teal-700 
                     text-white shadow"
        >
          <Plus className="w-4 h-4" />
          New Purchase
        </button>
      </div>

      {/* Purchases Table */}
      {loading ? (
        <p className="text-center text-slate-500 text-sm">Loading purchases...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border text-sm">
            <thead className="bg-teal-600 text-white text-xs">
              <tr>
                <th className="px-1 py-1">#</th>
                <th className="px-1 py-1">Supplier</th>
                <th className="px-1 py-1">Date</th>
                <th className="px-1 py-1">Invoice</th>
                <th className="px-1 py-1">Items</th>
                <th className="px-1 py-1">Amount</th>
                <th className="px-1 py-1">Payment</th>
                <th className="px-1 py-1">Status</th>
                <th className="px-1 py-1">Action</th>
              </tr>
            </thead>
            <tbody>
              {purchases.length === 0 ? (
                <tr>
                  <td colSpan="9" className="text-center py-2 text-gray-500 text-sm">
                    No purchases found
                  </td>
                </tr>
              ) : (
                purchases.map((p, idx) => (
                  <tr
                    key={p._id || idx}
                    className="border-b text-center hover:bg-gray-50 text-xs lineclimp-1"
                  >
                    <td className="px-2 py-1">{idx + 1}</td>
                    <td className="px-2 py-1">{p.supplier}</td>
                    <td className="px-2 py-1">
                      {p.purchaseDate
                        ? new Date(p.purchaseDate).toLocaleDateString()
                        : "-"}
                    </td>
                    <td className="px-2 py-1">{p.invoiceNumber}</td>
                    <td className="px-2 py-1">{p.products?.length || 0}</td>
                    <td className="px-2 py-1">Rs.{p.totalAmount?.toFixed(2)}</td>
                    <td className="px-2 py-1">Rs.{p.paidAmount?.toFixed(2)}</td>
                    <td className="px-2 py-1">{p.purchaseStatus}</td>
                    <td className="px-2 py-1 flex gap-4 justify-center">
                      <button
                        onClick={() => handleEdit(p)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(p._id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Purchases Modal */}
      {openModal && (
        <EditPurchaseModal
          purchase={editingPurchase}
          onClose={() => {
            setOpenModal(false);
            setEditingPurchase(null);
            fetchPurchases();
          }}
        />
      )}

      {/* -------- Success Modal -------- */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[9999]">
          <div className="bg-white p-6 rounded-xl shadow-xl text-center">
            <CheckCircle className="text-green-600 w-12 h-12 mx-auto mb-2" />
            <h2 className="text-lg font-bold text-green-700">Success</h2>
            <p className="text-gray-600">Purchase deleted successfully</p>
          </div>
        </div>
      )}

      {/* -------- Error Modal -------- */}
      {showError && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[9999]">
          <div className="bg-white p-6 rounded-xl shadow-xl text-center">
            <AlertTriangle className="text-red-600 w-12 h-12 mx-auto mb-2" />
            <h2 className="text-lg font-bold text-red-700">Error</h2>
            <p className="text-gray-600">{errorMessage}</p>
            <button
              onClick={() => setShowError(false)}
              className="mt-4 px-4 py-2 bg-red-600 text-white rounded-md"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </main>
  );
};

export default PurchasesPage;
