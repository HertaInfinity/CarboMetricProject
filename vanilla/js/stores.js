/** UserProvider equivalent */
const defaultUser = {
  id: '1',
  name: 'Shambavi Singh',
  email: 'shambhi@carbometric.com',
  avatar: '🌱',
  greenScore: 85,
  totalSavedEmissions: 142.5,
  level: 'Eco Warrior',
  badges: ['Plastic-Free Week', 'Low Carbon Commute', 'Green Warrior'],
  streak: 7,
};

const defaultEmissions = [
  {
    id: '1',
    date: '2025-01-14',
    category: 'Travel',
    item: 'Car Journey - 15km',
    emission: 3.2,
    cost: 5.5,
  },
  {
    id: '2',
    date: '2025-01-14',
    category: 'Electricity',
    item: 'Home Usage - 12kWh',
    emission: 5.4,
    cost: 15.2,
  },
  {
    id: '3',
    date: '2025-01-13',
    category: 'Food',
    item: 'Beef Meal',
    emission: 8.1,
    cost: 12.0,
  },
  {
    id: '4',
    date: '2025-01-13',
    category: 'Shopping',
    item: 'Online Purchase',
    emission: 2.3,
    cost: 45.0,
  },
];

function createStore(initialState) {
  let state = structuredClone(initialState);
  const listeners = new Set();

  return {
    getState: () => state,
    setState: (updater) => {
      state = typeof updater === 'function' ? updater(state) : updater;
      listeners.forEach((fn) => fn(state));
    },
    subscribe: (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
  };
}

export const userStore = createStore({ user: defaultUser });

export function updateGreenScore(score) {
  userStore.setState((prev) => {
    if (!prev.user) return prev;
    return { user: { ...prev.user, greenScore: score } };
  });
}

export function addBadge(badge) {
  userStore.setState((prev) => {
    if (!prev.user || prev.user.badges.includes(badge)) return prev;
    return {
      user: { ...prev.user, badges: [...prev.user.badges, badge] },
    };
  });
}

export const dataStore = createStore({ emissions: defaultEmissions });

export function addEmission(data) {
  dataStore.setState((prev) => ({
    emissions: [{ ...data, id: String(Date.now()) }, ...prev.emissions],
  }));
}

export function getTotalEmissions() {
  return dataStore.getState().emissions.reduce((t, e) => t + e.emission, 0);
}

export function getEmissionsByCategory() {
  return dataStore.getState().emissions.reduce((acc, emission) => {
    acc[emission.category] = (acc[emission.category] || 0) + emission.emission;
    return acc;
  }, {});
}

export function getRecentEmissions() {
  return dataStore.getState().emissions.slice(0, 10);
}
