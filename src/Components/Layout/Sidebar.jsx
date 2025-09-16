import React from "react";
import {
  FaTachometerAlt,
  FaUserGraduate,
  FaUsers,
  FaCalendarAlt,
  FaBriefcase,
  FaChartBar,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-blue-600 text-white flex flex-col h-screen">
      {/* Logo */}
      <div className="p-4 text-2xl font-bold border-b border-blue-500">
        UNIVERSITY
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        <SidebarItem to="/" icon={<FaTachometerAlt />} text="Dashboard" />
        <SidebarItem to="/students" icon={<FaUserGraduate />} text="Students" />
        <SidebarItem to="/alumni" icon={<FaUsers />} text="Alumni" />
        <SidebarItem to="/events" icon={<FaCalendarAlt />} text="Events" />
        <SidebarItem to="/jobs" icon={<FaBriefcase />} text="Jobs & Internships" />
        <SidebarItem to="/analytics" icon={<FaChartBar />} text="Analytics" />
        <SidebarItem to="/settings" icon={<FaCog />} text="Settings" />
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-blue-500">
        <SidebarItem to="/logout" icon={<FaSignOutAlt />} text="Logout" />
      </div>
    </aside>
  );
}

function SidebarItem({ to, icon, text }) {
  return (
    <Link
      to={to}
      className="flex items-center space-x-3 cursor-pointer hover:bg-blue-700 rounded-md p-2"
    >
      <span className="text-lg">{icon}</span>
      <span>{text}</span>
    </Link>
  );
}
