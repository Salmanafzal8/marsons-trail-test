const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const user = {
  id: 1,
  name: "Avery",
  role: "Product Designer",
  avatar:
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80",
  points: 1580,
  level: "Pro",
  progress: 68,
};
const projects = [
  {
    id: "p1",
    title: "Mobile onboarding flow",
    description: "Design and test the onboarding experience for new users.",
    status: "In review",
  },
  {
    id: "p2",
    title: "Analytics dashboard",
    description: "Create charts and KPI widgets for daily growth metrics.",
    status: "Active",
  },
  {
    id: "p3",
    title: "Brand refresh",
    description: "Update visual system with new colors and typography.",
    status: "Planning",
  },
  {
    id: "p4",
    title: "User feedback lab",
    description:
      "Gather product insights from beta testers and analyze results.",
    status: "Live",
  },
  {
    id: "p5",
    title: "Performance audit",
    description: "Review loading and interaction speeds across our web app.",
    status: "Queued",
  },
];
const leaderboard = [
  {
    id: "u1",
    name: "Jordan Lee",
    score: 1890,
    avatar:
      "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "u2",
    name: "Mia Chen",
    score: 1630,
    avatar:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80",
  },
];
export async function fetchUser() {
  await delay(560);
  return { ...user };
}
export async function fetchProjects() {
  await delay(620);
  return projects.map((project) => ({ ...project }));
}
export async function fetchLeaderboard() {
  await delay(680);
  return leaderboard.map((entry) => ({ ...entry }));
}
export async function submitNotes(payload) {
  await delay(720);
  if (!payload.projectId || !payload.text) {
    throw new Error("Unable to submit note");
  }
  return {
    id: `${payload.projectId}-${Date.now()}`,
    ...payload,
    createdAt: new Date().toISOString(),
  };
}
