import React, { useState } from 'react';

type NavItem = {
  label: string;
  dropdown?: { label: string; href?: string }[];
  href?: string;
};

const navItems: NavItem[] = [
  {
    label: 'Features',
    dropdown: [
      { label: 'Expense Tracking' },
      { label: 'Budget Analysis' },
      { label: 'AI Insights' },
      { label: 'Receipt Scanner' },
      { label: 'Shared Wallets' },
    ],
  },
  {
    label: 'Pricing',
    dropdown: [
      { label: 'Free Plan' },
      { label: 'Pro Plan' },
      { label: 'Enterprise Plan' },
    ],
  },
  {
    label: 'Demo',
    dropdown: [{ label: 'Live Demo' }, { label: 'Product Walkthrough' }],
  },
  {
    label: 'Docs',
    dropdown: [
      { label: 'API Documentation' },
      { label: 'Integration Guides' },
      { label: 'FAQ' },
    ],
  },
  {
    label: 'Account',
    dropdown: [{ label: 'Sign In' }, { label: 'Sign Up' }],
  },
];

const Navbar = () => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-blue-600 cursor-pointer">
          Budgify
        </div>

        <ul className="flex space-x-6">
          {navItems.map((item) => (
            <li
              key={item.label}
              className="relative"
              onMouseEnter={() => setOpenDropdown(item.label)}
              // onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 focus:outline-none"
                type="button"
              >
                <span>{item.label}</span>
                {item.dropdown && (
                  <svg
                    className="w-4 h-4 mt-1"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"></path>
                  </svg>
                )}
              </button>

              {item.dropdown && openDropdown === item.label && (
                <ul className="absolute top-full left-0 mt-2 w-48 bg-white border rounded-md shadow-lg z-10">
                  {item.dropdown.map((subItem) => (
                    <li
                      key={subItem.label}
                      className="px-4 py-2 hover:bg-blue-100 cursor-pointer"
                    >
                      {subItem.href ? (
                        <a href={subItem.href}>{subItem.label}</a>
                      ) : (
                        <span>{subItem.label}</span>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
