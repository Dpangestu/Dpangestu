export async function fetchProjects() {
  const res = await fetch("http://127.0.0.1:8000/api/v1/projects");
  if (!res.ok) throw new Error("Failed to fetch projects");
  return res.json();
}