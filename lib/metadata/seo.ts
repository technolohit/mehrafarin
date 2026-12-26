import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n/config";
import { locales } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/paths";
import { getSiteUrl } from "@/lib/site-url";
import { getInstagramUrl, getTelegramUrl, profile } from "@/content/profile";

type BuildMetadataInput = {
  locale: Locale;
  title: string;
  description: string;
  path?: string;
  image?: {
    url: string;
    alt: string;
  };
};

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function buildPageMetadata({
  locale,
  title,
  description,
  path = "",
  image,
}: BuildMetadataInput): Metadata {
  const siteUrl = getSiteUrl();
  const canonicalPath = localePath(locale, path);
  const languages = Object.fromEntries(
    locales.map((item) => [item, localePath(item, path)]),
  );
  const imageUrl = image
    ? image.url.startsWith("http")
      ? image.url
      : `${siteUrl}${image.url}`
    : undefined;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
      languages: {
        ...languages,
        "x-default": localePath("fa", path),
      },
    },
    openGraph: {
      title,
      description,
      locale: locale === "fa" ? "fa_IR" : "en_US",
      type: "website",
      url: `${siteUrl}${canonicalPath}`,
      ...(imageUrl
        ? {
            images: [
              {
                url: imageUrl,
                alt: image?.alt,
              },
            ],
          }
        : {}),
    },
  };
}

export function personJsonLd(locale: Locale) {
  const siteUrl = getSiteUrl();
  const name =
    locale === "fa" ? profile.name.fa : profile.name.en;
  const jobTitle =
    locale === "fa" ? profile.title.fa : profile.title.en;

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    alternateName: locale === "fa" ? profile.name.en : profile.name.fa,
    jobTitle,
    identifier: profile.licenseNumber,
    url: `${siteUrl}/${locale}`,
    email: profile.email,
    knowsLanguage: "fa",
    sameAs: [getInstagramUrl(), getTelegramUrl()],
  };
}
