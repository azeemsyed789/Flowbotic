import { App } from '@/types/app';
import { DEMO_APPS } from './demo-apps';
import { COMMUNITY_APPS } from './community-apps';

const STORAGE_KEY = 'autoflow_apps';

export function getStoredApps(): App[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      // First visit - store demo apps
      setStoredApps(DEMO_APPS);
      return DEMO_APPS;
    }
    return JSON.parse(stored);
  } catch (error) {
    console.error('Error loading apps from storage:', error);
    return DEMO_APPS;
  }
}

export function getAllApps(): App[] {
  const storedApps = getStoredApps();
  return [...storedApps, ...COMMUNITY_APPS];
}

export function setStoredApps(apps: App[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(apps));
  } catch (error) {
    console.error('Error saving apps to storage:', error);
  }
}

export function addApp(app: App): void {
  const apps = getStoredApps();
  apps.push(app);
  setStoredApps(apps);
}

export function deleteApp(appId: string): void {
  const apps = getStoredApps().filter(app => app.id !== appId);
  setStoredApps(apps);
}

export function updateAppLastRun(appId: string): void {
  const apps = getStoredApps();
  const appIndex = apps.findIndex(app => app.id === appId);
  if (appIndex !== -1) {
    apps[appIndex].lastRun = new Date().toISOString();
    setStoredApps(apps);
  }
}

export function getAppById(appId: string): App | undefined {
  const allApps = getAllApps();
  return allApps.find(app => app.id === appId);
}

export function exportApp(appId: string): void {
  const app = getAppById(appId);
  if (!app || !app.originalWorkflow) {
    throw new Error('App not found or no original workflow available');
  }

  const blob = new Blob([JSON.stringify(app.originalWorkflow, null, 2)], {
    type: 'application/json'
  });
  
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${app.name.replace(/\s+/g, '-').toLowerCase()}-workflow.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
