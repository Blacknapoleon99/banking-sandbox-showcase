'use client';

import { Bell, FileText, Mail, Gift, User, PiggyBank, Target, Calendar, Phone } from 'lucide-react';

const activityItems = [
    { icon: Bell, label: 'Alerts', href: '#', badge: 2 },
    { icon: FileText, label: 'Pay Bills', href: '#', badge: 1 },
    { icon: Mail, label: 'Inbox', href: '#', badge: null },
    { icon: Gift, label: 'Special Offers & Deals', href: '#', badge: null },
    { icon: User, label: 'Open an Account', href: '#', badge: null },
    { icon: PiggyBank, label: 'Spending & Budgeting', href: '#', badge: null },
    { icon: Target, label: 'Goals', href: '#', badge: null },
    { icon: Calendar, label: 'Schedule an Appointment', href: '#', badge: null },
    { icon: Phone, label: 'Find us', href: '#', badge: null },
];

export function ActivityCenter() {
    return (
        <div className="bg-white border rounded">
            <div className="border-b px-4 py-3">
                <h3 className="font-bold text-gray-800">Activity Center</h3>
            </div>
            <div className="grid grid-cols-3 gap-0">
                {activityItems.slice(0, 6).map((item, index) => (
                    <a
                        key={index}
                        href={item.href}
                        className="relative flex flex-col items-center justify-center p-4 hover:bg-gray-50 border-b border-r transition text-center"
                    >
                        {item.badge && (
                            <span className="absolute top-2 right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                                {item.badge}
                            </span>
                        )}
                        <item.icon className="w-6 h-6 text-[#E31837] mb-2" />
                        <span className="text-xs text-gray-700 leading-tight">{item.label}</span>
                    </a>
                ))}
            </div>
            {/* Salesforce/LifeSafe Banner */}
            <div className="p-3 bg-[#004685] text-white text-center">
                <div className="flex items-center justify-center gap-2">
                    <Target className="w-4 h-4" />
                    <span className="text-xs font-medium">LifeSafe+</span>
                </div>
            </div>
            {/* Bottom links */}
            <div className="flex border-t">
                <a href="#" className="flex-1 flex items-center justify-center gap-2 p-3 text-xs text-gray-600 hover:bg-gray-50 border-r">
                    <Calendar className="w-4 h-4 text-[#004685]" />
                    Schedule an Appointment
                </a>
                <a href="#" className="flex-1 flex items-center justify-center gap-2 p-3 text-xs text-gray-600 hover:bg-gray-50">
                    <Phone className="w-4 h-4 text-[#004685]" />
                    Find us
                </a>
            </div>
        </div>
    );
}
