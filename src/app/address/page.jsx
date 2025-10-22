"use client";
import React, { useState } from "react";
import { FiEdit2 } from "react-icons/fi";

const MyAccount = () => {
    const [isEditing, setIsEditing] = useState(false);

    const toggleEdit = () => setIsEditing(!isEditing);

    return (
        <div className=" max-w-7xl top-52 absolute min-h-screen">

            <h1 className="page-title text-center">My Account</h1>
            {/* Address Section */}
            <section className="address-section">

                <div>
                    <div className="address-box">
                        <div className="address-header">
                            <h2>Billing address</h2>
                            <FiEdit2 onClick={toggleEdit} className="edit-icon" />
                        </div>
                        <p className="address-text">
                            You have not set up this type of address yet.
                        </p>
                    </div>
                    {!isEditing ? (
                        <p>You have not set up this type of address yet.</p>
                    ) : (
                        <form className="space-y-4">
                            <div className="flex gap-4">
                                <div className="flex-1">
                                    <label className=" mb-1">First Name *</label>
                                    <input type="text" className="w-full border p-2 rounded" required />
                                </div>
                                <div className="flex-1">
                                    <label className="block mb-1">Last Name *</label>
                                    <input type="text" className="w-full border p-2 rounded" required />
                                </div>
                            </div>

                            <div>
                                <label className="block mb-1">Company Name (optional)</label>
                                <input type="text" className="w-full border p-2 rounded" />
                            </div>

                            <div>
                                <label className="block mb-1">Country / Region *</label>
                                <select className="w-full border p-2 rounded" required>
                                    <option value="">Select a country / region…</option>
                                    <option value="usa">United States</option>
                                    <option value="uk">United Kingdom</option>
                                    <option value="india">India</option>
                                </select>
                            </div>

                            <div>
                                <label className="block mb-1">Street Address *</label>
                                <input
                                    type="text"
                                    placeholder="House number and street name"
                                    className="w-full border p-2 rounded mb-2"
                                    required
                                />
                                <input
                                    type="text"
                                    placeholder="Apartment, suite, unit, etc. (optional)"
                                    className="w-full border p-2 rounded"
                                />
                            </div>

                            <div className="flex gap-4">
                                <div className="flex-1">
                                    <label className="block mb-1">Town / City *</label>
                                    <input type="text" className="w-full border p-2 rounded" required />
                                </div>
                                <div className="flex-1">
                                    <label className="block mb-1">District *</label>
                                    <select className="w-full border p-2 rounded" required>
                                        <option value="">Select an option…</option>
                                        <option value="district1">District 1</option>
                                        <option value="district2">District 2</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block mb-1">Postcode / ZIP (optional)</label>
                                <input type="text" className="w-full border p-2 rounded" />
                            </div>

                            <div className="flex gap-4">
                                <div className="flex-1">
                                    <label className="block mb-1">Phone *</label>
                                    <input type="tel" className="w-full border p-2 rounded" required />
                                </div>
                                <div className="flex-1">
                                    <label className="block mb-1">Email Address *</label>
                                    <input type="email" className="w-full border p-2 rounded" required />
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                            >
                                Save Address
                            </button>
                        </form>
                    )}
                </div>

                <div className="address-box">
                    <div className="address-header">
                        <h2>Shipping address</h2>
                        <FiEdit2 className="edit-icon" />
                    </div>
                    <p className="address-text">
                        You have not set up this type of address yet.
                    </p>
                </div>
            </section>
        </div>
    );
};

export default MyAccount;
