// The enquiry conversation on /get-your-software. The page ships one long
// form that works without JavaScript; this turns it into one question per
// screen, keeps a running summary with a price range, and picks the
// currency from where the visitor is.

import {
  budgetOptions,
  currencyForCountry,
  currencyForTimeZone,
  estimate,
  formatMoney,
  formatRange,
  formatShort,
  isCurrency,
  SIZE_LABELS,
  type Currency,
  type Money,
  type Pricing,
  type SizeKey,
} from "@/lib/pricing"
import type { EnquiryFlow } from "@/lib/sanity/types"

type ClientData = {
  flow: EnquiryFlow
  pricing: Pricing
  timelines: string[]
  notSure: string
  callUrl: string
}

const CURRENCY_KEY = "mds-currency"
const MAX_FILES = 3
const MAX_FILE_BYTES = 10 * 1024 * 1024
const FILE_TYPES = /\.(pdf|docx?|xlsx?|csv|png|jpe?g|webp)$/i
const AUTO_ADVANCE_MS = 260

function init() {
  const formEl = document.getElementById(
    "enquiry-form"
  ) as HTMLFormElement | null
  const dataEl = document.getElementById("enquiry-data")
  if (!formEl || !dataEl || formEl.dataset.enhanced === "true") return
  const form: HTMLFormElement = formEl
  const data = JSON.parse(dataEl.textContent ?? "{}") as ClientData
  const { flow, pricing } = data

  const $ = <T extends Element>(sel: string, root: ParentNode = document) =>
    root.querySelector<T>(sel)
  const $$ = <T extends Element>(sel: string, root: ParentNode = document) =>
    Array.from(root.querySelectorAll<T>(sel))

  const steps = new Map(
    $$<HTMLElement>(".step", form).map((el) => [el.dataset.step!, el])
  )
  const progress = $<HTMLOListElement>("[data-progress]")!
  const footer = $<HTMLElement>("[data-flow-footer]", form)!
  const backButton = $<HTMLButtonElement>("[data-back]", form)!
  const summary = $<HTMLElement>("[data-summary]")!
  const summaryEmpty = $<HTMLElement>("[data-summary-empty]")!
  const estimateBox = $<HTMLElement>("[data-estimate]")!
  const estimateNote = $<HTMLElement>("[data-estimate-note]")
  const mobileBar = $<HTMLElement>("[data-mobile-estimate]")!
  const sentPanel = $<HTMLElement>("[data-sent]")!
  const status = $<HTMLElement>("#enquiry-status")!
  const submit = $<HTMLButtonElement>('button[type="submit"]', form)!
  const fileInput = $<HTMLInputElement>("#files", form)!
  const fileList = $<HTMLUListElement>("[data-file-list]", form)!
  const fileError = $<HTMLElement>("[data-file-error]", form)!
  const countrySelect = $<HTMLSelectElement>("#country", form)!
  const routeInput = $<HTMLInputElement>('input[name="route"]', form)!

  // ---- state -------------------------------------------------------------
  let route: "project" | "question" = "project"
  let current = "hello"
  const visited = new Set<string>(["hello"])
  let files: File[] = []
  let currency: Currency = "gbp"
  let currencySource: "guess" | "region" | "country" | "user" = "guess"
  let detectedCountry = ""

  const value = (name: string) =>
    (
      form.elements.namedItem(name) as HTMLInputElement | RadioNodeList | null
    )?.value?.trim() ?? ""
  const checkedExtras = () =>
    $$<HTMLInputElement>('input[name="extras"]:checked', form).map((i) =>
      pricing.extras.find((e) => e._key === i.value)!
    )
  const selectedType = () =>
    pricing.projectTypes.find((t) => t.label === value("type"))
  const firstName = () => value("name").split(/\s+/)[0] ?? ""
  const currentEstimate = () =>
    estimate(selectedType(), value("size"), checkedExtras(), currency)

  // ---- order of questions ------------------------------------------------
  function order(): string[] {
    if (route === "question") return ["hello", "name", "question", "email"]
    const list = ["hello", "name", "company", "type"]
    const typeKnown = Boolean(selectedType())
    if (typeKnown) list.push("size")
    if (typeKnown && value("size") && value("size") !== "unsure")
      list.push("extras")
    list.push("budget", "timing", "brief", "email")
    return list
  }

  // ---- lead-in lines -----------------------------------------------------
  function fill(text: string | undefined): string {
    if (!text) return ""
    const est = currentEstimate()
    if (text.includes("{estimate}") && !est) return ""
    return text
      .replaceAll("{name}", firstName())
      .replaceAll("{type}", value("type"))
      .replaceAll("{estimate}", est?.label ?? "")
  }

  // ---- currency-dependent text -------------------------------------------
  function renderMoney() {
    for (const el of $$<HTMLElement>("[data-money]")) {
      const m = JSON.parse(el.dataset.money!) as Money
      el.textContent = formatMoney(m[currency], currency)
    }
    for (const el of $$<HTMLElement>("[data-range]")) {
      const r = JSON.parse(el.dataset.range!) as {
        min: Money
        max: Money
        openEnded: boolean
        prefix?: string
      }
      el.textContent = `${r.prefix ?? ""}${formatRange(
        r.min[currency],
        r.max[currency],
        currency,
        r.openEnded
      )}`
    }
    for (const extra of pricing.extras) {
      const el = $(`[data-extra-price="${extra._key}"]`, form)
      if (el)
        el.textContent = `+${formatShort(extra.min[currency], currency)}–${formatShort(extra.max[currency], currency)}`
    }
    for (const btn of $$<HTMLButtonElement>("[data-currency]")) {
      btn.setAttribute(
        "aria-pressed",
        String(btn.dataset.currency === currency)
      )
    }
    renderBudget()
    renderSummary()
  }

  function renderBudget() {
    const wrap = $<HTMLElement>("[data-budget-options]", form)!
    const type =
      selectedType() ??
      pricing.projectTypes.find((t) => t.label === "Custom software") ??
      pricing.projectTypes[0]
    const labels = [
      ...budgetOptions(type.budgetBands, currency),
      "Help me scope it",
    ]
    const inputs = $$<HTMLInputElement>('input[name="budget"]', wrap)
    const checkedIndex = inputs.findIndex((i) => i.checked)
    const template = wrap.querySelector("label")!
    wrap.replaceChildren(
      ...labels.map((label, index) => {
        const node = template.cloneNode(true) as HTMLLabelElement
        const input = node.querySelector("input")!
        input.value = label
        input.checked = index === checkedIndex && checkedIndex !== -1
        node.querySelector("span")!.textContent = label
        return node
      })
    )
    const note = $<HTMLElement>("[data-currency-note]", form)!
    const names: Record<Currency, string> = {
      gbp: "pounds",
      usd: "US dollars",
      eur: "euros",
    }
    note.textContent = `Shown in ${names[currency]}. You can switch currency in your summary.`
    note.hidden = false
  }

  function renderSizes() {
    const type = selectedType()
    if (!type) return
    for (const size of type.sizes) {
      const desc = $(`[data-size-desc="${size.key}"]`, form)
      const weeks = $(`[data-size-weeks="${size.key}"]`, form)
      if (desc) desc.textContent = size.description
      if (weeks) weeks.textContent = `${size.weeksMin}–${size.weeksMax} wks`
    }
  }

  function setCurrency(next: Currency, source: typeof currencySource) {
    const rank = { guess: 0, region: 1, country: 2, user: 3 }
    if (rank[source] < rank[currencySource]) return
    currencySource = source
    if (source === "user") localStorage.setItem(CURRENCY_KEY, next)
    if (next === currency) return
    currency = next
    renderMoney()
  }

  // ---- summary -----------------------------------------------------------
  function renderSummary() {
    const rows: [string, string, string, boolean?][] = []
    const add = (label: string, text: string, step: string, mono = false) => {
      // Only answers they've reached: a country guessed from their location
      // shouldn't appear before they've seen the question.
      if (text && visited.has(step)) rows.push([label, text, step, mono])
    }
    add("Name", value("name"), "name")
    if (route === "project") {
      add("Company", value("company"), "company")
      const country = countrySelect.selectedOptions[0]
      if (countrySelect.value)
        add("Based in", country?.textContent ?? "", "company")
      add("Building", value("type"), "type")
      const size = value("size")
      if (size)
        add(
          "Size",
          size === "unsure" ? "Not sure" : SIZE_LABELS[size as SizeKey],
          "size"
        )
      const extras = checkedExtras().map((e) => e.short)
      if (extras.length)
        add(
          "Extras",
          extras.join(", ").replace(/^./, (c) => c.toUpperCase()),
          "extras"
        )
      add("Budget", value("budget"), "budget", true)
      add(
        "Start",
        value("startMonth")
          ? monthLabel(value("startMonth"))
          : value("timeline"),
        "timing"
      )
      const brief = value("message")
      if (brief)
        add(
          "Brief",
          `“${brief.length > 70 ? brief.slice(0, 68) + "…" : brief}”`,
          "brief"
        )
      if (files.length)
        add("Files", files.map((f) => f.name).join(", "), "brief")
    } else {
      const q = value("question")
      if (q)
        add(
          "Question",
          `“${q.length > 70 ? q.slice(0, 68) + "…" : q}”`,
          "question"
        )
    }

    summary.replaceChildren(
      ...rows.map(([label, text, step, mono]) => {
        const row = document.createElement("div")
        row.className =
          "grid grid-cols-[120px_minmax(0,1fr)] items-start gap-4 border-t border-peach py-2.5"
        const dt = document.createElement("dt")
        dt.className = "pt-0.5 text-sm text-mute"
        dt.textContent = label
        const dd = document.createElement("dd")
        const edit = document.createElement("button")
        edit.type = "button"
        edit.className = `text-left hover:text-brand-red hover:underline underline-offset-4 ${mono ? "font-mono text-sm" : "text-base"}`
        edit.textContent = text
        edit.setAttribute("aria-label", `${label}: ${text}. Change`)
        edit.addEventListener("click", () => show(step))
        dd.append(edit)
        row.append(dt, dd)
        return row
      })
    )
    summaryEmpty.hidden = rows.length > 0

    const est = route === "project" ? currentEstimate() : undefined
    estimateBox.hidden = !est
    if (estimateNote) estimateNote.hidden = !est
    mobileBar.hidden = !est || !sentPanel.hidden
    if (est) {
      $("[data-estimate-total]")!.textContent = est.label
      $("[data-estimate-weeks]")!.textContent =
        `${est.weeks}, after a 2-week Shape sprint`
      $("[data-mobile-total]")!.textContent = est.label
    }
  }

  const monthLabel = (ym: string) => {
    const [y, m] = ym.split("-").map(Number)
    if (!y || !m) return ym
    return new Date(y, m - 1, 1).toLocaleDateString("en-GB", {
      month: "long",
      year: "numeric",
    })
  }

  // ---- navigation --------------------------------------------------------
  function renderProgress() {
    const list = order()
    const index = list.indexOf(current)
    progress.replaceChildren(
      ...list.map((_, i) => {
        const li = document.createElement("li")
        li.className =
          i < index
            ? "size-3 border-2 border-peach bg-cream"
            : i === index
              ? "size-3 bg-brand-red"
              : "size-3 border border-hairline bg-cream"
        return li
      })
    )
  }

  function show(name: string, focus = true) {
    const el = steps.get(name)
    if (!el) return
    for (const s of steps.values()) delete s.dataset.current
    el.dataset.current = ""
    current = name
    visited.add(name)
    const lead = $<HTMLElement>("[data-lead]", el)
    const key = name as keyof EnquiryFlow
    if (lead && key !== "briefTips") {
      const text = fill((flow[key] as { lead?: string } | undefined)?.lead)
      lead.textContent = text
      lead.hidden = !text
    }
    footer.classList.toggle("hidden", name === "hello")
    footer.classList.toggle("flex", name !== "hello")
    renderProgress()
    renderSummary()
    if (focus) {
      const target =
        el.querySelector<HTMLElement>(
          "input:not([type=hidden]):not([type=radio]):not([type=checkbox]), textarea"
        ) ?? el.querySelector<HTMLElement>("h2")
      target?.focus({ preventScroll: true })
      if (window.scrollY > el.getBoundingClientRect().top + window.scrollY - 80)
        document.getElementById("enquiry")?.scrollIntoView({ block: "start" })
    }
  }

  function validate(name: string): boolean {
    const el = steps.get(name)!
    const required = $$<HTMLInputElement>(
      "input[required], textarea[required]",
      el
    )
    for (const input of required) {
      if (!input.reportValidity()) return false
    }
    if (name === "question" && !value("question")) {
      const q = $<HTMLTextAreaElement>("#questionText", form)!
      q.setCustomValidity("Please write your question.")
      q.reportValidity()
      q.setCustomValidity("")
      return false
    }
    return true
  }

  function next() {
    if (!validate(current)) return
    const list = order()
    const i = list.indexOf(current)
    if (i < list.length - 1) show(list[i + 1])
  }

  function back() {
    const list = order()
    const i = list.indexOf(current)
    if (i > 0) show(list[i - 1])
  }

  // ---- files -------------------------------------------------------------
  function addFiles(incoming: FileList | File[]) {
    fileError.textContent = ""
    for (const file of Array.from(incoming)) {
      if (files.length >= MAX_FILES) {
        fileError.textContent = `Up to ${MAX_FILES} files.`
        break
      }
      if (!FILE_TYPES.test(file.name)) {
        fileError.textContent = `${file.name} isn't a PDF, Word, Excel or image file.`
        continue
      }
      if (file.size > MAX_FILE_BYTES) {
        fileError.textContent = `${file.name} is over 10 MB.`
        continue
      }
      files.push(file)
    }
    fileInput.value = ""
    renderFiles()
  }

  function renderFiles() {
    fileList.replaceChildren(
      ...files.map((file, index) => {
        const li = document.createElement("li")
        li.className = "flex items-center gap-3 border-t border-peach py-2.5"
        const name = document.createElement("span")
        name.className = "min-w-0 flex-1 truncate font-mono text-[13px]"
        name.textContent = file.name
        const size = document.createElement("span")
        size.className = "font-mono text-[13px] text-mute"
        size.textContent =
          file.size > 1024 * 1024
            ? `${(file.size / 1048576).toFixed(1)} MB`
            : `${Math.ceil(file.size / 1024)} KB`
        const remove = document.createElement("button")
        remove.type = "button"
        remove.className = "text-sm text-brand-red underline underline-offset-4"
        remove.textContent = "Remove"
        remove.setAttribute("aria-label", `Remove ${file.name}`)
        remove.addEventListener("click", () => {
          files.splice(index, 1)
          renderFiles()
        })
        li.append(name, size, remove)
        return li
      })
    )
    renderSummary()
  }

  // ---- submit ------------------------------------------------------------
  async function send(event: SubmitEvent) {
    event.preventDefault()
    if (!validate("email")) return
    const body = new FormData(form)
    body.delete("files")
    for (const file of files) body.append("files", file)
    body.set("route", route)
    body.set("currency", currency)
    if (detectedCountry) body.set("detectedCountry", detectedCountry)
    if (route === "project") {
      const est = currentEstimate()
      if (est) {
        body.set("estimate", est.label)
        body.set("estimateWeeks", est.weeks)
      }
      body.set(
        "extrasLabels",
        checkedExtras()
          .map((e) => e.short)
          .join(", ")
      )
      body.set(
        "countryName",
        countrySelect.selectedOptions[0]?.textContent ?? ""
      )
      if (value("startMonth"))
        body.set("timeline", monthLabel(value("startMonth")))
    } else {
      body.set("message", value("question"))
      for (const k of [
        "type",
        "size",
        "extras",
        "budget",
        "timeline",
        "company",
        "country",
      ])
        body.delete(k)
    }

    submit.disabled = true
    const label = $<HTMLElement>("[data-label]", submit)!
    label.textContent = files.length ? "Uploading…" : "Sending…"
    status.className = "text-sm text-ink/70"
    status.textContent = ""
    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body,
      })
      const result = (await response.json().catch(() => null)) as {
        error?: string
      } | null
      if (!response.ok)
        throw new Error(
          result?.error ?? "Something went wrong. Please try again."
        )
      showSent()
    } catch (error) {
      status.className = "text-sm text-brand-red"
      status.textContent =
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
    } finally {
      submit.disabled = false
      label.textContent = "Send enquiry"
    }
  }

  function showSent() {
    form.hidden = true
    progress.classList.add("hidden")
    progress.classList.remove("flex")
    const heading = $<HTMLElement>("#q-sent")!
    heading.textContent = fill(flow.sent.question)
    sentPanel.hidden = false
    $<HTMLElement>("[data-summary-title]")!.textContent = "What you sent"
    for (const s of $$<HTMLButtonElement>("[data-summary] button"))
      s.disabled = true
    mobileBar.hidden = true
    heading.focus()
  }

  // ---- wire up -----------------------------------------------------------
  form.dataset.enhanced = "true"
  form.noValidate = true
  // "Add files" and drag-and-drop replace the browser's own file button.
  fileInput.classList.add("sr-only")
  progress.classList.remove("hidden")
  progress.classList.add("flex")
  for (const el of $$<HTMLElement>(
    "[data-next], [data-step='hello'], [data-step='question'], [data-currency-switch]"
  )) {
    el.hidden = false
    if (el.matches("[data-currency-switch]")) el.classList.remove("hidden")
    if (el.matches("[data-currency-switch]")) el.classList.add("flex")
  }

  for (const btn of $$<HTMLButtonElement>("[data-route]", form)) {
    btn.addEventListener("click", () => {
      route = btn.dataset.route === "question" ? "question" : "project"
      routeInput.value = route
      next()
    })
  }
  for (const btn of $$<HTMLButtonElement>("[data-next]", form))
    btn.addEventListener("click", next)
  backButton.addEventListener("click", back)

  form.addEventListener("keydown", (event) => {
    const target = event.target as HTMLElement
    if (
      event.key !== "Enter" ||
      target.tagName === "TEXTAREA" ||
      target.tagName === "BUTTON"
    )
      return
    if (current === "email") return
    event.preventDefault()
    next()
  })

  // Single-choice answers move on by themselves; picking the same one again
  // (after going back) does too.
  for (const stepEl of $$<HTMLElement>(".step[data-auto]", form)) {
    stepEl.addEventListener("click", (event) => {
      const input = (event.target as HTMLElement)
        .closest("label")
        ?.querySelector<HTMLInputElement>("input[type=radio]")
      if (!input) return
      window.setTimeout(() => {
        if (!input.checked || current !== stepEl.dataset.step) return
        if (input.name === "type") {
          renderSizes()
          renderBudget()
        }
        if (input.name === "timeline") {
          const month = $<HTMLInputElement>("#startMonth", form)!
          month.value = ""
        }
        next()
      }, AUTO_ADVANCE_MS)
    })
  }

  form.addEventListener("input", (event) => {
    const target = event.target as HTMLInputElement
    if (target.name === "startMonth" && target.value) {
      for (const r of $$<HTMLInputElement>('input[name="timeline"]', form))
        r.checked = false
    }
    renderSummary()
  })
  form.addEventListener("change", (event) => {
    const target = event.target as HTMLInputElement
    if (event.target === countrySelect && countrySelect.value) {
      setCurrency(currencyForCountry(countrySelect.value), "country")
    }
    if (target.name === "type") renderSizes()
    if (target === fileInput && fileInput.files) addFiles(fileInput.files)
    renderSummary()
  })

  const drop = $<HTMLElement>("[data-drop]", form)!
  drop.addEventListener("dragover", (e) => {
    e.preventDefault()
    drop.dataset.over = ""
  })
  drop.addEventListener("dragleave", () => delete drop.dataset.over)
  drop.addEventListener("drop", (e) => {
    e.preventDefault()
    delete drop.dataset.over
    if (e.dataTransfer?.files) addFiles(e.dataTransfer.files)
  })

  for (const btn of $$<HTMLButtonElement>("[data-currency]")) {
    btn.addEventListener("click", () => {
      if (isCurrency(btn.dataset.currency))
        setCurrency(btn.dataset.currency, "user")
    })
  }

  form.addEventListener("submit", send)
  $<HTMLButtonElement>("[data-restart]")?.addEventListener("click", () => {
    form.reset()
    files = []
    renderFiles()
    visited.clear()
    route = "project"
    sentPanel.hidden = true
    form.hidden = false
    $<HTMLElement>("[data-summary-title]")!.textContent = "Your project"
    show("hello")
  })

  // ---- currency: stored choice, then a guess, then where they are ---------
  const stored = localStorage.getItem(CURRENCY_KEY)
  if (isCurrency(stored)) {
    currency = stored
    currencySource = "user"
  } else {
    currency = currencyForTimeZone(
      Intl.DateTimeFormat().resolvedOptions().timeZone
    )
  }
  renderMoney()
  renderSizes()
  show("hello", false)

  fetch("/api/region", { headers: { Accept: "application/json" } })
    .then((r) => (r.ok ? r.json() : null))
    .then((region: { country?: string } | null) => {
      if (!region?.country) return
      detectedCountry = region.country
      if (
        !countrySelect.value &&
        countrySelect.querySelector(`option[value="${region.country}"]`)
      ) {
        countrySelect.value = region.country
      }
      setCurrency(currencyForCountry(region.country), "region")
      renderSummary()
    })
    .catch(() => {})
}

init()
document.addEventListener("astro:page-load", init)
