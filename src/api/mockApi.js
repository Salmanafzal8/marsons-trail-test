const API_URL = "http://localhost:3001";

export async function fetchUser() {
  const response = await fetch(`${API_URL}/user`);
  if (!response.ok) throw new Error("Failed to fetch user");
  return response.json();
}

export async function fetchProjects() {
  const response = await fetch(`${API_URL}/projects`);
  if (!response.ok) throw new Error("Failed to fetch projects");
  return response.json();
}

export async function fetchLeaderboard() {
  const response = await fetch(`${API_URL}/leaderboard`);
  if (!response.ok) throw new Error("Failed to fetch leaderboard");
  return response.json();
}

export async function fetchNotes(projectId) {
  const response = await fetch(
    `${API_URL}/notes${projectId ? `?projectId=${projectId}` : ""}`,
  );
  if (!response.ok) throw new Error("Failed to fetch notes");
  return response.json();
}

export async function submitNotes(payload) {
  if (!payload.projectId || !payload.text) {
    throw new Error("Unable to submit note");
  }

  const noteData = {
    ...payload,
    createdAt: new Date().toISOString(),
  };

  const response = await fetch(`${API_URL}/notes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(noteData),
  });

  if (!response.ok) throw new Error("Failed to submit note");
  return response.json();
}
