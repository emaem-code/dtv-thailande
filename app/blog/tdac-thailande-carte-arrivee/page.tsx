import React from 'react';
import BoutonEligibilite from '../../components/BoutonEligibilite';
import BlogNavigation from '../../components/BlogNavigation';
import PartageArticle from '../../components/PartageArticle';
import { createBreadcrumbSchema, getBlogPost } from '../posts';

const breadcrumbSchema = createBreadcrumbSchema(getBlogPost('tdac-thailande-carte-arrivee'));
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import PhotoAuteur from '../../components/PhotoAuteur';

// ─── 1. MÉTADONNÉES SEO OPTIMISÉES (NEXT.JS) ─────────────────────────────────
export const metadata: Metadata = {
  title: "Formulaire TDAC Thaïlande en français : comment le remplir",
  description: "Le TDAC est gratuit et obligatoire avant d'entrer en Thaïlande. Quand le remplir, les informations à préparer en français, et comment reconnaître les sites qui vous le facturent.",
  alternates: {
    canonical: 'https://dtv-thailande.fr/blog/tdac-thailande-carte-arrivee',
  },
  openGraph: {
    title: "Formulaire TDAC Thaïlande en français : comment le remplir",
    description: "Formulaire TDAC obligatoire : tutoriel pas-à-pas pour les détenteurs de visa DTV et touristes.",
    url: "https://dtv-thailande.fr/blog/tdac-thailande-carte-arrivee",
    siteName: "DTV Thaïlande",
    locale: "fr_FR",
    type: "article",
    // TODO: Générer un opengraph-image.tsx ou lier une image spécifique à cet article quand les vraies miniatures seront disponibles.
    images: [{ url: '/images/blog/tdac-thailande-carte-arrivee.jpg' }],
  },
};

// ─── 2. SCHEMA ARTICLE JSON-LD ───────────────────────────────────────────────
const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://dtv-thailande.fr/blog/tdac-thailande-carte-arrivee"
  },
  "headline": "TDAC Thaïlande 2026 : Guide Complet de la Carte d'Arrivée Numérique",
  "description": "Préparer le TDAC dans la fenêtre officielle, conserver la confirmation et distinguer la carte d'arrivée du visa.",
  "image": "https://dtv-thailande.fr/images/blog/tdac-thailande-carte-arrivee.jpg",  
  "author": {
    "@type": "Person",
    "name": "Matthieu Moretti",
    "url": "https://dtv-thailande.fr/contact",
    "image": "https://dtv-thailande.fr/images/matthieu-moretti.jpg"
  },  
  "publisher": {
    "@type": "Organization",
    "name": "DTV Thaïlande",
    "logo": {
      "@type": "ImageObject",
      "url": "https://dtv-thailande.fr/logo.png"
    }
  },
  "datePublished": "2026-06-09",
  "dateModified": "2026-12-25"
};

// ─── 3. SCHEMA FAQ JSON-LD (BOOSTÉ À 5 QUESTIONS) ───────────────────────────
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: "Le TDAC est-il payant ?",
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Absolument pas. Le formulaire TDAC officiel est totalement gratuit. Méfiez-vous des sites tiers qui vous facturent des frais d'intermédiation injustifiés.",
      },
    },
    {
      '@type': 'Question',
      name: "Combien de temps à l'avance doit-on remplir le TDAC ?",
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Soumettez le TDAC dans les trois jours précédant votre arrivée en Thaïlande, date d'arrivée comprise. Cette fenêtre se calcule sur l'arrivée, pas sur le départ du vol ; aucun minimum de 24 heures n'est publié dans la FAQ officielle.",
      },
    },
    {
      '@type': 'Question',
      name: "L'application THIM remplace-t-elle le TDAC ?",
      acceptedAnswer: {
        '@type': 'Answer',
        text: "THIM signifie Thailand Immigration Management. Cette plateforme de l'Immigration intègre le TDAC ; ce n'est pas un outil sanitaire provincial distinct. La carte d'arrivée peut être préparée sur le portail officiel, sans affirmer une obligation d'installer l'application.",
      },
    },
    {
      '@type': 'Question',
      name: "Mon TDAC reste-t-il valable si je sors quelques jours de Thaïlande ?",
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Non. Le TDAC est une carte d'arrivée numérique unique liée à un voyage spécifique. La règle est simple : une entrée égale un TDAC. Si vous partez quelques jours dans un pays voisin puis revenez, vous devez générer un nouveau QR Code pour votre vol de retour.",
      },
    },
    {
      '@type': 'Question',
      name: "Que faire si mon QR Code TDAC ne scanne pas à l'aéroport ?",
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Présentez la confirmation reçue par courriel ou téléchargée, avec votre passeport, et demandez l'aide d'un agent. Si la confirmation manque avant le voyage, utilisez l'assistance du portail officiel. Aucun délai de validation manuelle immédiate n'est garanti.",
      },
    }
  ],
};

