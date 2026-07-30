export const REWARD_EVENT = "rechenabenteuer:rewards-changed";
const REWARD_STORAGE_KEY = "rechenabenteuer:rewards:v1";

export const STICKERS = [
  { id: "fox", name: "Fuchs", image: "/assets/rewards/fox.jpg" },
  { id: "panda", name: "Panda", image: "/assets/rewards/panda.jpg" },
  { id: "koala", name: "Koala", image: "/assets/rewards/koala.jpg" },
  { id: "bunny", name: "Hase", image: "/assets/rewards/bunny.jpg" },
  { id: "bear", name: "Bär", image: "/assets/rewards/bear.jpg" },
  { id: "cat", name: "Katze", image: "/assets/rewards/cat.jpg" },
  { id: "dog", name: "Hund", image: "/assets/rewards/dog.jpg" },
  { id: "owl", name: "Eule", image: "/assets/rewards/owl.jpg" },
  { id: "hedgehog", name: "Igel", image: "/assets/rewards/hedgehog.jpg" },
  { id: "penguin", name: "Pinguin", image: "/assets/rewards/penguin.jpg" },
  { id: "lion", name: "Löwe", image: "/assets/rewards/lion.jpg" },
  { id: "raccoon", name: "Waschbär", image: "/assets/rewards/raccoon.jpg" },
  { id: "elephant", name: "Elefant", image: "/assets/rewards/elephant.jpg" },
  { id: "frog", name: "Frosch", image: "/assets/rewards/frog.jpg" },
  { id: "otter", name: "Otter", image: "/assets/rewards/otter.jpg" },
];

function emptyCollection() {
  return { awards: [], completionIds: [] };
}

export function getRewardCollection() {
  try {
    const stored = JSON.parse(localStorage.getItem(REWARD_STORAGE_KEY));
    if (Array.isArray(stored?.awards) && Array.isArray(stored?.completionIds)) return stored;
  } catch {
    // Invalid browser data starts a fresh collection.
  }
  return emptyCollection();
}

export function awardSticker(completionId) {
  const collection = getRewardCollection();
  if (collection.completionIds.includes(completionId)) return null;
  const counts = new Map(STICKERS.map((sticker) => [sticker.id, 0]));
  for (const award of collection.awards) counts.set(award.stickerId, (counts.get(award.stickerId) || 0) + 1);
  const minimum = Math.min(...counts.values());
  const candidates = STICKERS.filter((sticker) => counts.get(sticker.id) === minimum);
  const sticker = candidates[Math.floor(Math.random() * candidates.length)];
  const award = { id: completionId, stickerId: sticker.id, awardedAt: new Date().toISOString() };
  const next = {
    awards: [...collection.awards, award],
    completionIds: [...collection.completionIds, completionId],
  };
  localStorage.setItem(REWARD_STORAGE_KEY, JSON.stringify(next));
  window.dispatchEvent(new CustomEvent(REWARD_EVENT, { detail: { sticker, award, count: next.awards.length } }));
  return sticker;
}

export function rewardCounts(collection = getRewardCollection()) {
  const counts = new Map(STICKERS.map((sticker) => [sticker.id, 0]));
  for (const award of collection.awards) counts.set(award.stickerId, (counts.get(award.stickerId) || 0) + 1);
  return counts;
}
