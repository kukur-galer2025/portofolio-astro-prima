import type { ImageMetadata } from "astro";
import { createClient } from "@sanity/client";
import { localProjects } from "../data/localProjects";
import { tr } from "../i18n";
import { certificateFiles, certificateFixes, duplicateCertificates, localCertificates } from "../data/certificates";
import { projectDescriptionsEn, projectFallbacks, projectRenames } from "../data/projectFallbacks";

export const sanity = createClient({
  projectId: import.meta.env.PUBLIC_SANITY_PROJECT_ID || "ijthr5am",
  dataset: import.meta.env.PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2026-09-26",
  // Content is fetched once at build time: skip the CDN cache so a rebuild right after editing gets fresh data.
  useCdn: false,
});

export type Project = {
  _id: string;
  title: string;
  description?: string;
  imageUrl?: string;
  /** Cover stored in the repo (local projects) instead of imageUrl. */
  cover?: ImageMetadata;
  techStack?: string[];
  demoLink?: string;
  githubLink?: string;
};

export type Certificate = {
  _id: string;
  title: string;
  issuer?: string;
  category?: string;
  fileUrl?: string;
  /** Static preview image, filled in at build time. */
  thumbUrl?: string;
};

/** Never throws: a CMS hiccup degrades to an empty section instead of a failed build. */
async function safeFetch<T>(query: string, fallback: T): Promise<T> {
  try {
    return (await sanity.fetch<T>(query)) ?? fallback;
  } catch (error) {
    console.error("[sanity] fetch failed:", error);
    return fallback;
  }
}

/** Local projects first, then Sanity's, newest first. With lang "en", descriptions come from projectDescriptionsEn when available. */
export async function getProjects(limit?: number, lang: "id" | "en" = "id") {
  const projects = await safeFetch<Project[]>(
    `*[_type == "project"] | order(_createdAt desc) {
      _id, title, description, "imageUrl": image.asset->url, techStack, demoLink, githubLink
    }`,
    []
  );
  const localized = projects
    .map((p) => withFallback({ ...p, title: projectRenames[p.title] ?? p.title }))
    .map((p) => (lang === "en" && projectDescriptionsEn[p.title] ? { ...p, description: projectDescriptionsEn[p.title] } : p));
  const local: Project[] = localProjects.map((p) => ({ ...p, title: tr(p.title, lang), description: tr(p.description, lang) }));
  return Promise.all([...local, ...localized].slice(0, limit).map(hideDeadDemo));
}

const demoStatus = new Map<string, Promise<boolean>>();

/** True unless the demo site answers with a server error or not at all (checked once per build). */
function isDemoUp(url: string): Promise<boolean> {
  if (!demoStatus.has(url)) {
    demoStatus.set(
      url,
      fetch(url, { redirect: "follow", signal: AbortSignal.timeout(10_000), headers: { "user-agent": "Mozilla/5.0 (portfolio link check)" } })
        .then((res) => {
          res.body?.cancel();
          return res.status < 500;
        })
        .catch(() => false)
    );
  }
  return demoStatus.get(url)!;
}

/** Don't send visitors to a demo that's currently down (e.g. 502); it reappears on the next build once it's back. */
async function hideDeadDemo(p: Project): Promise<Project> {
  if (!p.demoLink || (await isDemoUp(p.demoLink))) return p;
  console.warn(`[projects] demo sedang tidak bisa diakses, link disembunyikan: ${p.title} (${p.demoLink})`);
  return { ...p, demoLink: undefined };
}

/** Fills fields that are still empty in Sanity from src/data/projectFallbacks.ts (Sanity always wins). */
function withFallback(p: Project): Project {
  const f = projectFallbacks[p.title];
  if (!f) return p;
  return {
    ...p,
    description: p.description || f.description,
    techStack: p.techStack?.length ? p.techStack : f.techStack,
    demoLink: f.fixDemoLink && p.demoLink === f.fixDemoLink.from ? f.fixDemoLink.to : p.demoLink,
  };
}

/**
 * Certificates shown on the site: Sanity entries with corrected titles, without duplicate copies,
 * plus the local ones (see src/data/certificates.ts). Empty if Sanity can't be reached.
 */
export async function getCertificates(): Promise<Certificate[]> {
  const raw = await safeFetch<Certificate[]>(
    `*[_type == "certificate"] {
      _id, title, issuer, category, "fileUrl": coalesce(file.asset->url, image.asset->url)
    }`,
    []
  );
  if (!raw.length) return [];
  const ids = new Set(raw.map((c) => c._id));
  const shown = raw.filter((c) => !ids.has(duplicateCertificates[c._id]));
  return [...shown.map(withCertificateFix), ...localCertificates].sort((a, b) => a.title.localeCompare(b.title));
}

function withCertificateFix(cert: Certificate): Certificate {
  const c = { ...cert, fileUrl: certificateFiles[cert._id] ?? cert.fileUrl };
  const f = certificateFixes[c._id];
  if (!f) return c;
  const untouched = c.title === f.from;
  return {
    ...c,
    title: (untouched && f.title) || c.title,
    category: (untouched && f.category) || c.category,
    issuer: c.issuer || f.issuer,
  };
}

export async function getCounts() {
  const [projects, certificates] = await Promise.all([safeFetch<number>(`count(*[_type == "project"])`, 0), getCertificates()]);
  return { projects: projects + localProjects.length, certificates: certificates.length };
}

/** Sanity CDN image params (ignored on non-image file URLs). */
export function sanityImage(url: string, width = 800) {
  return `${url}?w=${width}&q=75&fm=webp&fit=max`;
}
