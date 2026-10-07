import fs from "fs/promises";
import path from "path";
import { Project } from "@/data/portfolioData";

const PROJECTS_FILE = path.join(process.cwd(), "src/data/projects.json");

export async function getProjects(): Promise<Project[]> {
  try {
    const data = await fs.readFile(PROJECTS_FILE, "utf-8");
    return JSON.parse(data) as Project[];
  } catch (error) {
    console.error("Error reading projects file:", error);
    return [];
  }
}

export async function saveProjects(projects: Project[]): Promise<boolean> {
  try {
    await fs.writeFile(PROJECTS_FILE, JSON.stringify(projects, null, 2), "utf-8");
    return true;
  } catch (error) {
    console.error("Error writing projects file:", error);
    return false;
  }
}

export async function addOrUpdateProject(project: Project): Promise<Project[]> {
  const current = await getProjects();
  const index = current.findIndex((p) => p.id === project.id);

  if (index >= 0) {
    current[index] = project;
  } else {
    current.unshift(project);
  }

  await saveProjects(current);
  return current;
}

export async function deleteProject(id: string): Promise<Project[]> {
  const current = await getProjects();
  const filtered = current.filter((p) => p.id !== id);
  await saveProjects(filtered);
  return filtered;
}
