// Describes every editable part of the storefront. The admin pages are built
// from this list, so adding a field here is enough to make it editable.
//
// Field types: text, textarea, number, image, checkbox, select, date,
// datetime, lines (one entry per line, stored as an array), url.
// "{currency}" in a label is replaced with the store's currency code.

import { CURRENCIES, formatMoney } from '../lib/money'

export const SECTIONS = [
  {
    key: 'rooms',
    label: 'Hero Slider',
    help: 'Room photos in the slider at the top of the home page.',
    title: (i) => i.name,
    subtitle: (i) => `${Number(i.items || 0).toLocaleString()}+ items`,
    image: 'image',
    fields: [
      { name: 'image', label: 'Room photo', type: 'image', hint: 'Tall (portrait) photos look best.' },
      { name: 'name', label: 'Room name', type: 'text', required: true },
      { name: 'items', label: 'Number of items', type: 'number' },
    ],
  },
  {
    key: 'categories',
    label: 'Categories',
    help: 'Big category cards under the hero (Chairs, Sofa, Lighting…). The first one is shown larger.',
    title: (i) => i.name,
    subtitle: (i) => `${Number(i.items || 0).toLocaleString()}+ items`,
    image: 'image',
    fields: [
      { name: 'image', label: 'Product photo', type: 'image', hint: 'A photo on a white or transparent background works best.' },
      { name: 'name', label: 'Category name', type: 'text', required: true },
      { name: 'items', label: 'Number of items', type: 'number' },
      { name: 'subtypes', label: 'Sub-categories', type: 'lines', hint: 'One per line.' },
      { name: 'description', label: 'Short description', type: 'textarea', hint: 'Only shown on the first (large) card.' },
    ],
  },
  {
    key: 'products',
    label: 'Products',
    help: 'Every product in the "Our Products Collections" tabs and in "Deals of the Day".',
    title: (i) => i.name,
    subtitle: (i, _n, settings) => `${formatMoney(i.price, settings?.currency)}${i.deal ? ' · Deal of the day' : ''}`,
    image: 'image',
    fields: [
      { name: 'image', label: 'Product photo', type: 'image', hint: 'Square photo on a white or transparent background.' },
      { name: 'name', label: 'Product name', type: 'text', required: true },
      { name: 'category', label: 'Category label', type: 'text', placeholder: 'Chair' },
      { name: 'price', label: 'Price ({currency})', type: 'number', step: '0.01', required: true, half: true },
      { name: 'oldPrice', label: 'Old price ({currency})', type: 'number', step: '0.01', hint: 'Shown crossed out.', half: true },
      { name: 'discount', label: 'Discount badge (%)', type: 'number', half: true },
      { name: 'rating', label: 'Rating (0–5)', type: 'number', step: '0.1', min: 0, max: 5, half: true },
      { name: 'latest', label: 'Show in "Latest Products"', type: 'checkbox' },
      { name: 'bestSeller', label: 'Show in "Best Sellers"', type: 'checkbox' },
      { name: 'featured', label: 'Show in "Featured Products"', type: 'checkbox' },
      { name: 'deal', label: 'Show in "Deals of the Day"', type: 'checkbox' },
      { name: 'saleEndsAt', label: 'Sale countdown ends at', type: 'datetime', hint: 'Optional. Shows a yellow countdown on the product card.' },
      { name: 'description', label: 'Description', type: 'textarea', hint: 'Shown on the Deals of the Day card.' },
    ],
  },
  {
    key: 'works',
    label: 'Our Works',
    help: 'Photo gallery of finished projects. Shown on the home page and on the "Our Works" page with category filters.',
    title: (i) => i.title,
    subtitle: (i) => [i.category || 'No category', i.location].filter(Boolean).join(' · '),
    image: 'image',
    bulk: true,
    fields: [
      { name: 'image', label: 'Photo', type: 'image', required: true },
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'category', label: 'Category', type: 'text', suggest: true, placeholder: 'Living Room', hint: 'Used for the filter buttons. Pick an existing one or type a new one.' },
      { name: 'location', label: 'Location', type: 'text', placeholder: 'Bole, Addis Ababa' },
      { name: 'description', label: 'Description', type: 'textarea' },
    ],
  },
  {
    key: 'promos',
    label: 'Promo Banners',
    help: 'The two banners after Deals of the Day ("Latest Gaming Chairs", "Wood Chair Collection").',
    title: (i) => i.title,
    subtitle: (i) => i.label,
    image: 'image',
    fields: [
      { name: 'image', label: 'Banner photo', type: 'image' },
      { name: 'label', label: 'Small label', type: 'text', placeholder: 'Flat 20% Discount' },
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'text', label: 'Text', type: 'textarea' },
      {
        name: 'style',
        label: 'Colour',
        type: 'select',
        options: [
          ['light', 'Light grey'],
          ['yellow', 'Yellow'],
          ['green', 'Green'],
        ],
      },
      { name: 'link', label: 'Button link', type: 'text', placeholder: '#products' },
    ],
  },
  {
    key: 'features',
    label: 'Features Strip',
    help: 'Small icons under the hero (Free Shipping, Flexible Payment, 24×7 Support).',
    title: (i) => i.title,
    subtitle: (i) => i.text,
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'text', label: 'Text', type: 'text' },
      {
        name: 'icon',
        label: 'Icon',
        type: 'select',
        options: [
          ['truck', 'Delivery truck'],
          ['card', 'Credit card'],
          ['headset', 'Support headset'],
          ['shield', 'Shield / secure'],
          ['gift', 'Gift'],
          ['return', 'Returns'],
        ],
      },
    ],
  },
  {
    key: 'testimonials',
    label: 'Testimonials',
    help: 'Customer reviews in "What Our Clients Say". Their photos also appear in the hero.',
    title: (i) => i.name,
    subtitle: (i) => i.role,
    image: 'avatar',
    round: true,
    fields: [
      { name: 'avatar', label: 'Customer photo', type: 'image', hint: 'Square face photo.' },
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'role', label: 'Job / role', type: 'text' },
      { name: 'rating', label: 'Stars (1–5)', type: 'number', min: 1, max: 5, step: '0.1' },
      { name: 'text', label: 'Review', type: 'textarea', required: true },
    ],
  },
  {
    key: 'blogs',
    label: 'Blog Posts',
    help: 'Articles in "Our Latest News & Blogs".',
    title: (i) => i.title,
    subtitle: (i) => i.date,
    image: 'image',
    fields: [
      { name: 'image', label: 'Cover photo', type: 'image' },
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'date', label: 'Date', type: 'date' },
      { name: 'excerpt', label: 'Short summary', type: 'textarea' },
      { name: 'link', label: 'Link to full article', type: 'text', placeholder: 'https://…' },
    ],
  },
  {
    key: 'instagram',
    label: 'Instagram Photos',
    help: 'Photo row in "Follow Us On Instagram".',
    title: (_i, n) => `Photo ${n + 1}`,
    subtitle: (i) => (i.link && i.link !== '#' ? i.link : 'No link'),
    image: 'image',
    fields: [
      { name: 'image', label: 'Photo', type: 'image', required: true },
      { name: 'link', label: 'Instagram post link', type: 'text', placeholder: 'https://instagram.com/p/…' },
    ],
  },
  {
    key: 'faqs',
    label: 'FAQ',
    help: 'Questions and answers in "Question? Look here."',
    title: (i) => i.question,
    subtitle: (i) => i.answer,
    fields: [
      { name: 'question', label: 'Question', type: 'text', required: true },
      { name: 'answer', label: 'Answer', type: 'textarea', required: true },
    ],
  },
]

