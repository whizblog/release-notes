import { loadPosts } from '../../lib/whiz.mjs';
import { validateEntries } from '../../lib/model.mjs';
export const starter = 'release-notes';
export const title = 'Release Notes';
export const description =
  'A product changelog with a release timeline and typed change filters.';
let postsPromise;
export const getPosts = () =>
  (postsPromise ??= loadPosts(starter, {
    ...process.env,
    ...import.meta.env,
  }).then(validateEntries));
export const formatDate = (date) =>
  new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
export const time = (date) =>
  new Date(date).toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Europe/Zurich',
  });
export const money = (cents) =>
  new Intl.NumberFormat('en-IE', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(cents / 100);
