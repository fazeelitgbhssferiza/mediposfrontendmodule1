"use client";

import React, { useEffect, useState } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { useRouter } from "next/navigation";

export default function PrintBillPage() {
  const router = useRouter();
  const [cart, setCart] = useState([]);
  const [mounted, setMounted] = useState(false);
  const [discount, setDiscount] = useState(0);

  useEffect(() => {
    setMounted(true);
    const storedCart = localStorage.getItem("printCart");
    if (storedCart) {
      setCart(JSON.parse(storedCart));
    }
  }, []);

  if (!mounted) return null;

  if (!cart || cart.length === 0) {
    return (
      <div className="p-4 bg-white rounded shadow text-center text-gray-500">
        No items to print.
      </div>
    );
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const total = subtotal - discount;

  const handlePrint = () => {
    window.print();
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <div className="p-6">
      {/* Back Button */}
      <div className="mb-4">
        <button
          onClick={handleBack}
          className="bg-teal-600 text-white font-semibold px-4 py-2 rounded shadow hover:bg-teal-700 flex items-center gap-2"
        >
          <FaArrowLeft />
          Back to Cart
        </button>
      </div>

      {/* Invoice Container */}
      <div className="invoice-container bg-white rounded-xl shadow-lg w-full mx-auto p-6">
        {/* Header */}
        <div className="text-center mb-4">
          <h2 className="text-2xl font-bold text-black">Invoice</h2>
          <p className="text-sm text-gray-500">{new Date().toLocaleString()}</p>
        </div>

        {/* Table */}
        <table className="w-full text-left border-collapse border">
          <thead>
            <tr className="bg-teal-500 text-black">
              <th className="p-2 border">#</th>
              <th className="p-2 border">Product</th>
              <th className="p-2 border">Qty</th>
              <th className="p-2 border">Price</th>
              <th className="p-2 border">Total</th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item, idx) => (
              <tr key={item._id || item.id || idx} className="even:bg-gray-50">
                <td className="p-2 border">{idx + 1}</td>
                <td className="p-2 border">{item.name}</td>
                <td className="p-2 border">{item.qty}</td>
                <td className="p-2 border">Rs.{item.price.toFixed(2)}</td>
                <td className="p-2 border font-bold text-black">
                  Rs.{(item.price * item.qty).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Totals */}
        <div className="mt-4 space-y-2">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>Rs.{subtotal.toFixed(2)}</span>
          </div>

          {/* Discount Input */}
          <div className="flex justify-between items-center gap-2">
            <span>Discount</span>
            <input
              type="number"
              min="0"
              value={discount}
              onChange={(e) => setDiscount(Number(e.target.value))}
              className="border px-2 py-1 rounded w-24 text-right discount-input"
            />
          </div>

          <div className="flex justify-between font-bold text-black text-lg border-t pt-2 mt-2">
            <span>Total</span>
            <span>Rs.{total.toFixed(2)}</span>
          </div>
        </div>

        {/* Print Button */}
        <div className="text-center mt-4">
          <button
            onClick={handlePrint}
            className="bg-teal-600 text-white px-6 py-2 rounded shadow hover:opacity-90 font-semibold"
          >
            Print
          </button>
        </div>

        <div className="text-center mt-2 text-sm text-gray-500">
          Thank you for your purchase!
        </div>
      </div>

      {/* Print CSS */}
      <style jsx global>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .invoice-container,
          .invoice-container * {
            visibility: visible;
          }
          .invoice-container {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }

          /* Remove border of discount input on print */
          .discount-input {
            border: none !important;
            box-shadow: none !important;
            background: transparent !important;
            padding: 0 !important;
            text-align: right;
          }
        }
      `}</style>
    </div>
  );
}
