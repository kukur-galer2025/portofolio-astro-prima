<script lang="ts">
  import { ArrowUpRight, FileText, Search } from "lucide-static";
  import { withClass } from "../lib/svg";
  import { canPreviewPdf, isImageUrl as isImage } from "../lib/media";
  import type { Certificate } from "../lib/sanity";

  let { certificates, lang = "id" }: { certificates: Certificate[]; lang?: "id" | "en" } = $props();

  const copy = {
    id: {
      groups: { Semua: "Semua", "Hard Skills": "Hard Skills", "Soft Skills": "Soft Skills", Prestasi: "Prestasi" },
      categories: {} as Record<string, string>,
      search: "Cari sertifikat",
      searchPh: "Cari sertifikat…",
      showing: (n: number, total: number) => `Menampilkan ${n} dari ${total} sertifikat`,
      none: "Sertifikat belum dapat ditampilkan saat ini.",
      noMatch: "Tidak ada sertifikat yang cocok dengan filter ini.",
      reset: "Reset filter",
      open: "Buka sertifikat",
      more: "Muat lebih banyak",
    },
    en: {
      groups: { Semua: "All", "Hard Skills": "Hard Skills", "Soft Skills": "Soft Skills", Prestasi: "Awards" },
      categories: { Semua: "All", Prestasi: "Award", Lainnya: "Other" } as Record<string, string>,
      search: "Search certificates",
      searchPh: "Search certificates…",
      showing: (n: number, total: number) => `Showing ${n} of ${total} certificates`,
      none: "Certificates can't be shown right now.",
      noMatch: "No certificates match this filter.",
      reset: "Reset filters",
      open: "Open certificate",
      more: "Load more",
    },
  };
  const c = copy[lang];
  const catLabel = (cat: string) => c.categories[cat] ?? cat;

  const SOFT_SKILL_CATEGORIES = ["Project Management", "Professional Development"];
  const GROUPS = ["Semua", "Hard Skills", "Soft Skills", "Prestasi"] as const;
  type Group = (typeof GROUPS)[number];
  const PAGE_SIZE = 12;

  const categoryOf = (c: Certificate) => c.category || "Lainnya";
  const groupOf = (cat: string): Exclude<Group, "Semua"> =>
    cat === "Prestasi" ? "Prestasi" : SOFT_SKILL_CATEGORIES.includes(cat) ? "Soft Skills" : "Hard Skills";

  let group = $state<Group>("Semua");
  let category = $state("Semua");
  let query = $state("");
  let visible = $state(PAGE_SIZE);
  // Decided in the browser after hydration; server HTML shows the lightweight icon placeholder.
  let pdfPreview = $state(false);
  $effect(() => {
    pdfPreview = canPreviewPdf();
  });

  const groupCounts = $derived.by(() => {
    const counts: Record<Group, number> = { Semua: certificates.length, "Hard Skills": 0, "Soft Skills": 0, Prestasi: 0 };
    for (const c of certificates) counts[groupOf(categoryOf(c))]++;
    return counts;
  });

  const categories = $derived.by(() => {
    if (group === "Semua" || group === "Prestasi") return [];
    const set = new Set(certificates.map(categoryOf).filter((cat) => groupOf(cat) === group));
    return [...set].sort((a, b) => a.localeCompare(b));
  });

  const filtered = $derived.by(() => {
    const q = query.trim().toLowerCase();
    return certificates.filter((c) => {
      const cat = categoryOf(c);
      if (group !== "Semua" && groupOf(cat) !== group) return false;
      if (category !== "Semua" && cat !== category) return false;
      if (q && !`${c.title} ${cat} ${c.issuer ?? ""}`.toLowerCase().includes(q)) return false;
      return true;
    });
  });

  function selectGroup(g: Group) {
    group = g;
    category = "Semua";
    visible = PAGE_SIZE;
  }
</script>

