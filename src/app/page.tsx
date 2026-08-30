"use client";

import { FormEvent, KeyboardEvent, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

type Summary = {
    title: string;
    source: string;
    readingTime: number;
    tldr: string;
    keyPoints: string[];
    summary: string[];
};

type RequestState = "idle" | "loading" | "success";

function ThemeToggle() {
    const toggleTheme = () => {
        const root = document.documentElement;
        const isDark = root.classList.toggle("dark");
        localStorage.setItem("sift-theme", isDark ? "dark" : "light");
    };

    return (
        <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="border border-transparent hover:border-[var(--line)]"
        >
            <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="size-[17px] dark:hidden"
                stroke="currentColor"
                strokeWidth="1.6"
            >
                <circle cx="12" cy="12" r="3.25" />
                <path d="M12 2.5v2M12 19.5v2M21.5 12h-2M4.5 12h-2M18.72 5.28l-1.42 1.42M6.7 17.3l-1.42 1.42M18.72 18.72l-1.42-1.42M6.7 6.7 5.28 5.28" />
            </svg>
            <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="hidden size-[17px] dark:block"
                stroke="currentColor"
                strokeWidth="1.6"
            >
                <path d="M20.2 15.15A8.5 8.5 0 0 1 8.85 3.8 8.5 8.5 0 1 0 20.2 15.15Z" />
            </svg>
        </Button>
    );
}

function Header() {
    return (
        <header className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
            <button
                type="button"
                onClick={() => window.location.reload()}
                className="text-[15px] font-semibold tracking-[-0.03em] transition-opacity hover:opacity-65"
                aria-label="Sift home"
            >
                Sift<span className="text-[var(--accent)]">.</span>
            </button>
            <ThemeToggle />
        </header>
    );
}

function LoadingState() {
    return (
        <div
            className="flex items-center justify-center gap-3 py-5 text-sm text-[var(--muted)]"
            role="status"
        >
            <span>Analyzing article</span>
            <span className="flex gap-1" aria-hidden="true">
                <span className="loading-dot size-1 rounded-full bg-current" />
                <span className="loading-dot size-1 rounded-full bg-current" />
                <span className="loading-dot size-1 rounded-full bg-current" />
            </span>
        </div>
    );
}

function ArticleInput({
    value,
    setValue,
    state,
    error,
    onSubmit,
}: {
    value: string;
    setValue: (value: string) => void;
    state: RequestState;
    error: string;
    onSubmit: () => void;
}) {
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const loading = state === "loading";

    const handleKeyboardSubmit = (event: KeyboardEvent<HTMLTextAreaElement>) => {
        if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
            event.preventDefault();
            onSubmit();
        }
    };

    return (
        <form
            onSubmit={(event: FormEvent) => {
                event.preventDefault();
                onSubmit();
            }}
            className="w-full"
        >
            <div className="article-input rounded-[22px] border bg-[var(--surface)] p-2.5">
                <label htmlFor="article-input" className="sr-only">
                    Article URL or text
                </label>
                <textarea
                    ref={textareaRef}
                    id="article-input"
                    value={value}
                    disabled={loading}
                    onChange={(event) => setValue(event.target.value)}
                    onKeyDown={handleKeyboardSubmit}
                    placeholder="Paste an article URL or text..."
                    rows={7}
                    spellCheck="false"
                    className="block min-h-40 w-full resize-none bg-transparent px-4 pt-4 text-[16px] leading-7 tracking-[-0.01em] text-[var(--foreground)] outline-none placeholder:text-[var(--faint)] disabled:opacity-60 sm:min-h-48 sm:px-5 sm:pt-5 sm:text-[17px]"
                />
                <div className="flex items-center justify-between gap-4 px-1 pb-1 pl-4 sm:pl-5">
                    <span className="hidden text-xs text-[var(--faint)] sm:block">
                        ⌘ Enter
                    </span>
                    <Button
                        type="submit"
                        disabled={loading || !value.trim()}
                        className="ml-auto"
                    >
                        {loading ? "Working" : "Summarize"}
                        {!loading && (
                            <span aria-hidden="true" className="text-base leading-none">
                                →
                            </span>
                        )}
                    </Button>
                </div>
            </div>
            <div className="min-h-12 pt-3 text-center">
                {error ? (
                    <p className="text-sm text-[#a2483d] dark:text-[#e18d82]" role="alert">
                        {error}
                    </p>
                ) : loading ? (
                    <LoadingState />
                ) : (
                    <p className="text-[13px] text-[var(--muted)]">
                        Paste a URL or article text
                    </p>
                )}
            </div>
        </form>
    );
}