export default function BlogArticleTdac() {
  return (
    <article className="max-w-3xl mx-auto px-5 md:px-6 py-14 md:py-20 font-sans text-gray-300 leading-relaxed bg-[#0a0a0a]">
      <BlogNavigation variant="article-top" />
      
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([articleSchema, breadcrumbSchema]) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* ── EN-TÊTE ALIGNÉ AVEC LE TITLE SEO ── */}
      <header className="mb-12 border-b border-gray-800 pb-10">
        <span className="inline-block bg-sky-500/10 border border-sky-500/25 text-sky-400 text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full mb-5">
          Urgent · Formalités Obligatoires 2026
        </span>

        <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4 tracking-tight leading-tight">
          TDAC Thaïlande 2026 : <span className="text-sky-400">Guide Complet de la Carte d’Arrivée Numérique</span>
        </h1>

        <p className="text-base text-gray-500 mt-4">

          Lecture : 11 min · Mis à jour : 25 décembre 2026 · Par <strong className="text-gray-400">Matthieu Moretti</strong>

        </p>
        <PartageArticle slug="tdac-thailande-carte-arrivee" variant="entete" />
      </header>

      {/* ── INTRODUCTION CONFORME (MOTS-CLÉS DANS LES 100 PREMIERS MOTS) ── */}
      <div className="text-lg text-gray-400 mb-12 space-y-5">
        <p>
          Pour préparer votre arrivée en Thaïlande, le <strong className="text-white">TDAC (Thailand Digital Arrival Card)</strong> rassemble les informations d&apos;identité, de voyage et de séjour. Cette carte numérique concerne notamment les voyageurs avec un DTV et ceux entrant en exemption ; elle ne remplace pas leur visa ou leur droit au séjour.
        </p>
        <p>
          Ce guide vous aide à préparer les informations demandées, à utiliser le portail gratuit et à retrouver votre confirmation avant le départ. Le TDAC ne garantit ni l&apos;embarquement ni l&apos;admission sur le territoire.
        </p>
      </div>

      {/* ── SOMMAIRE ── */}
      <nav className="bg-[#111111] border border-white/10 rounded-2xl p-6 md:p-8 mb-12 shadow-lg">
        <h2 className="text-xl font-bold text-white mb-4">Au programme de ce guide :</h2>
        <ul className="space-y-3">
          <li><a href="#qu-est-ce-que-le-tdac" className="text-sky-400 hover:text-sky-300 hover:underline transition-colors text-sm md:text-base">1. Qu’est-ce que le TDAC et qui est concerné ?</a></li>
          <li><a href="#tutoriel-etape-par-etape" className="text-sky-400 hover:text-sky-300 hover:underline transition-colors text-sm md:text-base">2. Tutoriel pas-à-pas : les informations à préparer</a></li>
          <li><a href="#liaison-visa-dtv" className="text-sky-400 hover:text-sky-300 hover:underline transition-colors text-sm md:text-base">3. TDAC et visa DTV : deux documents distincts</a></li>
          <li><a href="#focus-app-thim" className="text-sky-400 hover:text-sky-300 hover:underline transition-colors text-sm md:text-base">4. Focus sur l’application THIM : Remplace-t-elle le TDAC ?</a></li>
          <li><a href="#voyages-multiples" className="text-sky-400 hover:text-sky-300 hover:underline transition-colors text-sm md:text-base">5. Voyages multi-destinations et excursions : La règle d’or</a></li>
          <li><a href="#entrees-terrestres-laos" className="text-sky-400 hover:text-sky-300 hover:underline transition-colors text-sm md:text-base">6. Frontières terrestres : le cas du Laos</a></li>
          <li><a href="#pieges-eviter" className="text-sky-400 hover:text-sky-300 hover:underline transition-colors text-sm md:text-base">7. Attention aux faux sites payants (Red Flags)</a></li>
        </ul>
      </nav>

      {/* ── SECTION 1 ── */}
      <section className="mb-12">
        <h2 id="qu-est-ce-que-le-tdac" className="text-2xl font-bold text-white mb-4 scroll-mt-24">
          1. Qu’est-ce que le TDAC et qui est concerné ?
        </h2>
        <p className="mb-4">
          Le <strong>Thailand Digital Arrival Card (TDAC)</strong> est un système d’enregistrement préalable en ligne obligatoire mis en place par les autorités de l’immigration thaïlandaise. Il permet de fluidifier les contrôles aux frontières, de numériser les flux de voyageurs et de renforcer la sécurité du territoire.
        </p>
        <p className="mb-4 text-white font-semibold">
          ⚠️ Qui doit impérativement le remplir ?
        </p>
        <p className="mb-4">
          Les voyageurs non thaïlandais entrant par voie aérienne, maritime ou terrestre sont concernés, y compris les titulaires d&apos;un DTV. La <a href="https://tdac.immigration.go.th/manual/en/faq.html" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline">FAQ officielle</a> précise les exceptions, notamment le transit sans passage à l&apos;immigration et certains voyages avec un Border Pass. Un nouveau TDAC est requis à chaque nouvelle entrée concernée.
        </p>
      </section>

      {/* ── SECTION 2 ENRICHIE (CHAMPS EXACTS EN ANGLAIS & DÉLAIS) ── */}
      <section className="mb-12">
        <h2 id="tutoriel-etape-par-etape" className="text-2xl font-bold text-white mb-4 scroll-mt-24">
          2. Tutoriel pas-à-pas : les informations à préparer
        </h2>
        <p className="mb-4">
          Le TDAC se remplit dans les <strong>trois jours précédant l&apos;arrivée en Thaïlande, date d&apos;arrivée comprise</strong>, selon la <a href="https://tdac.immigration.go.th/manual/en/faq.html" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline">fenêtre officielle de soumission</a>. Il n&apos;y a pas de minimum de 24 heures avant le vol. Les champs se renseignent en anglais sur le portail officiel ; préparez les informations suivantes.
        </p>
        <figure className="my-8">
          <Image
            src="/images/blog/tdac-formulaire-en-ligne.jpg"
            alt="Remplissage du formulaire TDAC en ligne avant un départ pour la Thaïlande"
            width={1200}
            height={800}
            className="rounded-2xl border border-white/10"
          />
          <figcaption className="mt-3 text-sm text-gray-500">
            Calculez la fenêtre de soumission à partir de l'arrivée en Thaïlande, pas du départ de votre vol.
          </figcaption>
        </figure>
        
        <div className="space-y-6 bg-[#111111] p-6 rounded-2xl border border-white/5 text-sm">
          <div>
            <p className="text-amber-400 font-bold uppercase tracking-wider text-xs mb-2">Identité et passeport</p>
            <ul className="list-disc pl-5 space-y-1.5 text-gray-400">
              <li><strong className="text-white">Passport Number :</strong> Recopiez le numéro du passeport utilisé pour le voyage et vérifiez les données récupérées par lecture automatique.</li>
              <li><strong className="text-white">Nationality :</strong> Sélectionnez votre nationalité telle qu’elle figure sur le passeport.</li>
              <li><strong className="text-white">Full Name :</strong> Renseignez votre nom de famille (Surname) et vos prénoms (Given Names) exactement comme ils apparaissent sur la bande MRZ en bas de votre passeport.</li>
              <li><strong className="text-white">Date of Birth :</strong> Indiquez votre date de naissance dans le format demandé par le formulaire.</li>
            </ul>
          </div>

          <div>
            <p className="text-amber-400 font-bold uppercase tracking-wider text-xs mb-2">Voyage et arrivée</p>
            <ul className="list-disc pl-5 space-y-1.5 text-gray-400">
              <li><strong className="text-white">Flight Number / Vehicle Code :</strong> Saisissez le numéro exact de votre vol (ex: TG931) ou le code du transport terrestre si vous passez une frontière.</li>
              <li><strong className="text-white">Date of Arrival :</strong> Votre date d’atterrissage ou d’entrée physique prévue en Thaïlande.</li>
              <li><strong className="text-white">Port of Entry :</strong> Le nom de votre aéroport ou poste frontalier de destination (ex: Suvarnabhumi Airport, Phuket International Airport).</li>
            </ul>
          </div>

          <div>
            <p className="text-amber-400 font-bold uppercase tracking-wider text-xs mb-2">Visa et motif du séjour</p>
            <p className="text-gray-400 mb-3 leading-relaxed">
              Préparez votre e-Visa et choisissez les options correspondant à votre situation réelle. Les libellés du portail peuvent évoluer : ne sélectionnez pas une option uniquement parce qu&apos;elle est citée dans un ancien tutoriel.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-gray-400">
              <li><strong className="text-white">Votre situation :</strong> Gardez votre document e-Visa à portée de main si vous en détenez un.</li>
              <li><strong className="text-white">Visa Number :</strong> Lorsqu’il est demandé, recopiez le numéro figurant sur votre e-Visa, en respectant ses caractères.</li>
              <li><strong className="text-white">Purpose of Visit :</strong> Indiquez le motif réel de votre séjour parmi les choix proposés. En cas de doute sur une option, utilisez l’aide du portail avant de valider.</li>
            </ul>
          </div>

          <div>
            <p className="text-amber-400 font-bold uppercase tracking-wider text-xs mb-2">Hébergement en Thaïlande</p>
            <ul className="list-disc pl-5 space-y-1.5 text-gray-400">
              <li><strong className="text-white">Accommodation Type :</strong> Sélectionnez le type de logement proposé par le formulaire qui correspond à votre réservation.</li>
              <li><strong className="text-white">Full Address &amp; Province :</strong> Préparez l’adresse de votre hébergement, sa province et son district, à partir de votre réservation.</li>
            </ul>
          </div>

          <div className="pt-4 border-t border-gray-800">
            <p className="text-white font-bold mb-1">Vérifier, soumettre et conserver la confirmation</p>
            <p className="text-gray-400 leading-relaxed">
              Complétez la déclaration sanitaire si le portail vous la demande, puis relisez l&apos;aperçu, renseignez votre e-mail et soumettez. Le <a href="https://tdac.immigration.go.th/manual/en/" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline">manuel officiel</a> prévoit de télécharger la carte et d&apos;en conserver la copie reçue par courriel. Il ne garantit pas un délai maximal de 24 heures. Si la confirmation manque, vérifiez vos indésirables puis contactez l&apos;assistance indiquée sur le portail.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 3 ── */}
      <section className="mb-12">
        <h2 id="liaison-visa-dtv" className="text-2xl font-bold text-white mb-4 scroll-mt-24">
          3. TDAC et visa DTV : deux documents distincts
        </h2>
        <p className="mb-4">
          Le <strong>TDAC est une déclaration d&apos;arrivée, pas un visa</strong>. Il ne remplace donc pas votre DTV. Préparez votre passeport, votre e-Visa et la confirmation TDAC pour le contrôle, conformément au <a href="https://tdac.immigration.go.th/manual/en/" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline">rappel du manuel officiel</a>.
        </p>
        <figure className="my-8">
          <Image
            src="/images/blog/tdac-qr-code-aeroport.jpg"
            alt="QR code TDAC présenté au contrôle d&apos;immigration à l&apos;arrivée en Thaïlande"
            width={1200}
            height={800}
            className="rounded-2xl border border-white/10"
          />
          <figcaption className="mt-3 text-sm text-gray-500">
            Le TDAC et l'e-Visa ont des fonctions distinctes : conservez les deux documents pour votre arrivée.
          </figcaption>
        </figure>
        <p className="mb-4">
          Ne supposez pas qu&apos;une erreur de TDAC transforme automatiquement votre DTV en exemption : ce mécanisme n&apos;est pas établi par les consignes officielles consultées. Corrigez les données erronées selon les possibilités du portail et présentez votre DTV lors du contrôle. Vérifiez ensuite la durée de séjour effectivement accordée avant de quitter le guichet.
        </p>
      </section>

      {/* ── SECTION 4 ── */}
      <section className="mb-12">
        <h2 id="focus-app-thim" className="text-2xl font-bold text-white mb-4 scroll-mt-24">
          4. Focus sur l’application THIM : Remplace-t-elle le TDAC ?
        </h2>
        <p className="mb-4">
          <strong className="text-white">THIM signifie Thailand Immigration Management.</strong> La <a href="https://thailand.prd.go.th/en/content/category/detail/id/2078/iid/510559" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline">présentation gouvernementale du 9 juin 2026</a> décrit une plateforme de l&apos;Immigration intégrant notamment le TDAC et des informations de voyage et d&apos;hébergement.
        </p>
        <p className="mb-4">
          THIM n&apos;est donc pas un dispositif sanitaire provincial distinct à présenter en plus du TDAC. Vous pouvez préparer la carte d&apos;arrivée sur le portail officiel ; cette présentation ne permet pas d&apos;affirmer qu&apos;installer l&apos;application est obligatoire pour entrer en Thaïlande.
        </p>
      </section>

      {/* ── SECTION 5 ── */}
      <section className="mb-12">
        <h2 id="voyages-multiples" className="text-2xl font-bold text-white mb-4 scroll-mt-24">
          5. Voyages multi-destinations et excursions : La règle d’or
        </h2>

        <p className="mb-4">

          Une question revient quotidiennement sur les groupes d’entraide : <strong className="text-white">si je viens en Thaïlande, que je fais un crochet de quelques jours dans un pays voisin, puis que je reviens, mon TDAC initial est-il toujours valable ?</strong>

        </p>

        <p className="mb-4">

          La réponse est catégorique : <strong className="text-amber-400">non</strong>. La règle d’or est simple : <strong className="text-white">1 entrée = 1 TDAC</strong>.

        </p>

        <p className="mb-4">

          Le système informatique ne considère pas la durée globale de vos vacances, mais uniquement votre passage physique à la frontière avec un numéro de vol précis. À chaque nouvelle entrée, la douane doit trouver un QR Code correspondant à ce jour-là.

        </p>

        <div className="bg-[#111111] border border-white/5 rounded-2xl p-6 mb-6">
          <h3 className="text-lg font-bold text-white mb-3">L’exemple concret pour ne pas se tromper</h3>
          <p className="mb-4">
            Imaginons que vous atterrissiez à Bangkok le 10 octobre. Le 25 octobre, vous décidez de faire un crochet pour passer le week-end à Singapour, puis vous revenez en Thaïlande le 28 octobre.
          </p>
          <ul className="list-disc pl-5 space-y-2 text-gray-400">
            <li>
              <strong className="text-white">Avant votre départ de France :</strong> vous remplissez un premier TDAC pour votre arrivée initiale du 10 octobre.
            </li>
            <li>
              <strong className="text-white">Pendant votre week-end à Singapour :</strong> vous ne pouvez pas réutiliser le premier QR Code. Vous devez générer un deuxième TDAC spécifiquement pour votre vol de retour Singapour-Bangkok du 28 octobre.
            </li>
          </ul>
        </div>

        <div className="bg-sky-500/5 border border-sky-500/20 rounded-2xl p-5">
          <p className="text-white font-semibold mb-2">L’astuce terrain</p>
          <p className="text-gray-400 text-sm leading-relaxed">
            Préparez les informations de votre voyage de retour et remplissez le TDAC dans les trois jours précédant cette arrivée, date d&apos;arrivée comprise. Enregistrez la confirmation sur votre téléphone pour pouvoir la présenter sans connexion.
          </p>
        </div>
      </section>

      {/* ── SECTION 6 ── */}
      <section className="mb-12">
        <h2 id="entrees-terrestres-laos" className="text-2xl font-bold text-white mb-4 scroll-mt-24">
          6. Frontières terrestres : le cas du Laos
        </h2>
        <p className="mb-4">
          Le TDAC concerne aussi une arrivée par voie terrestre, notamment depuis le Laos. Il s&apos;agit d&apos;une formalité d&apos;entrée en Thaïlande, pas d&apos;une procédure permettant de déposer un DTV dans un pays où vous ne remplissez pas les conditions consulaires.
        </p>
        <figure className="my-8">
          <Image
            src="/images/blog/tdac-frontiere-terrestre.jpg"
            alt="Poste frontière terrestre entre la Thaïlande et le Laos, où le TDAC est également obligatoire"
            width={1200}
            height={800}
            className="rounded-2xl border border-white/10"
          />
          <figcaption className="mt-3 text-sm text-gray-500">
            Le TDAC s&apos;applique aussi aux frontières terrestres. Imprimez votre QR code : le réseau y est capricieux.
          </figcaption>
        </figure>
        <p className="mb-4">
          Renseignez le mode de transport terrestre et le poste d&apos;entrée proposé dans le formulaire. Le <a href="https://tdac.immigration.go.th/manual/en/" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline">guide de l&apos;Immigration</a> couvre les arrivées par terre, mer et air ; préparez les informations correspondant à votre trajet réel.
        </p>
        <p className="mb-4">
          Imprimez toujours une copie papier de votre QR Code de confirmation. Les infrastructures réseau aux frontières terrestres étant parfois capricieuses, afficher un PDF sur votre smartphone peut s’avérer complexe en zone blanche. De plus, gardez à l’esprit que les contrôles s’y durcissent de manière drastique.
        </p>
        <p className="mt-4">
          👉 Pour comprendre l’évolution des pratiques douanières à ces frontières, lisez l’enquête détaillée : <Link href="/blog/fin-exemption-visa-60-jours" className="text-red-400 hover:underline font-medium">Durcissement des frontières : pourquoi l’immigration ne donne plus que 30 jours aux visa runners</Link>.
        </p>
      </section>

      {/* ── SECTION 7 ── */}
      <section className="mb-12">
        <h2 id="pieges-eviter" className="text-2xl font-bold text-white mb-4 scroll-mt-24">
          7. Attention aux faux sites payants (Red Flags)
        </h2>
        <p className="mb-4">
          Le déploiement global du TDAC a vu naître une multitude de plateformes frauduleuses imitant à la perfection l’identité visuelle et les logos du gouvernement thaïlandais.
        </p>
        <p className="mb-6 font-medium text-amber-400">
          Rappel absolu : Le formulaire TDAC officiel est 100 % GRATUIT. 
        </p>
        <p className="mb-4">
          Si un site tiers vous demande de sortir votre carte bancaire pour payer des « frais administratifs », de « maintenance technique » ou de « traitement rapide » s’élevant à 30, 50 ou 80 €, <strong>quittez immédiatement la page</strong>. Vous êtes sur une interface d’arnaque qui se contente de collecter vos données personnelles sensibles pour remplir le vrai site gratuit à votre place.
        </p>
        <div className="mt-6 p-5 bg-sky-500/5 border border-sky-500/20 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="text-white font-semibold text-sm">Portail Officiel de l’Immigration</p>
            <p className="text-gray-400 text-xs mt-0.5">Ne remplissez vos informations sur aucun autre site internet.</p>
          </div>
          <a 
            href="https://tdac.immigration.go.th/arrival-card/#/home" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="inline-flex items-center gap-2 bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 font-bold text-xs px-4 py-2.5 rounded-xl border border-sky-500/25 transition-all whitespace-nowrap"
          >
            Remplir mon TDAC Gratuitement
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </section>

      {/* ── ENCART AUTEUR CORRIGÉ (E-E-A-T MAX) ── */}
      <div className="my-14 bg-[#111111] border border-gray-800 p-6 md:p-8 rounded-3xl flex flex-col md:flex-row items-center md:items-start gap-6 shadow-lg">
        <PhotoAuteur accent="sky" />
        <div className="text-center md:text-left">
          <h3 className="text-xl font-bold text-white mb-1">Matthieu Moretti</h3>
          <p className="text-sky-400 text-xs font-semibold mb-3 uppercase tracking-wider">Veille Légale &amp; Formalités</p>
          <p className="text-gray-400 text-sm leading-relaxed">
            Installé à Phuket, j’accompagne au quotidien les expatriés et les digital nomads francophones dans la sécurisation de leurs statuts légaux. En contact permanent avec les bureaux de l’immigration et les écoles certifiées, je décrypte les infrastructures numériques pour vous garantir une installation en Thaïlande fluide, légale et sans stress.
          </p>
        </div>
      </div>

      {/* ── MAILLAGE INTERNE CONSOLIDÉ AVEC LES 3 ARTICLES ── */}
      <div className="bg-[#111111] border border-white/5 rounded-2xl p-6 mb-12">
        <p className="text-white font-bold text-sm mb-4">📚 Liens et ressources complémentaires :</p>
        <ul className="space-y-3">
          <li>
            <Link href="/blog/fin-exemption-visa-60-jours" className="text-sky-400 hover:text-sky-300 hover:underline text-sm transition-colors">
              → Durcissement des frontières : pourquoi l’immigration ne donne plus que 30 jours aux touristes
            </Link>
          </li>
          <li>
            <Link href="/blog/fonds-bancaires-visa-dtv" className="text-sky-400 hover:text-sky-300 hover:underline text-sm transition-colors">
              → Preuve financière DTV : Faut-il bloquer les 500 000 THB pendant 3 ou 6 mois ?
            </Link>
          </li>
          <li>
            <Link href="/faq" className="text-sky-400 hover:text-sky-300 hover:underline text-sm transition-colors">
              → FAQ Officielle : Toutes les réponses techniques sur le Visa DTV de 5 ans
            </Link>
          </li>
        </ul>
      </div>

      {/* ── FAQ VISUELLE COMPLÈTE (5 QUESTIONS COMPLÈTES) ── */}
      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-3">Questions Fréquentes — TDAC &amp; Formalités d’Arrivée</h2>
        <div className="space-y-4">
          <details className="group border border-gray-800 rounded-xl overflow-hidden">
            <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer list-none bg-[#111111] hover:bg-[#161616] transition-colors">
              <span className="text-white font-semibold text-sm">Le TDAC est-il payant ?</span>
              <span className="text-gray-500 text-lg flex-none transition-transform group-open:rotate-45">+</span>
            </summary>
            <div className="px-5 py-4 bg-[#0d0d0d] border-t border-gray-800">
              <p className="text-gray-400 text-sm leading-relaxed">Absolument pas. Le formulaire TDAC officiel est totalement gratuit. Méfiez-vous des sites tiers qui vous facturent des frais d’intermédiation injustifiés.</p>
            </div>
          </details>

          <details className="group border border-gray-800 rounded-xl overflow-hidden">
            <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer list-none bg-[#111111] hover:bg-[#161616] transition-colors">
              <span className="text-white font-semibold text-sm">Combien de temps à l’avance doit-on remplir le TDAC ?</span>
              <span className="text-gray-500 text-lg flex-none transition-transform group-open:rotate-45">+</span>
            </summary>
            <div className="px-5 py-4 bg-[#0d0d0d] border-t border-gray-800">
              <p className="text-gray-400 text-sm leading-relaxed">Soumettez le TDAC dans les trois jours précédant votre arrivée en Thaïlande, date d'arrivée comprise. Cette fenêtre se calcule sur l'arrivée, pas sur le départ du vol ; aucun minimum de 24 heures n'est publié dans la FAQ officielle.</p>
            </div>
          </details>

          <details className="group border border-gray-800 rounded-xl overflow-hidden">
            <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer list-none bg-[#111111] hover:bg-[#161616] transition-colors">
              <span className="text-white font-semibold text-sm">L’application THIM remplace-t-elle le TDAC ?</span>
              <span className="text-gray-500 text-lg flex-none transition-transform group-open:rotate-45">+</span>
            </summary>
            <div className="px-5 py-4 bg-[#0d0d0d] border-t border-gray-800">
              <p className="text-gray-400 text-sm leading-relaxed">THIM signifie Thailand Immigration Management. Cette plateforme de l'Immigration intègre le TDAC ; ce n'est pas un outil sanitaire provincial distinct. La carte d'arrivée peut être préparée sur le portail officiel, sans affirmer une obligation d'installer l'application.</p>
            </div>
          </details>

          <details className="group border border-gray-800 rounded-xl overflow-hidden">
            <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer list-none bg-[#111111] hover:bg-[#161616] transition-colors">
              <span className="text-white font-semibold text-sm">Mon TDAC reste-t-il valable si je sors quelques jours de Thaïlande ?</span>
              <span className="text-gray-500 text-lg flex-none transition-transform group-open:rotate-45">+</span>
            </summary>
            <div className="px-5 py-4 bg-[#0d0d0d] border-t border-gray-800">
              <p className="text-gray-400 text-sm leading-relaxed">Non. Le TDAC est une carte d’arrivée numérique unique liée à un voyage spécifique (numéro de vol et date d’arrivée définis). La règle est simple : une entrée égale un TDAC. Si vous partez quelques jours dans un pays voisin puis revenez, vous devez générer un nouveau QR Code pour votre vol de retour.</p>
            </div>
          </details>

          <details className="group border border-gray-800 rounded-xl overflow-hidden">
            <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer list-none bg-[#111111] hover:bg-[#161616] transition-colors">
              <span className="text-white font-semibold text-sm">Que faire si mon QR Code TDAC ne scanne pas à l’aéroport ?</span>
              <span className="text-gray-500 text-lg flex-none transition-transform group-open:rotate-45">+</span>
            </summary>
            <div className="px-5 py-4 bg-[#0d0d0d] border-t border-gray-800">
              <p className="text-gray-400 text-sm leading-relaxed">Présentez la confirmation reçue par courriel ou téléchargée, avec votre passeport, et demandez l'aide d'un agent. Si la confirmation manque avant le voyage, utilisez l'assistance du portail officiel. Aucun délai de validation manuelle immédiate n'est garanti.</p>
            </div>
          </details>
        </div>
      </section>

      {/* ── CTA ── */}
      <div className="mt-4 bg-[#111111] border border-gray-800 p-8 md:p-10 rounded-3xl shadow-2xl relative overflow-hidden">
        <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">Un dossier DTV sécurisé de A à Z</h3>
        <p className="text-gray-400 mb-8 text-sm md:text-base">
          Ne laissez pas un formulaire mal rempli ou une mauvaise synchronisation douanière gâcher votre projet d’expatriation. Je gère la conformité de votre dossier pour le Visa DTV et je vous guide pas à pas dans les formalités d'arrivée.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 relative z-10">
          <BoutonEligibilite className="inline-flex items-center justify-center bg-white text-black font-bold text-sm py-4 px-7 rounded-full hover:bg-gray-100 active:scale-95 transition-all duration-300">
            Vérifier mon éligibilité — 2 min
          </BoutonEligibilite>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center border border-white/20 text-white font-bold text-sm py-4 px-7 rounded-full hover:bg-white/5 transition-all duration-300"
          >
            Me contacter
          </Link>
        </div>
      </div>

      <PartageArticle slug="tdac-thailande-carte-arrivee" variant="fin" />

      <BlogNavigation variant="article-bottom" />
    </article>
  );
}
