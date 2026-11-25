<script lang="ts">
  import { CircleAlert, CircleCheck, LoaderCircle, Send } from "lucide-static";
  import { withClass } from "../lib/svg";

  let { email, lang = "id" }: { email: string; lang?: "id" | "en" } = $props();

  const copy = {
    id: {
      subject: "Pesan baru dari portofolio",
      name: "Nama",
      namePh: "Nama lengkap",
      emailPh: "nama@email.com",
      topic: "Subjek",
      topicPh: "Mis. Pembuatan website company profile",
      message: "Pesan",
      messagePh: "Ceritakan kebutuhan, target waktu, dan kisaran anggaran Anda…",
      reply: "Biasanya saya membalas dalam 1×24 jam.",
      sending: "Mengirim…",
      send: "Kirim Pesan",
      ok: "Pesan terkirim. Terima kasih, saya akan segera membalas.",
      fail: "Pesan gagal terkirim. Silakan coba lagi atau hubungi via email.",
    },
    en: {
      subject: "New message from portfolio",
      name: "Name",
      namePh: "Full name",
      emailPh: "name@email.com",
      topic: "Subject",
      topicPh: "E.g. Company profile website",
      message: "Message",
      messagePh: "Tell me about your needs, timeline, and budget range…",
      reply: "I usually reply within 24 hours.",
      sending: "Sending…",
      send: "Send Message",
      ok: "Message sent. Thank you — I'll get back to you soon.",
      fail: "The message couldn't be sent. Please try again or reach me by email.",
    },
  };
  const c = copy[lang];
  let status = $state<"idle" | "sending" | "success" | "error">("idle");

  async function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const data = Object.fromEntries(new FormData(form).entries());
    status = "sending";

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...data,
          _subject: `${c.subject}: ${data.subject ?? ""}`,
          _template: "table",
        }),
      });
      const result = res.ok ? await res.json() : null;
      if (result && (result.success === true || result.success === "true")) {
        status = "success";
        form.reset();
      } else {
        status = "error";
      }
    } catch {
      status = "error";
    }
  }
</script>

<!-- action/method are a no-JS fallback: if the form is submitted before hydration it still reaches formsubmit -->
<form onsubmit={handleSubmit} action="https://formsubmit.co/{email}" method="POST" class="card p-6 sm:p-8">
  <input type="hidden" name="_subject" value={c.subject} />
  <!-- Honeypot: humans never see or fill this, spam bots do; formsubmit drops those submissions -->
  <input type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true" class="hidden" />
  <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
    <div>
      <label for="name" class="mb-1.5 block text-sm font-medium">{c.name}</label>
      <input id="name" name="name" required autocomplete="name" placeholder={c.namePh} class="field" />
    </div>
    <div>
      <label for="email" class="mb-1.5 block text-sm font-medium">Email</label>
      <input id="email" name="email" type="email" required autocomplete="email" placeholder={c.emailPh} class="field" />
    </div>
    <div class="sm:col-span-2">
      <label for="subject" class="mb-1.5 block text-sm font-medium">{c.topic}</label>
      <input id="subject" name="subject" required placeholder={c.topicPh} class="field" />
    </div>
    <div class="sm:col-span-2">
      <label for="message" class="mb-1.5 block text-sm font-medium">{c.message}</label>
      <textarea
        id="message"
        name="message"
        required
        rows="6"
        placeholder={c.messagePh}
        class="field resize-y"
      ></textarea>
    </div>
  </div>

  <div class="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
    <p class="text-xs text-subtle">{c.reply}</p>
    <button type="submit" disabled={status === "sending"} class="btn-accent">
      {#if status === "sending"}
        {@html withClass(LoaderCircle, "h-4 w-4 animate-spin")} {c.sending}
      {:else}
        {@html withClass(Send)} {c.send}
      {/if}
    </button>
  </div>

  <div aria-live="polite">
    {#if status === "success"}
      <p class="mt-5 flex items-center gap-2 rounded-xl border border-success/30 bg-success/10 px-4 py-3 text-sm text-success">
        {@html withClass(CircleCheck, "h-4 w-4 shrink-0")} {c.ok}
      </p>
    {:else if status === "error"}
      <p class="mt-5 flex items-center gap-2 rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">
        {@html withClass(CircleAlert, "h-4 w-4 shrink-0")} {c.fail}
      </p>
    {/if}
  </div>
</form>