<div>
  <!-- Controls -->
  <div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
    <div class="flex flex-wrap gap-1 self-start rounded-full border border-line bg-surface p-1">
      {#each GROUPS as g (g)}
        <button
          type="button"
          onclick={() => selectGroup(g)}
          aria-pressed={group === g}
          class="rounded-full px-4 py-1.5 text-sm transition-colors {group === g ? 'bg-fg text-bg' : 'text-muted hover:text-fg'}"
        >
          {c.groups[g]}
          <span class="ml-1.5 font-mono text-xs {group === g ? 'opacity-60' : 'text-subtle'}">{groupCounts[g]}</span>
        </button>
      {/each}
    </div>

    <label class="relative block w-full lg:w-72">
      <span class="sr-only">{c.search}</span>
      <span class="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-subtle">
        {@html withClass(Search)}
      </span>
      <input
        type="search"
        bind:value={query}
        oninput={() => (visible = PAGE_SIZE)}
        placeholder={c.searchPh}
        class="field rounded-full! pl-10"
      />
    </label>
  </div>

  {#if categories.length > 1}
    <div class="mt-4 flex flex-wrap gap-2">
      {#each ["Semua", ...categories] as cat (cat)}
        <button
          type="button"
          onclick={() => {
            category = cat;
            visible = PAGE_SIZE;
          }}
          aria-pressed={category === cat}
          class="rounded-full border px-3 py-1 text-xs transition-colors {category === cat
            ? 'border-accent bg-accent-soft font-medium text-accent'
            : 'border-line text-muted hover:border-line-strong hover:text-fg'}"
        >
          {catLabel(cat)}
        </button>
      {/each}
    </div>
  {/if}

  <p class="mt-6 text-sm text-subtle">
    {c.showing(Math.min(visible, filtered.length), filtered.length)}
  </p>

  {#if filtered.length === 0}
    <div class="card mt-4 flex flex-col items-center justify-center gap-3 px-6 py-16 text-center text-sm text-muted">
      {#if certificates.length === 0}
        {c.none}
      {:else}
        {c.noMatch}
        <button
          type="button"
          class="btn-outline"
          onclick={() => {
            selectGroup("Semua");
            query = "";
          }}>{c.reset}</button
        >
      {/if}
    </div>
  {:else}
    <div class="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {#each filtered.slice(0, visible) as cert (cert._id)}
        {@const cat = categoryOf(cert)}
        <svelte:element
          this={cert.fileUrl ? "a" : "div"}
          href={cert.fileUrl}
          target={cert.fileUrl ? "_blank" : undefined}
          rel={cert.fileUrl ? "noopener noreferrer" : undefined}
          class="card group flex flex-col overflow-hidden {cert.fileUrl ? 'spotlight lift' : ''}"
        >
          <!-- Preview: icon always underneath as fallback (e.g. mobile browsers that can't render inline PDFs) -->
          <div class="relative aspect-4/3 overflow-hidden border-b border-line bg-surface-2">
            <div class="absolute inset-0 flex flex-col items-center justify-center gap-2 text-subtle">
              {@html withClass(FileText, "h-7 w-7")}
              {#if !isImage(cert.fileUrl)}<span class="font-mono text-[11px] tracking-wider">PDF</span>{/if}
            </div>
            {#if cert.fileUrl && isImage(cert.fileUrl)}
              <img
                src={cert.thumbUrl ?? cert.fileUrl}
                alt={cert.title}
                loading="lazy"
                decoding="async"
                class="relative h-full w-full object-cover object-top"
              />
            {:else if cert.fileUrl && pdfPreview}
              <iframe
                src="{cert.fileUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH"
                title={cert.title}
                loading="lazy"
                tabindex="-1"
                class="pointer-events-none absolute -inset-2.5 h-[calc(100%+20px)] w-[calc(100%+20px)] border-0"
              ></iframe>
            {/if}
          </div>

          <div class="flex flex-1 flex-col p-4">
            <div>
              <span
                class="tag {groupOf(cat) === 'Prestasi'
                  ? 'border-amber-500/30! bg-amber-500/10! text-amber-600! dark:text-amber-400!'
                  : ''}">{catLabel(cat)}</span
              >
            </div>
            <h3 class="mt-3 text-sm leading-snug font-medium">{cert.title}</h3>
            {#if cert.issuer}<p class="mt-1 text-xs text-subtle">{cert.issuer}</p>{/if}
            {#if cert.fileUrl}
              <span class="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-medium text-muted group-hover:text-accent">
                {c.open} {@html withClass(ArrowUpRight, "h-3.5 w-3.5")}
              </span>
            {/if}
          </div>
        </svelte:element>
      {/each}
    </div>
  {/if}

  {#if filtered.length > visible}
    <div class="mt-10 flex justify-center">
      <button type="button" onclick={() => (visible += PAGE_SIZE)} class="btn-outline">{c.more}</button>
    </div>
  {/if}
</div>
