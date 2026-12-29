import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ApprovalCard } from "@/components/ui/approval-card";
import { CrewChip } from "@/components/ui/avatar";
import { BugCard } from "@/components/ui/bug-card";
import { Button, IconButton } from "@/components/ui/button";
import { CodeBox } from "@/components/ui/code-box";
import { Checkbox, TextArea, TextInput } from "@/components/ui/field";
import { ChevronRightIcon, CloseIcon } from "@/components/ui/icons";
import { KeyCap } from "@/components/ui/key-cap";
import { LiveTile } from "@/components/ui/live-tile";
import { Panel, PanelTitle } from "@/components/ui/panel";
import { SegmentedTabs } from "@/components/ui/segmented-tabs";
import { SpeechBubble } from "@/components/ui/speech-bubble";
import { StatusPill } from "@/components/ui/status-pill";
import { CachedTag, SeverityTag, ViewTag } from "@/components/ui/tags";
import { Toast } from "@/components/ui/toast";
import { RunPill, TopBar } from "@/components/ui/top-bar";
import { cx } from "@/lib/cx";
import { SampleCart, SampleSignIn } from "./samples";
import { readColors } from "./tokens";

export const metadata: Metadata = { title: "Design system · Night Shift" };

export default function DesignSystemPage() {
  // A tool for us, not a page for users.
  if (process.env.NODE_ENV !== "development") notFound();

  return (
    <main className="mx-auto flex w-full max-w-page flex-col gap-4 p-4 sm:p-gutter">
      <TopBar
        links={[
          { label: "Shifts", href: "#", current: true },
          { label: "Reports", href: "#" },
          { label: "Schedules", href: "#" },
          { label: "Apps", href: "#" },
        ]}
        status={<RunPill label="Testing your app" time="04:12" bugs={3} />}
        user="N"
      />

      <div className="grid gap-4 lg:grid-cols-hero">
        <Hero />
        <LiveTile
          who="skeptic"
          status="working"
          tag={<ViewTag view="live" />}
          host="yourapp.com"
          path="/sign-in"
          now="Trying to sign in with an empty email."
        >
          <SampleSignIn />
        </LiveTile>
      </div>

      <div className="grid gap-4 lg:grid-cols-tokens">
        <Colors />
        <Typography />
      </div>

      <div className="grid gap-4 lg:grid-cols-controls">
        <Buttons />
        <StatusAndTags />
        <FormElements />
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-cards">
        <Panel title="Report card">
          <BugCard
            severity="high"
            who="accountant"
            title="Cart total ignores the discount code"
            expected="$100.00 − 10% = $90.00"
            got="$100.00, no discount"
            screenshot={<SampleCart />}
            actions={
              <>
                <Button variant="primary" size="sm">
                  Copy fix prompt
                </Button>
                <Button size="sm">Replay</Button>
              </>
            }
          />
        </Panel>
        <Panel title="Approval">
          <ApprovalCard amount="$90.00" note="Enforced in code.">
            The Regular wants to pay
            <br />
            on Stripe test mode
          </ApprovalCard>
        </Panel>
        <Panel title="Hand-off">
          <div className="flex flex-col gap-4">
            <CodeBox
              label="Code from the test inbox"
              code="424 242"
              action={
                <Button variant="amber" size="sm">
                  Take over
                </Button>
              }
            />
            <SpeechBubble typing>Your report is being prepared, Noor</SpeechBubble>
          </div>
        </Panel>
        <SpacingAndRadius />
      </div>

      <MoreStates />
    </main>
  );
}

function Hero() {
  return (
    <section className="glass relative flex flex-col rounded-panel px-8.5 pt-6.5 pb-8">
      <Corners />
      <ul className="mb-4 flex flex-wrap gap-x-4 gap-y-2 font-mono text-mono font-medium tracking-label text-faint uppercase sm:absolute sm:top-7.5 sm:right-7.5 sm:mb-0 sm:flex-col sm:text-right">
        <li>Components</li>
        <li>Tokens</li>
        <li>States</li>
        <li className="text-paper">Est. 02:00</li>
      </ul>
      <h1 className="font-serif text-hero font-light">
        Design system
        <br />
        <em className="text-amber-pale">for the night shift.</em>
      </h1>
      <p className="mt-5 font-mono text-label font-medium tracking-caption text-balance text-amber/64 uppercase">
        The visual language of Night Shift
      </p>
      <p className="mt-2.5 max-w-text text-intro text-dim">
        A warehouse at 2 AM, tungsten and moonlight. Frosted glass floats above
        the scene. One accent, amber, means &quot;you&apos;re needed&quot;.
      </p>
    </section>
  );
}

