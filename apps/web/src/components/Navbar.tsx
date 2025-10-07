import React, { useState } from 'react';
import Logo from '../assets/Logo.png';
import { Link } from 'react-router-dom';

type NavItem = {
  label: string;
  dropdown?: { label: string; href?: string }[];
  href?: string;
};

const navItems: NavItem[] = [
  {
    label: 'Features',
    dropdown: [
      { label: 'Expense Tracking', href: '/features/expense-tracking' },
      { label: 'Budget Analysis', href: '/features/budget-analysis' },
      { label: 'AI Insights', href: '/features/ai-insights' },
      { label: 'Receipt Scanner', href: '/features/receipt-scanner' },
      { label: 'Shared Wallets', href: '/features/shared-wallets' },
    ],
  },
  {
    label: 'Pricing',
    dropdown: [
      { label: 'Free Plan', href: '/pricing/free' },
      { label: 'Pro Plan', href: '/pricing/pro' },
      { label: 'Enterprise Plan', href: '/pricing/enterprise' },
    ],
  },
  {
    label: 'Demo',
    dropdown: [
      { label: 'Live Demo', href: '/demo/live' },
      { label: 'Product Walkthrough', href: '/demo/walkthrough' },
    ],
  },
  {
    label: 'Docs',
    dropdown: [
      { label: 'API Documentation', href: '/docs/api' },
      { label: 'Integration Guides', href: '/docs/integration' },
      { label: 'FAQ', href: '/docs/faq' },
    ],
  },
  {
    label: 'Account',
    dropdown: [
      { label: 'Sign In', href: '/account/signin' },
      { label: 'Sign Up', href: '/account/signup' },
    ],
  },
];

const Navbar = () => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto flex items-center">
        <div className="text-2xl font-bold text-blue-600 cursor-pointer">
          <a href="/">
            <img height={100} width={150} src={Logo} alt="Budgufy Logo - B" />
          </a>
        </div>

        <ul className="flex space-x-6">
          {navItems.map((item) => (
            <li
              key={item.label}
              className="relative"
              onMouseEnter={() => setOpenDropdown(item.label)}
              // onMouseLeave={() => setOpenDropdown(null)}
              onMouseDownCapture={() => setOpenDropdown(null)}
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
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 9l-7 7-7-7"
                    ></path>
                  </svg>
                )}
              </button>

              {item.dropdown && openDropdown === item.label && (
                <ul className="absolute top-full left-0 mt-2 w-48 bg-white border rounded-md shadow-lg z-10">
                  {item.dropdown.map((subItem) => (
                    <li
                      key={subItem.label}
                      className="px-4 py-2 hover:bg-blue-100 cursor-pointer"
                      onClick={() => setOpenDropdown(null)}
                    >
                      {subItem.href ? (
                        <Link to={subItem.href}>{subItem.label}</Link>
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
