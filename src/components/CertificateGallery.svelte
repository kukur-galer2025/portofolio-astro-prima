<script lang="ts">
  import { onMount } from "svelte";
  import { ArrowUpRight, ChevronDown, FileText, Search, X } from "lucide-static";
  import { createSearch, highlight } from "../lib/certSearch";
  import { withClass } from "../lib/svg";
  import { isImageUrl as isImage } from "../lib/media";
  import type { Certificate } from "../lib/sanity";

  let { certificates, lang = "id" }: { certificates: Certificate[]; lang?: "id" | "en" } = $props();

  const copy = {
    id: {
      groups: { Semua: "Semua", "Hard Skills": "Hard Skills", "Soft Skills": "Soft Skills", Prestasi: "Prestasi" },
      categories: {} as Record<string, string>,
      search: "Cari sertifikat",
      searchPh: "Cari judul, topik, atau penerbit…",
      clear: "Hapus pencarian",
      popular: "Sering dicari:",
      issuer: "Penerbit",
      allIssuers: "Semua penerbit",
      showing: (n: number, total: number) => `Menampilkan ${n} dari ${total} sertifikat`,
      for: (q: string) => `untuk “${q}”`,
      fuzzy: (q: string) => `Tidak ada yang persis “${q}”. Ini yang paling mirip.`,
      elsewhere: (n: number) => `Lihat ${n} hasil di semua kategori`,
      none: "Sertifikat belum dapat ditampilkan saat ini.",
      noMatch: "Tidak ada sertifikat yang cocok dengan filter ini.",
      reset: "Reset filter",
      alt: (title: string) => `Sertifikat ${title} – Prima Dzaky Hibatulloh`,
      open: "Buka sertifikat",
      more: "Muat lebih banyak",
    },
    en: {
      groups: { Semua: "All", "Hard Skills": "Hard Skills", "Soft Skills": "Soft Skills", Prestasi: "Awards" },
      categories: { Semua: "All", Prestasi: "Award", Lainnya: "Other" } as Record<string, string>,
      search: "Search certificates",
      searchPh: "Search by title, topic, or issuer…",
      clear: "Clear search",
      popular: "Popular:",
      issuer: "Issuer",
      allIssuers: "All issuers",
      showing: (n: number, total: number) => `Showing ${n} of ${total} certificates`,
      for: (q: string) => `for “${q}”`,
      fuzzy: (q: string) => `Nothing matches “${q}” exactly. These are the closest.`,
      elsewhere: (n: number) => `See ${n} results in all categories`,
      none: "Certificates can't be shown right now.",
      noMatch: "No certificates match this filter.",
      reset: "Reset filters",
      alt: (title: string) => `${title} certificate – Prima Dzaky Hibatulloh`,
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
  let issuer = $state("");
  let visible = $state(PAGE_SIZE);
  let input: HTMLInputElement;
  let ready = $state(false);

  // svelte-ignore state_referenced_locally
  const search = createSearch(certificates, catLabel);
  // svelte-ignore state_referenced_locally
  const popular = ["Laravel", "JavaScript", "Tailwind", "SQL", "Kotlin", "Flutter", "Cisco", "AI", "Project Management"].filter(
    (term) => search(term).items.length
  );
  // svelte-ignore state_referenced_locally
  const issuers = Object.entries(
    certificates.reduce<Record<string, number>>((n, { issuer: i }) => (i ? { ...n, [i]: (n[i] ?? 0) + 1 } : n), {})
  ).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

  // The query and issuer apply first; group and category then narrow the matches, so their counts follow the search.
  const found = $derived(search(query));
  const matches = $derived(issuer ? found.items.filter((c) => c.issuer === issuer) : found.items);

  const groupCounts = $derived.by(() => {
    const counts: Record<Group, number> = { Semua: matches.length, "Hard Skills": 0, "Soft Skills": 0, Prestasi: 0 };
    for (const c of matches) counts[groupOf(categoryOf(c))]++;
    return counts;
  });

  const categories = $derived.by(() => {
    if (group === "Semua" || group === "Prestasi") return [];
    const set = new Set(certificates.map(categoryOf).filter((cat) => groupOf(cat) === group));
    return [...set].sort((a, b) => a.localeCompare(b));
  });

  const filtered = $derived.by(() => {
    return matches.filter((c) => {
      const cat = categoryOf(c);
      if (group !== "Semua" && groupOf(cat) !== group) return false;
      if (category !== "Semua" && cat !== category) return false;
      return true;
    });
  });

  function selectGroup(g: Group) {
    group = g;
    category = "Semua";
    visible = PAGE_SIZE;
  }

  function setQuery(q: string) {
    query = q;
    visible = PAGE_SIZE;
  }

  function reset() {
    selectGroup("Semua");
    issuer = "";
    setQuery("");
  }

  // Keep the search in the address bar (?q=laravel), so results can be shared and survive a reload.
  onMount(() => {
    const params = new URLSearchParams(location.search);
    query = params.get("q") ?? "";
    const from = params.get("issuer") ?? "";
    if (issuers.some(([name]) => name === from)) issuer = from;
    ready = true;
  });

  $effect(() => {
    const values = { q: query.trim(), issuer };
    if (!ready) return;
    const timer = setTimeout(() => {
      const url = new URL(location.href);
      for (const [key, value] of Object.entries(values)) value ? url.searchParams.set(key, value) : url.searchParams.delete(key);
      if (url.href !== location.href) history.replaceState(history.state, "", url);
    }, 300);
    return () => clearTimeout(timer);
  });

  /** "/" jumps to the search box, as on many sites. */
  function onKeydown(e: KeyboardEvent) {
    if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
    if ((e.target as HTMLElement).closest("input, textarea, select, [contenteditable]")) return;
    e.preventDefault();
    input.focus();
  }
</script>

<svelte:window onkeydown={onKeydown} />

<div>
  <!-- Search -->
  <div class="flex flex-col gap-3 sm:flex-row">
    <div class="relative flex-1">
      <span class="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-subtle">
        {@html withClass(Search)}
      </span>
      <input
        bind:this={input}
        type="text"
        inputmode="search"
        enterkeyhint="search"
        autocomplete="off"
        spellcheck="false"
        aria-label={c.search}
        value={query}
        oninput={(e) => setQuery(e.currentTarget.value)}
        onkeydown={(e) => e.key === "Escape" && setQuery("")}
        placeholder={c.searchPh}
        class="field rounded-full! py-3! pr-12! pl-11!"
      />
      {#if query}
        <button
          type="button"
          onclick={() => {
            setQuery("");
            input.focus();
          }}
          aria-label={c.clear}
          class="absolute top-1/2 right-2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-subtle hover:bg-surface-2 hover:text-fg"
        >
          {@html withClass(X)}
        </button>
      {:else}
        <kbd class="pointer-events-none absolute top-1/2 right-4 hidden -translate-y-1/2 rounded border border-line px-1.5 font-mono text-xs text-subtle lg:block">/</kbd>
      {/if}
    </div>
    <div class="relative sm:w-60">
      <select
        bind:value={issuer}
        onchange={() => (visible = PAGE_SIZE)}
        aria-label={c.issuer}
        class="field appearance-none truncate rounded-full! py-3! pr-11! pl-5!"
      >
        <option value="">{c.allIssuers}</option>
        {#each issuers as [name, n] (name)}
          <option value={name}>{name} ({n})</option>
        {/each}
      </select>
      <span class="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-subtle">{@html withClass(ChevronDown)}</span>
    </div>
  </div>

  <div class="mt-3 flex flex-wrap items-center gap-x-1.5 gap-y-2 text-xs">
    <span class="mr-1 text-subtle">{c.popular}</span>
    {#each popular as term (term)}
      {@const active = query.trim().toLowerCase() === term.toLowerCase()}
      <button
        type="button"
        onclick={() => setQuery(active ? "" : term)}
        aria-pressed={active}
        class="rounded-full border px-3 py-1 transition-colors {active
          ? 'border-accent bg-accent-soft font-medium text-accent'
          : 'border-line text-muted hover:border-line-strong hover:text-fg'}">{term}</button
      >
    {/each}
  </div>

  <!-- Filters -->
  <div class="mt-6">
    <div class="inline-flex flex-wrap gap-1 rounded-3xl border border-line bg-surface p-1">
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

  <p class="mt-6 text-sm text-subtle" role="status">
    {#if found.fuzzy && filtered.length}{c.fuzzy(query.trim())}{/if}
    {c.showing(Math.min(visible, filtered.length), filtered.length)}
    {#if query.trim() && !found.fuzzy}{c.for(query.trim())}{/if}
  </p>

  {#if filtered.length === 0}
    <div class="card mt-4 flex flex-col items-center justify-center gap-3 px-6 py-16 text-center text-sm text-muted">
      {#if certificates.length === 0}
        {c.none}
      {:else}
        {c.noMatch}
        <div class="flex flex-wrap justify-center gap-2">
          {#if matches.length}
            <button type="button" class="btn-primary" onclick={() => selectGroup("Semua")}>{c.elsewhere(matches.length)}</button>
          {/if}
          <button type="button" class="btn-outline" onclick={reset}>{c.reset}</button>
        </div>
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
          <!-- Preview: icon underneath as fallback for PDFs without a generated thumbnail (npm run thumbs) -->
          <div class="relative aspect-4/3 overflow-hidden border-b border-line bg-surface-2">
            <div class="absolute inset-0 flex flex-col items-center justify-center gap-2 text-subtle">
              {@html withClass(FileText, "h-7 w-7")}
              {#if !isImage(cert.fileUrl)}<span class="font-mono text-[11px] tracking-wider">PDF</span>{/if}
            </div>
            {#if cert.thumbUrl}
              <img
                src={cert.thumbUrl}
                alt={c.alt(cert.title)}
                loading="lazy"
                decoding="async"
                class="relative h-full w-full object-cover object-top"
              />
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
            <h3 class="mt-3 text-sm leading-snug font-medium">
              {#each highlight(cert.title, found.fuzzy ? "" : query) as part, i (i)}{#if part.hit}<mark class="rounded-sm bg-accent-soft text-accent">{part.text}</mark>{:else}{part.text}{/if}{/each}
            </h3>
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
