import { join } from 'path';

/** @type {import('tailwindcss').Config} */
export const content = [
  join(__dirname, './index.html'),
  join(__dirname, './src/**/*.{js,ts,jsx,tsx}'),
  join(__dirname, '../../libs/**/*.{js,ts,jsx,tsx}'),
];
export const theme = {
  extend: {},
};
export const plugins = [];
