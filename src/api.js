import axios from 'axios';
import { API_BASE_URL, MEDIA_BASE_URL } from './config';

const client = axios.create({ baseURL: API_BASE_URL, timeout: 15000 });

// Public listings may expose MySQL `id` and/or the legacy virtual `_id`.
export function listingId(listingOrId) {
  if (listingOrId == null || listingOrId === '') return null;
  if (typeof listingOrId !== 'object') return listingOrId;
  const id = listingOrId._id ?? listingOrId.id;
  return id == null || id === '' ? null : id;
}

export function normalizeListing(listing) {
  if (!listing || typeof listing !== 'object') return listing;
  const id = listingId(listing);
  return { ...listing, id, _id: id };
}

export function normalizeListings(list) {
  return (Array.isArray(list) ? list : []).map(normalizeListing).filter((item) => listingId(item) != null);
}

// Resolve a possibly-relative uploaded media url to an absolute one
export function mediaUrl(url) {
  if (!url) return null;
  if (/^https?:\/\//.test(url)) return url;
  return `${MEDIA_BASE_URL}${url.startsWith('/') ? '' : '/'}${url}`;
}

export function firstPhoto(listing) {
  const p = listing && listing.photos && listing.photos[0];
  return p ? mediaUrl(p.url) : null;
}

export const api = {
  getListings: (params = {}) =>
    client.get('/listings', { params }).then((r) => normalizeListings(r.data)),
  getListing: (id) => {
    const resolved = listingId(id);
    if (resolved == null) return Promise.reject(new Error('Missing listing id'));
    return client.get(`/listings/${resolved}`).then((r) => normalizeListing(r.data));
  },
  getFilters: () => client.get('/listings/filters').then((r) => r.data),

  // buyer "Request Price" enquiry
  createEnquiry: (payload) => client.post('/enquiries', payload).then((r) => r.data),

  // seller submission (multipart form data)
  // Do not set Content-Type manually — the runtime must add the boundary.
  submitPiece: (formData) => client.post('/submissions', formData).then((r) => r.data),
};

export default api;