function Corners() {
  return [
    "top-3.5 left-3.5 border-t border-l",
    "top-3.5 right-3.5 border-t border-r",
    "bottom-3.5 left-3.5 border-b border-l",
    "right-3.5 bottom-3.5 border-r border-b",
  ].map((corner) => (
    <span
      key={corner}
      aria-hidden
      className={cx("absolute size-5.5 border-faint", corner)}
    />
  ));
}

function Colors() {
  const color = readColors();
  const swatches = [
    { name: "Night", look: "bg-night", lines: [color("night"), "page"] },
    { name: "Glass", look: "glass-fill", lines: ["white 14→5%", "blur 24"] },
    { name: "Paper", look: "bg-paper", lines: [color("paper"), "text"] },
    { name: "Amber", look: "bg-amber", lines: [color("amber"), "needs you"] },
    { name: "Green", look: "bg-green", lines: [color("green"), "working · done"] },
    { name: "Red", look: "bg-red", lines: [color("red"), "bugs · live"] },
  ];
  return (
    <Panel title="Color palette" note="One accent: amber = you're needed">
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
        {swatches.map(({ name, look, lines }) => (
          <li key={name}>
            <div className={cx("h-17.5 rounded-control border border-stroke-soft", look)} />
            <p className="mt-2 text-body font-semibold">{name}</p>
            <p className="mt-2 font-mono text-tag leading-tight text-faint">
              {lines[0]}
              <br />
              {lines[1]}
            </p>
          </li>
        ))}
      </ul>
      <div className="mt-5 mb-2.5">
        <PanelTitle>The crew</PanelTitle>
      </div>
      <div className="flex flex-wrap gap-2.5">
        <CrewChip who="regular" detail={color("regular")} />
        <CrewChip who="skeptic" detail={color("skeptic")} />
        <CrewChip who="accountant" detail={color("accountant")} />
        <CrewChip who="commuter" needsYou />
        <CrewChip who="lead" detail={color("lead")} />
      </div>
    </Panel>
  );
}