function SummaryView({
    summary,
    onNew,
}: {
    summary: Summary;
    onNew: () => void;
}) {
    const [copied, setCopied] = useState(false);

    const copySummary = async () => {
        const content = [
            summary.title,
            `${summary.source} · ${summary.readingTime} min read`,
            "",
            "TL;DR",
            summary.tldr,
            "",
            "Key points",
            ...summary.keyPoints.map((point, index) =>
                `${String(index + 1).padStart(2, "0")}  ${point}`,
            ),
            "",
            "Summary",
            ...summary.summary,
        ].join("\n");

        try {
            await navigator.clipboard.writeText(content);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1800);
        } catch {
            setCopied(false);
        }
    };

    return (
        <article className="result-enter mx-auto w-full max-w-[740px] px-5 pb-24 pt-8 sm:px-8 sm:pt-14">
            <div className="mb-16 flex items-center justify-end gap-1 sm:mb-20">
                <Button variant="ghost" size="compact" onClick={copySummary}>
                    {copied ? "Copied" : "Copy"}
                </Button>
                <Button variant="ghost" size="compact" onClick={onNew}>
                    New summary
                </Button>
            </div>

            <header className="border-b pb-10 sm:pb-12">
                <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                    Article summary
                </p>
                <h1 className="max-w-[680px] text-[clamp(2.2rem,7vw,4.25rem)] font-semibold leading-[0.98] tracking-[-0.055em]">
                    {summary.title}
                </h1>
                <p className="mt-6 text-sm text-[var(--muted)]">
                    {summary.source} <span className="mx-1.5 text-[var(--faint)]">·</span>{" "}
                    {summary.readingTime} min read
                </p>
            </header>

            <section className="border-b py-12 sm:py-16">
                <h2 className="mb-6 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
                    TL;DR
                </h2>
                <p className="text-[clamp(1.45rem,4vw,2rem)] font-medium leading-[1.32] tracking-[-0.035em]">
                    {summary.tldr}
                </p>
            </section>

            <section className="border-b py-12 sm:py-16">
                <h2 className="mb-8 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
                    Key points
                </h2>
                <ol className="space-y-0">
                    {summary.keyPoints.map((point, index) => (
                        <li
                            key={`${index}-${point.slice(0, 20)}`}
                            className="grid grid-cols-[2.5rem_1fr] gap-3 border-t py-5 first:border-t-0 first:pt-0 sm:grid-cols-[3.25rem_1fr] sm:gap-5 sm:py-6"
                        >
                            <span className="pt-1 font-mono text-xs text-[var(--accent)]">
                                {String(index + 1).padStart(2, "0")}
                            </span>
                            <span className="text-[17px] leading-[1.65] tracking-[-0.015em] sm:text-lg">
                                {point}
                            </span>
                        </li>
                    ))}
                </ol>
            </section>

            <section className="py-12 sm:py-16">
                <h2 className="mb-8 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
                    Summary
                </h2>
                <div className="space-y-6 text-[17px] leading-[1.82] tracking-[-0.012em] text-[color-mix(in_srgb,var(--foreground)_88%,var(--muted))] sm:text-[18px]">
                    {summary.summary.map((paragraph, index) => (
                        <p key={`${index}-${paragraph.slice(0, 20)}`}>{paragraph}</p>
                    ))}
                </div>
            </section>

            <div className="mt-4 flex items-center justify-between border-t pt-6">
                <span className="text-sm font-semibold tracking-[-0.03em]">
                    Sift<span className="text-[var(--accent)]">.</span>
                </span>
                <div className="flex gap-1">
                    <Button variant="ghost" size="compact" onClick={copySummary}>
                        {copied ? "Copied" : "Copy"}
                    </Button>
                    <Button variant="ghost" size="compact" onClick={onNew}>
                        New summary
                    </Button>
                </div>
            </div>
        </article>
    );
}

export default function Home() {
    const [input, setInput] = useState("");
    const [state, setState] = useState<RequestState>("idle");
    const [summary, setSummary] = useState<Summary | null>(null);
    const [error, setError] = useState("");

    const summarize = async () => {
        const article = input.trim();
        if (!article || state === "loading") return;

        setError("");
        setState("loading");

        try {
            const response = await fetch("/api/summarize", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ input: article }),
            });
            const data = (await response.json().catch(() => ({}))) as {
                summary?: Summary;
                error?: string;
            };

            if (!response.ok || !data.summary) {
                throw new Error(data.error || "Something went wrong. Please try again.");
            }

            setSummary(data.summary);
            setState("success");
            window.scrollTo({ top: 0, behavior: "smooth" });
        } catch (requestError) {
            setError(
                requestError instanceof Error
                    ? requestError.message
                    : "Something went wrong. Please try again.",
            );
            setState("idle");
        }
    };

    const startNew = () => {
        setSummary(null);
        setInput("");
        setError("");
        setState("idle");
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <div className="min-h-screen bg-[var(--background)]">
            <Header />
            {state === "success" && summary ? (
                <SummaryView summary={summary} onNew={startNew} />
            ) : (
                <main className="mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-[800px] flex-col items-center px-5 pb-20 pt-[clamp(4rem,10vh,7.5rem)] sm:px-8">
                    <div className="mb-10 max-w-[680px] text-center sm:mb-12">
                        <h1 className="text-[clamp(3.4rem,10vw,6.8rem)] font-semibold leading-[0.88] tracking-[-0.072em]">
                            Read less.
                            <br />
                            Understand more.
                        </h1>
                        <p className="mx-auto mt-7 max-w-md text-[16px] leading-7 tracking-[-0.015em] text-[var(--muted)] sm:mt-8 sm:text-[17px]">
                            Turn any article into a clear, concise summary in seconds.
                        </p>
                    </div>
                    <ArticleInput
                        value={input}
                        setValue={setInput}
                        state={state}
                        error={error}
                        onSubmit={summarize}
                    />
                </main>
            )}
        </div>
    );
}
