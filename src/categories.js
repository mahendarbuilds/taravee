// Canonical category values used by the API / web form, plus display aliases
// so Home cards keep their current labels while still matching listings.
export const CATEGORY_DEFS = [
  {
    key: 'Bridal Lehenga',
    label: 'Bridal Lehengas',
    aliases: ['Bridal Lehenga', 'Bridal Lehengas'],
  },
  {
    key: 'Designer Saree',
    label: 'Designer Sarees',
    aliases: ['Designer Saree', 'Designer Sarees'],
  },
  {
    key: 'Sharara Set',
    label: 'Sharara Sets',
    aliases: ['Sharara Set', 'Sharara Sets', 'Sharara & Salwar Sets', 'Salwar Suit'],
  },
  {
    key: 'Western Wear',
    label: 'Western Wear',
    aliases: ['Western Wear', 'Western Designer Wear'],
  },
  {
    key: 'Indo-Western',
    label: 'Indo-Western',
    aliases: ['Indo-Western'],
  },
  {
    key: 'Luxury Accessory',
    label: 'Accessories',
    aliases: ['Luxury Accessory', 'Luxury Accessories', 'Accessories'],
  },
];

export function categoryMatches(listingCategory, selected) {
  if (!selected) return true;
  if (!listingCategory) return false;
  if (listingCategory === selected) return true;
  const def = CATEGORY_DEFS.find(
    (c) => c.key === selected || c.label === selected || c.aliases.includes(selected)
  );
  if (!def) return listingCategory === selected;
  return def.aliases.includes(listingCategory) || listingCategory === def.key;
}

export function canonicalCategory(value) {
  if (!value) return '';
  const def = CATEGORY_DEFS.find(
    (c) => c.key === value || c.label === value || c.aliases.includes(value)
  );
  return def ? def.key : value;
}