function Typography() {
  const families = [
    {
      look: "font-serif text-specimen font-light",
      name: "Fraunces 300",
      use: "Display, headings, the tester's \"now\" line, money",
    },
    {
      look: "font-sans text-specimen-sm font-semibold",
      name: "Inter 400 · 500 · 600",
      use: "Everything you click or read in the UI",
    },
    {
      look: "font-mono text-display font-medium",
      name: "JetBrains Mono 500",
      use: "Labels, codes, URLs, timers, tags",
    },
  ];
  const styles = [
    {
      look: "font-serif text-display font-light",
      sample: "Mission control",
      spec: "Display · 34 / 300",
    },
    {
      look: "font-serif text-now",
      sample: "Trying an empty email…",
      spec: "Now line · 19 / 400",
    },
    {
      look: "text-title font-semibold",
      sample: "Sign-in accepts an empty email",
      spec: "Title · 15 / 600",
    },
    {
      look: "text-body text-dim",
      sample: "Body text for steps and details.",
      spec: "Body · 13 / 400",
    },
  ];
  return (
    <Panel title="Typography" note="3 families">
      <ul className="flex flex-col gap-3.5">
        {families.map(({ look, name, use }) => (
          <li key={name} className="flex items-center gap-4">
            <span aria-hidden className={cx("w-22 shrink-0", look)}>
              Aa
            </span>
            <span>
              <span className="block text-body font-semibold">{name}</span>
              <span className="block text-label text-dim">{use}</span>
            </span>
          </li>
        ))}
      </ul>
      <ul className="mt-4 flex flex-col gap-1.5 border-t border-stroke pt-4">
        {styles.map(({ look, sample, spec }) => (
          <li
            key={spec}
            className="grid items-center gap-x-4 sm:grid-cols-2"
          >
            <span className={look}>{sample}</span>
            <span className="font-mono text-mono text-faint">{spec}</span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

function Buttons() {
  return (
    <Panel title="Buttons">
      <div className="flex flex-wrap items-center gap-2.5">
        <Button variant="primary">Start shift</Button>
        <Button variant="amber">Take over</Button>
        <Button>Pause</Button>
        <Button data-preview="hover">Hover</Button>
        <Button data-preview="focus">Focus</Button>
        <Button disabled>Disabled</Button>
        <Button variant="primary" size="sm">
          Copy fix prompt
        </Button>
        <Button size="sm">Replay</Button>
        <IconButton label="Close">
          <CloseIcon className="size-4.5" />
        </IconButton>
        <IconButton label="Next">
          <ChevronRightIcon className="size-4" />
        </IconButton>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3.5">
        <Button variant="primary" size="lg">
          Start the shift
        </Button>
        <span className="flex gap-1">
          {["W", "A", "S", "D"].map((key) => (
            <KeyCap key={key}>{key}</KeyCap>
          ))}
        </span>
      </div>
    </Panel>
  );
}

function StatusAndTags() {
  return (
    <Panel title="Status & tags">
      <div className="flex flex-col items-start gap-3">
        <div className="flex flex-wrap gap-2">
          <StatusPill status="queued" />
          <StatusPill status="working" />
          <StatusPill status="needs" />
          <StatusPill status="paused" />
          <StatusPill status="done" />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ViewTag view="live" />
          <ViewTag view="replay">Step 14</ViewTag>
          <ViewTag view="ended" />
          <CachedTag />
        </div>
        <div className="flex flex-wrap gap-2">
          <SeverityTag severity="high" />
          <SeverityTag severity="medium" />
          <SeverityTag severity="low" />
        </div>
        <Toast
          action={
            <Button variant="amber" size="pill">
              Take over
            </Button>
          }
        >
          <b className="font-semibold">Commuter</b> needs a sign-in code
        </Toast>
      </div>
    </Panel>
  );
}

function FormElements() {
  return (
    <Panel title="Form elements">
      <div className="flex flex-col gap-2.5">
        <TextInput
          label="Your app's link"
          type="url"
          defaultValue="https://yourapp.com"
          data-preview="focus"
        />
        <TextArea
          label="Brief"
          rows={2}
          placeholder="Sign in, add an item to the cart, then check out…"
        />
        <div className="flex flex-wrap gap-x-4.5 gap-y-2">
          <Checkbox label="I own this app" defaultChecked />
          <Checkbox label="Let the Lead write it" />
        </div>
        <SegmentedTabs
          label="Tester details"
          items={[
            { id: "steps", label: "Steps", count: 24 },
            { id: "bugs", label: "Bugs", count: 2, alert: true },
            { id: "session", label: "Session" },
          ]}
        />
      </div>
    </Panel>
  );
}

function SpacingAndRadius() {
  const spaces = [
    { size: "size-2", label: "8" },
    { size: "size-4", label: "16" },
    { size: "size-6", label: "24" },
    { size: "size-8", label: "32" },
  ];
  const radii = [
    { look: "rounded-control", label: "12" },
    { look: "rounded-panel", label: "20" },
    { look: "rounded-pill", label: "pill" },
  ];
  return (
    <Panel title="Spacing & radius">
      <ul className="flex items-end gap-3">
        {spaces.map(({ size, label }) => (
          <li key={label} className="flex flex-col items-center gap-2">
            <span
              className={cx("rounded-tag border border-amber/50 bg-amber/25", size)}
            />
            <span className="font-mono text-tag text-faint">{label}</span>
          </li>
        ))}
      </ul>
      <ul className="mt-4 flex flex-wrap gap-3">
        {radii.map(({ look, label }) => (
          <li key={label} className="flex flex-col items-center gap-2">
            <span className={cx("h-10 w-14 border border-faint bg-layer-soft", look)} />
            <span className="font-mono text-tag text-faint">{label}</span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

/** States the design image leaves out. Every component above also has them live. */
function MoreStates() {
  const states = ["hover", "focus", "pressed"] as const;
  return (
    <Panel title="More states" note="Not in the image">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-3">
          {(["primary", "amber", "ghost"] as const).map((variant) => (
            <div key={variant} className="flex flex-wrap gap-2.5">
              {states.map((state) => (
                <Button
                  key={state}
                  size="sm"
                  variant={variant}
                  data-preview={state}
                  className="capitalize"
                >
                  {state}
                </Button>
              ))}
              <Button size="sm" variant={variant} disabled>
                Disabled
              </Button>
            </div>
          ))}
          <div className="flex flex-wrap gap-2.5">
            {states.map((state) => (
              <IconButton key={state} label={`Close, ${state}`} data-preview={state}>
                <CloseIcon className="size-4.5" />
              </IconButton>
            ))}
            <IconButton label="Close, disabled" disabled>
              <CloseIcon className="size-4.5" />
            </IconButton>
          </div>
          <div className="flex flex-wrap gap-x-4.5 gap-y-2">
            <Checkbox label="Hover" data-preview="hover" />
            <Checkbox label="Focus" data-preview="focus" />
            <Checkbox label="Pressed" data-preview="pressed" />
            <Checkbox label="Disabled" disabled />
            <Checkbox label="Disabled, on" disabled defaultChecked />
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <TextInput label="Hover" placeholder="https://" data-preview="hover" />
          <TextInput label="Disabled" placeholder="https://" disabled />
          <TextInput
            label="Error"
            defaultValue="localhost:3000"
            error="Use a public link. The testers can't open localhost."
          />
          <SegmentedTabs
            label="Tabs with one disabled"
            items={[
              { id: "one", label: "Selected" },
              { id: "two", label: "Normal" },
              { id: "three", label: "Disabled", disabled: true },
            ]}
          />
        </div>
      </div>
    </Panel>
  );
}
