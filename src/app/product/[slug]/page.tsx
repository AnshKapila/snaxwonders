import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PDP_CATALOG, getPdpProductBySlug } from "@/data/pdp-catalog";
import { getLiveCatalog } from "@/lib/woo/store-api";
import { withLiveOffers } from "@/lib/woo/overlay";
import { ProductPageClient } from "@/components/pdp/ProductPageClient";

const SITE_URL = "https://snaxwonders.com";

export function generateStaticParams() {
  return PDP_CATALOG.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getPdpProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found | Snaxwonders",
    };
  }

  const title =
    product.line === "combo"
      ? `${product.name} | Snaxwonders`
      : `${product.name} ${product.lineLabel} | Snaxwonders`;
  const canonicalUrl = `${SITE_URL}/product/${product.slug}/`;
  const ogImage = product.media[0]?.src ? `${SITE_URL}${product.media[0].src}` : undefined;

  return {
    title,
    description: product.seoDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description: product.seoDescription,
      url: canonicalUrl,
      type: "website",
      images: ogImage ? [{ url: ogImage, alt: product.name }] : undefined,
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const catalogProduct = getPdpProductBySlug(slug);

  if (!catalogProduct) {
    notFound();
  }

  const product = withLiveOffers(catalogProduct, await getLiveCatalog());

  const productUrl = `${SITE_URL}/product/${product.slug}/`;
  const imageUrls = product.media
    .filter((m) => m.type === "image" && Boolean(m.src))
    .map((m) => `${SITE_URL}${m.src}`);

  // Product + Offer + Brand JSON-LD (AggregateRating added ONLY if real reviews exist)
  const productJsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.line === "combo" ? product.name : `${product.name} ${product.lineLabel}`,
    description: product.seoDescription,
    sku: product.skuCode,
    image: imageUrls.length > 0 ? imageUrls : undefined,
    brand: {
      "@type": "Brand",
      name: "Snaxwonders",
    },
    offers: {
      "@type": "Offer",
      url: productUrl,
      priceCurrency: "INR",
      price: product.pouchPrice.value,
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      seller: {
        "@type": "Organization",
        name: "Opa A.H. Food & Beverage Pvt. Ltd.",
      },
    },
  };

  if (product.reviews.length > 0) {
    const avg =
      product.reviews.reduce((sum, r) => sum + r.rating, 0) / product.reviews.length;
    productJsonLd.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: Number(avg.toFixed(1)),
      reviewCount: product.reviews.length,
    };
  }

  // BreadcrumbList JSON-LD
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Shop", item: `${SITE_URL}/shop/` },
      { "@type": "ListItem", position: 3, name: product.name, item: productUrl },
    ],
  };

  // FAQPage JSON-LD from curated Q&A
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: product.questions.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: q.answer,
      },
    })),
  };

  // VideoObject JSON-LD only when a real video src exists
  const videoMedia = product.media.find((m) => m.type === "video" && Boolean(m.src));
  const videoJsonLd = videoMedia
    ? {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        name: `${product.name} — ${videoMedia.label}`,
        description: product.tagline,
        contentUrl: `${SITE_URL}${videoMedia.src}`,
        thumbnailUrl: videoMedia.poster ? `${SITE_URL}${videoMedia.poster}` : imageUrls[0],
        duration: videoMedia.durationIso ?? "PT10S",
      }
    : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {videoJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(videoJsonLd) }}
        />
      )}
      <ProductPageClient product={product} />
    </>
  );
}