export const SETTINGS_GROUPS = [
  {
    title: 'Brand',
    fields: [
      { name: 'storeName', label: 'Store name', type: 'text', half: true },
      { name: 'currency', label: 'Currency for prices', type: 'select', options: CURRENCIES, half: true },
      { name: 'logo', label: 'Logo', type: 'image', hint: 'Optional. Without a logo the store name is shown.' },
    ],
  },
  {
    title: 'Hero (top of page)',
    fields: [
      { name: 'heroTagline', label: 'Small line above the title', type: 'text' },
      { name: 'heroTitle', label: 'Main title', type: 'text' },
      { name: 'heroSubtitle', label: 'Text under the title', type: 'textarea' },
      { name: 'heroRating', label: 'Rating', type: 'text', half: true },
      { name: 'heroRatingText', label: 'Rating text', type: 'text', half: true },
    ],
  },
  {
    title: 'Our Works gallery',
    fields: [
      { name: 'worksTitle', label: 'Title', type: 'text' },
      { name: 'worksSubtitle', label: 'Text under the title', type: 'textarea' },
    ],
  },
  {
    title: 'Flash Sale',
    fields: [
      { name: 'flashTitle', label: 'Title', type: 'text', half: true },
      { name: 'flashSubtitle', label: 'Subtitle', type: 'text', half: true },
      { name: 'flashEndsAt', label: 'Sale ends at', type: 'datetime', hint: 'The section hides itself once this time has passed.' },
      { name: 'flashImage1', label: 'Photo 1', type: 'image', half: true },
      { name: 'flashImage2', label: 'Photo 2', type: 'image', half: true },
    ],
  },
  {
    title: 'Newsletter',
    fields: [
      { name: 'newsletterTagline', label: 'Small line', type: 'text' },
      { name: 'newsletterTitle', label: 'Title', type: 'text' },
      { name: 'newsletterSubtitle', label: 'Text', type: 'text' },
    ],
  },
  {
    title: 'Contact & Footer',
    fields: [
      { name: 'footerAbout', label: 'About text', type: 'textarea' },
      { name: 'phone', label: 'Phone', type: 'text', half: true },
      { name: 'email', label: 'Email', type: 'text', half: true },
      { name: 'address', label: 'Address', type: 'text' },
      { name: 'copyright', label: 'Copyright line', type: 'text' },
    ],
  },
  {
    title: 'Social links',
    help: 'Leave a field empty to hide that icon.',
    fields: [
      { name: 'facebook', label: 'Facebook', type: 'text', half: true },
      { name: 'instagram', label: 'Instagram', type: 'text', half: true },
      { name: 'twitter', label: 'X / Twitter', type: 'text', half: true },
      { name: 'linkedin', label: 'LinkedIn', type: 'text', half: true },
      { name: 'youtube', label: 'YouTube', type: 'text', half: true },
    ],
  },
]

export const emptyItem = (section) =>
  Object.fromEntries(
    section.fields.map((f) => [
      f.name,
      f.type === 'checkbox' ? false : f.type === 'lines' ? [] : f.type === 'select' ? f.options[0][0] : '',
    ]),
  )
