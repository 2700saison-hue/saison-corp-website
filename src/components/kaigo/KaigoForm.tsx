"use client";

import { useState } from "react";
import { CheckCircle } from "lucide-react";
import { Turnstile } from "@marsidev/react-turnstile";
import { trackContactSubmit } from "@/components/seo/GoogleAnalytics";

const TOPICS = ["職員の採用", "利用者さんの募集", "施設の雰囲気を伝えたい", "SNSの更新が止まっている", "まだ決まっていない"];

const input =
  "w-full rounded-2xl border-2 border-[#E8DCCB] bg-white px-4 py-3.5 text-base text-[#453A30] placeholder-[#B4A595] focus:border-[#B8532B] focus:outline-none";

function Label({ text, required }: { text: string; required?: boolean }) {
  return (
    <span className="mb-2 flex items-center gap-2 font-bold">
      {text}
      <span className={`rounded-md px-2 text-xs leading-6 ${required ? "bg-[#B8532B] text-white" : "bg-[#EFE7DA] text-[#6B5D50]"}`}>
        {required ? "必ず" : "任意"}
      </span>
    </span>
  );
}

export default function KaigoForm() {
  const [topics, setTopics] = useState<string[]>([]);
  const [token, setToken] = useState<string | null>(null);
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    if (get("website_url")) return; // ボット対策の隠し欄
    if (!token) {
      setError("人間確認が終わっていません。少し待ってから、もう一度押してください。");
      return;
    }
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyName: get("companyName"),
          name: get("name"),
          email: get("email"),
          phone: get("phone") || undefined,
          contactPref: get("contactPref"),
          service: ["ドラマ型SNS動画", ...topics, "介護施設ページから"].join(", "),
          message: get("message") || `相談したいこと：${topics.join("、") || "（選択なし）"}`,
          turnstileToken: token,
        }),
      });
      if (!res.ok) {
        const json = await res.json().catch(() => null);
        throw new Error(json?.error);
      }
      trackContactSubmit("kaigo");
      setState("done");
    } catch (err) {
      setError((err instanceof Error && err.message) || "送れませんでした。お電話（090-1251-6837）でもご相談いただけます。");
      setState("idle");
    }
  };

  if (state === "done") {
    return (
      <div role="status" className="rounded-3xl bg-white p-10 text-center shadow-[0_4px_20px_rgba(120,90,60,0.08)]">
        <CheckCircle className="mx-auto mb-4 h-14 w-14 text-[#4F7F5E]" />
        <p className="text-2xl font-black mb-3">送信できました</p>
        <p>ありがとうございます。48時間以内にご連絡します。</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-6 rounded-3xl bg-white p-5 sm:p-10 shadow-[0_4px_20px_rgba(120,90,60,0.08)]">
      <fieldset>
        <legend className="mb-3 font-bold">相談したいこと（押すだけで選べます）</legend>
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((t) => {
            const on = topics.includes(t);
            return (
              <button
                key={t}
                type="button"
                aria-pressed={on}
                onClick={() => setTopics((p) => (on ? p.filter((x) => x !== t) : [...p, t]))}
                className={`rounded-full border-2 px-4 py-2 text-[15px] font-bold transition-colors ${on ? "border-[#4F7F5E] bg-[#4F7F5E] text-white" : "border-[#E8DCCB] bg-white hover:border-[#4F7F5E]"}`}
              >
                {on ? "✓ " : ""}{t}
              </button>
            );
          })}
        </div>
      </fieldset>
      <label className="block">
        <Label text="施設・法人のお名前" required />
        <input className={input} name="companyName" required autoComplete="organization" placeholder="例：社会福祉法人〇〇会" />
      </label>
      <label className="block">
        <Label text="あなたのお名前" required />
        <input className={input} name="name" required autoComplete="name" placeholder="例：山田 花子" />
      </label>
      <label className="block">
        <Label text="メールアドレス" required />
        <input className={input} type="email" name="email" required autoComplete="email" placeholder="例：info@example.jp" />
      </label>
      <label className="block">
        <Label text="電話番号" />
        <input className={input} type="tel" name="phone" autoComplete="tel" pattern="[0-9+() \-]*" placeholder="例：03-0000-0000" />
      </label>
      <fieldset>
        <legend className="mb-2 font-bold">ご連絡の方法</legend>
        <div className="flex gap-6">
          {[["phone", "電話がよい"], ["email", "メールがよい"]].map(([v, l]) => (
            <label key={v} className="flex items-center gap-2">
              <input type="radio" name="contactPref" value={v} defaultChecked={v === "phone"} className="h-5 w-5 accent-[#B8532B]" />
              {l}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="block">
        <Label text="くわしい内容" />
        <textarea className={input} name="message" rows={4} placeholder="ひとことでも大丈夫です" />
      </label>
      <input name="website_url" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      <Turnstile
        siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "1x00000000000000000000AA"}
        onSuccess={setToken}
        onExpire={() => setToken(null)}
        onError={() => setToken(null)}
        options={{ theme: "light", language: "ja" }}
      />
      {error && <p role="alert" className="font-bold text-[#A32D12]">{error}</p>}
      <button type="submit" disabled={state === "sending"} className="w-full rounded-full bg-[#B8532B] py-4 text-lg font-black text-white hover:bg-[#9F4522] disabled:opacity-60">
        {state === "sending" ? "送っています…" : "この内容で送る（無料）"}
      </button>
    </form>
  );
}
