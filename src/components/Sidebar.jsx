import Link from "next/link";
import React from "react";
import { FiEdit2 } from "react-icons/fi";

export default function Sidebar() {
  return (
    <div className=" bg-white">
      {/* Top Alert */}
      <div className="top-alert">
        Sale items are not eligible for exchange or return. Orders may be cancelled in case of stock shortage. Delivery might take a bit longer than normal. We appreciate your understanding.
      </div>

      {/* Header */}
      <header className="header-container">
        <div className="logo">INFINITY <span className="text-xs text-gray-600">Mega Mall</span></div>
        <div className="search-section">
          <input
            type="text"
            placeholder="Search for items"
            className="search-input"
          />
          <button className="search-btn">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 100-15 7.5 7.5 0 000 15z" />
            </svg>
          </button>
        </div>
      </header>

      {/* Navbar */}
      <nav className="nav-bar">
        <ul className="nav-list">
          <li>New Arrival: Fall Edition</li>
          <li>Men</li>
          <li>Men’s Ethnic</li>
          <li>Women</li>
          <li>Juniors</li>
          <li>Accessories</li>
          <li>Beauty & Cosmetics</li>
          <li>iNFINITY HOME</li>
          <li>SALE FLAT 50%</li>
          <li>WINTER YEAR-ROUND</li>
        </ul>
      </nav>

      {/* Breadcrumb */}
      <div className="breadcrumb">Home &gt; My Account</div>

      {/* Main Section */}
      <main className="main-container">

        {/* Sidebar */}
        <aside className="sidebar">
          <ul className="sidebar-menu">
            <li className="sidebar-item">Dashboard</li>
            <li className="sidebar-item">Orders</li>
            <li className="sidebar-item">Downloads</li>
            <Link href='address' className="sidebar-item active">Addresses</Link>
            <li className="sidebar-item">Account details</li>
            <li className="sidebar-item">Log out</li>
          </ul>
        </aside>


      </main>
    </div>
  );
}
