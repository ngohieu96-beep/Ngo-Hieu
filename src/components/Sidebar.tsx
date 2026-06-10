/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  LayoutDashboard, 
  ClipboardCheck, 
  FileText, 
  Gavel, 
  BarChart3, 
  Settings 
} from 'lucide-react';
import { SystemConfig } from '../data';

interface SidebarProps {
  activeScreen: string;
  setActiveScreen: (screen: string) => void;
  config: SystemConfig;
}

export default function Sidebar({ activeScreen, setActiveScreen, config }: SidebarProps) {
  // Navigation items mapping
  const navItems = [
    { id: 'overview', label: 'Tổng quan', icon: LayoutDashboard },
    { id: 'check', label: 'Kiểm tra', icon: ClipboardCheck },
    { id: 'document', label: 'Biên bản', icon: FileText },
    { id: 'sanction', label: 'Xử phạt', icon: Gavel },
    { id: 'report', label: 'Báo cáo', icon: BarChart3 },
    { id: 'settings', label: 'Cài đặt', icon: Settings }
  ];

  return (
    <aside className="fixed left-0 top-0 h-full w-[280px] bg-slate-900 border-r border-slate-800 flex flex-col p-8 z-30 text-white">
      {/* Brand Header */}
      <div className="mb-10">
        <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
          <span className="p-1 bg-red-600 rounded">
            <Gavel className="w-5 h-5 text-white" />
          </span>
          Hệ thống Quản lý
        </h1>
        <p className="text-xs text-slate-400 font-medium tracking-wide mt-1">Kiểm tra &amp; Xử phạt hành chính</p>
      </div>

      {/* Navigation Options */}
      <nav className="flex-1 flex flex-col gap-1.5">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = activeScreen === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveScreen(item.id)}
              className={`flex items-center gap-3.5 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 text-left w-full group relative ${
                isActive
                  ? 'bg-red-700 text-white shadow-md font-semibold'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {/* Highlight bar for active item */}
              {isActive && (
                <div className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-red-400 rounded-r" />
              )}
              <IconComponent 
                className={`w-[18px] h-[18px] transition-transform group-hover:scale-105 ${
                  isActive ? 'text-red-200' : 'text-slate-400 group-hover:text-white'
                }`} 
              />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* User Information Profile */}
      <div className="mt-auto flex items-center gap-3.5 pt-6 border-t border-slate-800">
        <div className="relative">
          <img
            alt="Captain Officer Profile"
            className="w-10 h-10 rounded-full object-cover border border-slate-700"
            referrerPolicy="no-referrer"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAnpT1I8RwEOwEWlWOD010yv1TSZkYPI3_uRDo6rrau9Vom1J-1937VKiOyX00M6EZbIXopA6u4tSoC4Bf3iQ-1Qizi1PA4g7sVC4UsnNw_HPO-p8V2py6OK_koueToKGmO-yaeHO1v_twY7At1QpC4Tw9ySLz7XZpyR3dLl4twvz0FZdZozhbSDI7XCBRC7qXat7GX6LZYBMwn6fB2-u3e4b4rSA7pxsX48yBh7xHQhQIrAsQwjrOTbe5u-qdCGYMUPrL9rYIDh_I"
          />
          <div className="absolute right-0 bottom-0 w-2.5 h-2.5 bg-green-500 rounded-full border border-slate-900" />
        </div>
        <div className="overflow-hidden">
          <p className="text-xs font-semibold text-slate-100 truncate">
            {config.officerRank} {config.officerName}
          </p>
          <p className="text-[10px] text-slate-400 font-medium truncate">Cán bộ quản lý</p>
        </div>
      </div>
    </aside>
  );
}
