const delay = (ms) => new Promise((res) => setTimeout(res, ms));

const _user = {
  id: 1,
  name: "Avery",
  role: "Product Designer",
  avatar:
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80",
  points: 1580,
  level: "Pro",
  progress: 68,
  xp: 650,
};

const _projects = [
  {
    id: "p1",
    title: "Mobile onboarding flow",
    description: "Design and test the onboarding experience for new users.",
    status: "In review",
    progress: 75,
  },
  {
    id: "p2",
    title: "Analytics dashboard",
    description: "Create charts and KPI widgets for daily growth metrics.",
    status: "Active",
    progress: 45,
  },
  {
    id: "p3",
    title: "Brand refresh",
    description: "Update visual system with new colors and typography.",
    status: "Planning",
    progress: 20,
  },
  {
    id: "p4",
    title: "User feedback lab",
    description:
      "Gather product insights from beta testers and analyze results.",
    status: "Live",
    progress: 100,
  },
  {
    id: "p5",
    title: "Performance audit",
    description: "Review loading and interaction speeds across our web app.",
    status: "Queued",
    progress: 0,
  },
];

const _leaderboard = [
  {
    id: "u1",
    name: "Jordan Lee",
    score: 1890,
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
    rank: 1,
  },
  {
    id: "u2",
    name: "Mia Chen",
    score: 1630,
    avatar:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80",
    rank: 2,
  },
  {
    id: "u1",
    name: "Jordan Lee",
    score: 1890,
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
    rank: 1,
  },
  {
    id: "u2",
    name: "Mia Chen",
    score: 1630,
    avatar:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80",
    rank: 2,
  },
    {
      id: "u1",
      name: "Jordan Lee",
      score: 1890,
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
      rank: 1,
    },

];

const _notes = [
  {
    id: "n1",
    projectId: "p1",
    text: "Need to refine the signup flow based on user testing feedback",
    createdAt: "2024-01-15T10:30:00Z",
  },
  {
    id: "n2",
    projectId: "p2",
    text: "Add real-time data updates for dashboard metrics",
    createdAt: "2024-01-14T14:45:00Z",
  },
  {
    id: "n3",
    projectId: "p3",
    text: "Finalize color palette based on brand guidelines",
    createdAt: "2024-01-13T09:15:00Z",
  },
];

export async function fetchUser() {
  await delay(400);
  return _user;
}

export async function fetchProjects() {
  await delay(500);
  return _projects;
}

export async function fetchLeaderboard() {
  await delay(450);
  return _leaderboard;
}

export async function fetchNotes(projectId) {
  await delay(300);
  return projectId ? _notes.filter((n) => n.projectId === projectId) : _notes;
}

export async function submitNotes(payload) {
  if (!payload.projectId || !payload.text) {
    throw new Error("Unable to submit note");
  }
  await delay(600);
  const note = {
    id: `n${Date.now()}`,
    ...payload,
    createdAt: new Date().toISOString(),
  };
  _notes.unshift(note);
  return note;
}
