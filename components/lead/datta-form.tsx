"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { dattaListener } from "../../lib/measurement/client";
import styles from "./datta-form.module.css";

const DATTA_EMBED_URL =
  "https://dattacrm.com.br/form/9adc6a03-9561-4452-a981-d5ca8a61a88c";
const DATTA_PUBLIC_URL =
  "https://form.dattacrm.com.br/form/edrvmleg/saindo-do-aluguel-com-consorcio";
const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "utm_id",
] as const;

function createFormUrls() {
  const url = new URL(DATTA_EMBED_URL);
  const fallback = new URL(DATTA_PUBLIC_URL);
  const search = new URLSearchParams(window.location.search);

  for (const key of UTM_KEYS) {
    const value = search.get(key)?.trim();
    if (value && value.length <= 160 && !/[@:/?#&=]|[\r\n]/.test(value)) {
      url.searchParams.set(key, value);
      fallback.searchParams.set(key, value);
    }
  }

  // Keep campaign attribution while omitting query strings, cookies, click IDs,
  // analytics IDs, and all answers from the lead form.
  url.searchParams.set("page_url", `${window.location.origin}${window.location.pathname}`);
  url.searchParams.set("crm_embed", "1");

  try {
    const referrer = document.referrer ? new URL(document.referrer).origin : "";
    if (referrer) url.searchParams.set("referrer", referrer);
  } catch {
    // A malformed referrer is not needed to receive the lead.
  }

  return { embed: url.toString(), fallback: fallback.toString() };
}

export function DattaForm() {
  const [urls, setUrls] = useState<ReturnType<typeof createFormUrls> | null>(null);
  const embedUrl = urls?.embed;
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    if (!frame.current) return;
    const listener = dattaListener(frame.current, new URL(DATTA_EMBED_URL));
    window.addEventListener("message", listener);
    return () => window.removeEventListener("message", listener);
  }, [embedUrl]);


  // Read the acquisition codes before consent effects sanitize the address.
  useLayoutEffect(() => {
    setUrls(createFormUrls());
  }, []);

  return (
    <div className={styles.embed}>
      {embedUrl ? (
        <iframe ref={frame}
          className={styles.frame}
          title="Formulário para solicitar contato da BM Capital"
          src={embedUrl}
          loading="eager"
          referrerPolicy="strict-origin"
        />
      ) : (
        <p className={styles.loading} role="status">
          Carregando o formulário seguro…
        </p>
      )}
      <p className={styles.fallback}>
        Se o formulário não aparecer, você pode{" "}
        <a href={urls?.fallback ?? DATTA_PUBLIC_URL} target="_blank" rel="noopener noreferrer">
          abri-lo em outra aba
        </a>
        .
      </p>
    </div>
  );
}
