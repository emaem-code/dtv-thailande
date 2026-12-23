import type { Metadata } from 'next';
import BoutonEligibilite from '../../components/BoutonEligibilite';
import Link from 'next/link';
import Image from 'next/image';
import React from 'react';
import BlogNavigation from '../../components/BlogNavigation';
import PartageArticle from '../../components/PartageArticle';
import MontantFonds from '../../components/MontantFonds';
import { createBreadcrumbSchema, getBlogPost } from '../posts';
import PhotoAuteur from '../../components/PhotoAuteur';

const breadcrumbSchema = createBreadcrumbSchema(getBlogPost('visa-dtv-couple-famille-pacs'));

// ─── MÉTADONNÉES SEO ──────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: "Visa DTV famille : conjoint et enfants accompagnants, et le cas du PACS",
  description:
    "La catégorie « conjoint et enfants accompagnants » du Visa DTV : l'ambassade de Paris exige 15 000 € par personne, enfants compris. Le PACS, lui, n'ouvre aucun droit au rattachement.",
  alternates: {
    canonical: 'https://dtv-thailande.fr/blog/visa-dtv-couple-famille-pacs',
  },
  openGraph: {
    title: "Visa DTV famille : conjoint et enfants accompagnants, et le cas du PACS",
    description:
      "Faire venir son conjoint et ses enfants avec le Visa DTV : la catégorie accompagnants, la lettre de sponsoring, et pourquoi le PACS bloque tout.",
    url: "https://dtv-thailande.fr/blog/visa-dtv-couple-famille-pacs",
    siteName: "DTV Thaïlande",
    locale: "fr_FR",
    type: "article",
    images: [{ url: '/images/blog/visa-dtv-couple-famille-pacs.jpg' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Visa DTV famille : conjoint et enfants accompagnants, et le cas du PACS',
    description: '15 000 € par personne à Paris, enfants compris. Le PACS n\'ouvre aucun droit au rattachement.',
    images: ['/images/blog/visa-dtv-couple-famille-pacs.jpg'],
  },
};

// ─── SCHEMA ARTICLE JSON-LD ───────────────────────────────────────────────────
const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://dtv-thailande.fr/blog/visa-dtv-couple-famille-pacs",
  },
  "headline": "Visa DTV en famille : faire venir son conjoint et ses enfants accompagnants",
  "description":
    "La catégorie « conjoint et enfants accompagnants » du Visa DTV, la lettre de sponsoring, les 15 000 € par demandeur exigés par l'ambassade de Paris, et le blocage du PACS.",
  "image": "https://dtv-thailande.fr/images/blog/visa-dtv-couple-famille-pacs.jpg",
  "author": {
    "@type": "Person",
    "name": "Matthieu Moretti",
    "url": "https://dtv-thailande.fr/contact",
    "image": "https://dtv-thailande.fr/images/matthieu-moretti.jpg",
  },
  "publisher": {
    "@type": "Organization",
    "name": "DTV Thaïlande",
    "logo": {
      "@type": "ImageObject",
      "url": "https://dtv-thailande.fr/logo.png",
    },
  },
  "datePublished": "2026-06-17",
  "dateModified": "2026-12-23",
};

// ─── SCHEMA FAQ JSON-LD ───────────────────────────────────────────────────────
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Existe-t-il un Visa DTV pour le conjoint accompagnant ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Oui. Sur le portail de l'e-Visa thaïlandais, le motif de séjour « Spouse and Children under 20 years of age of DTV visa holder » est prévu pour le conjoint marié et les enfants de moins de 20 ans. Chacun dépose sa propre demande et paie ses propres frais. L'accompagnant n'a pas à justifier d'une activité éligible : il s'appuie sur celle du titulaire principal. La preuve financière reste nécessaire : Paris demande 15 000 € sur chacun des trois derniers relevés mensuels et autorise un garant pour les mineurs ou les demandeurs DTV accompagnants."
      }
    },
    {
      "@type": "Question",
      "name": "Le PACS ou le concubinage sont-ils reconnus pour obtenir le Visa DTV ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Non, le PACS et le concubinage (union de fait) ne sont pas reconnus par l'immigration thaïlandaise. Sans acte de mariage civil formel, les partenaires d'un couple non marié sont considérés comme des individus séparés et doivent monter deux dossiers DTV distincts."
      }
    },
    {
      "@type": "Question",
      "name": "Un couple homosexuel peut-il faire une demande liée de Visa DTV ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Oui, depuis l'entrée en vigueur de la Marriage Equality Act en janvier 2025, la Thaïlande reconnaît les mariages de même sexe. Pour justifier le lien familial à Paris, la liste DTV accepte notamment l'acte de mariage ou le livret de famille. Les éventuelles demandes de traduction ou de légalisation sont à vérifier pour les documents présentés."
      }
    },
    {
      "@type": "Question",
      "name": "Quelle est l'exigence financière pour une famille avec le DTV ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Non : le seuil s'applique à chaque demandeur, accompagnants compris. L'ambassade de Paris exige 15 000 € par personne, un montant qu'elle publie en euros — ce n'est pas une conversion des 500 000 THB de la règle nationale, et il est plus élevé. Une famille mariée de quatre personnes doit donc justifier de 60 000 €, et non de 15 000. Un compte joint permet au titulaire et à son conjoint de produire le même justificatif, mais le montant reste cumulé. Ce que le mariage dispense, ce n'est pas les fonds : c'est la nécessité pour le conjoint de justifier de sa propre activité éligible."
      }
    },
    {
      "@type": "Question",
      "name": "Le livret de famille est-il accepté à Paris, et faut-il le légaliser ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Paris cite le livret de famille parmi les preuves du lien familial acceptées pour le DTV, avec les actes de mariage et de naissance. La liste DTV ne prévoit pas de légalisation systématique de ces pièces. Si une légalisation est demandée, la procédure publiée prévoit d'abord la chambre ou le conseil des notaires compétent, puis l'ambassade de Thaïlande, avec les traductions requises. Certains actes établis outre-mer relèvent encore du MEAE."
      }
    },
    {
      "@type": "Question",
      "name": "Quel visa pour un enfant inscrit dans une école internationale ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Pour une demande à Paris, l'ambassade précise qu'un enfant inscrit dans une école internationale doit demander un visa Non-immigrant ED, et non un DTV accompagnant."
      }
    }
  ]
};

export default function ArticleDtvFamille() {
  return (
    <article className="max-w-3xl mx-auto px-5 md:px-6 py-14 md:py-20 font-sans text-gray-300 leading-relaxed bg-[#0a0a0a]">
      <BlogNavigation variant="article-top" />
      {/* ── INJECTION JSON-LD ── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([articleSchema, breadcrumbSchema]) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* ── EN-TÊTE ── */}
      <header className="mb-12 border-b border-gray-800 pb-10">
        <span className="inline-block bg-fuchsia-500/10 border border-fuchsia-500/25 text-fuchsia-400 text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full mb-5">
          Stratégie Légale · Expatriation
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4 tracking-tight leading-tight">
          Visa DTV en famille : faire venir son <span className="text-fuchsia-400">conjoint et ses enfants accompagnants</span>
        </h1>
        <p className="text-base text-gray-500 mt-6">
          Lecture : 15 min · Mis à jour : 22 décembre 2026 · Par{" "}
          <strong className="text-gray-400">Matthieu Moretti</strong>
        </p>
        <PartageArticle slug="visa-dtv-couple-famille-pacs" variant="entete" />
      </header>

      {/* ── INTRODUCTION ── */}
      <div className="text-lg text-gray-400 mb-12 space-y-5">
        <p>
          S’expatrier en Thaïlande avec le nouveau <strong>Destination Thailand Visa (DTV)</strong> représente une opportunité exceptionnelle pour les freelances, les télétravailleurs et les passionnés de culture. Cependant, lorsqu'il s'agit de partir à deux ou avec des enfants, les informations disponibles en ligne deviennent floues, voire contradictoires.
        </p>
        <p>
          La bonne nouvelle d&apos;abord : la catégorie « conjoint et enfants accompagnants » existe bel et bien, et elle dispense votre conjoint de justifier d&apos;une activité professionnelle éligible. La mauvaise, en deux temps : le seuil, lui, s&apos;applique à <strong>chaque personne</strong>, enfants compris — 15 000 € par tête à l&apos;ambassade de Paris — et le <strong>PACS français</strong> n&apos;ouvre aucun droit au rattachement.
        </p>
        <p>
          Dans ce guide, je vous explique le cadre légal thaïlandais et les réalités du terrain pour vous aider à préparer sereinement votre projet d'expatriation familiale, dans le respect de la loi.
        </p>
      </div>

      {/* ── SOMMAIRE EN DUR ── */}
      <nav className="bg-[#111111] border border-white/10 rounded-2xl p-6 md:p-8 mb-12 shadow-lg">
        <h2 className="text-xl font-bold text-white mb-4">Au programme de ce guide :</h2>
        <ul className="space-y-3">
          <li><a href="#conjoint-accompagnant" className="text-fuchsia-400 hover:text-fuchsia-300 hover:underline transition-colors text-sm md:text-base">1. La catégorie « conjoint et enfants accompagnants »</a></li>
          <li><a href="#reconnaissance-unions" className="text-fuchsia-400 hover:text-fuchsia-300 hover:underline transition-colors text-sm md:text-base">2. Reconnaissance des unions : Votre couple est-il éligible ?</a></li>
          <li><a href="#options-non-maries" className="text-fuchsia-400 hover:text-fuchsia-300 hover:underline transition-colors text-sm md:text-base">3. Options et stratégies pour les couples non mariés</a></li>
          <li><a href="#dtv-vs-ltr-nono" className="text-fuchsia-400 hover:text-fuchsia-300 hover:underline transition-colors text-sm md:text-base">4. DTV, LTR, Non-O : Quel visa choisir en famille ?</a></li>
          <li><a href="#parcours-administratif" className="text-fuchsia-400 hover:text-fuchsia-300 hover:underline transition-colors text-sm md:text-base">5. Traduction et légalisation : si elles sont demandées</a></li>
          <li><a href="#accompagnement-specialise" className="text-fuchsia-400 hover:text-fuchsia-300 hover:underline transition-colors text-sm md:text-base">6. L'importance d'un accompagnement spécialisé</a></li>
        </ul>
      </nav>

      {/* ── SECTION 1 ── */}
      <section className="mb-12" id="conjoint-accompagnant">
        <h2 className="text-2xl font-bold text-white mb-4 scroll-mt-24">
          1. La catégorie « conjoint et enfants accompagnants »
        </h2>
        <p className="mb-4">
          Commençons par lever le malentendu le plus coûteux, celui que cet article lui-même a longtemps propagé : <strong>le seuil s&apos;applique à chaque demandeur</strong>, accompagnants compris — et à Paris il se compte en euros, 15 000 € par personne, pas en bahts. Ce que le statut d&apos;accompagnant dispense, ce n&apos;est pas les fonds — c&apos;est l&apos;obligation, pour le conjoint, de justifier de sa propre activité éligible.
        </p>
        <p className="mb-4">
          Sur le portail officiel de l&apos;e-Visa thaïlandais, une fois le <strong>Destination Thailand Visa</strong> sélectionné, un menu déroulant demande le motif du séjour. Trois options s&apos;affichent : <em>Workcation</em>, <em>Thai Soft Power</em>, et <strong>« Spouse and Children under 20 years of age of DTV visa holder »</strong>. Cette troisième option concerne le conjoint et les enfants accompagnants de moins de 20 ans, sous réserve du cas scolaire ci-dessous.
        </p>
        <p className="mb-4">
          <strong>Enfant inscrit dans une école internationale :</strong> pour une demande à Paris, l&apos;ambassade demande un visa <strong>Non-immigrant ED, et non un DTV</strong>. Cette précision figure dans la <a href="https://www.thaiembassy.fr/fr/visa-rdv/les-types-de-visa-et-les-documents-necessaires/dtv/" target="_blank" rel="noopener noreferrer" className="text-fuchsia-400 hover:underline">liste officielle DTV de Paris</a>.
        </p>
        <figure className="my-8">
          <Image
            src="/images/blog/visa-dtv-famille-couple-plage.jpg"
            alt="Famille française installée en Thaïlande : le conjoint et les enfants s&apos;appuient sur le dossier du titulaire principal"
            width={1200}
            height={800}
            className="rounded-2xl border border-white/10"
          />
          <figcaption className="mt-3 text-sm text-gray-500">
            Le conjoint et les enfants déposent chacun leur demande, mais s&apos;appuient sur le dossier financier du titulaire principal.
          </figcaption>
        </figure>

        <h3 className="text-xl font-bold text-white mb-3 mt-8">Des dossiers séparés, mais un seul dossier financier</h3>
        <p className="mb-4">
          C&apos;est la nuance que tout le monde confond. Il n&apos;existe pas de formulaire « couple » ni de case « ajouter une personne à charge » : chaque membre de la famille crée sa propre demande, avec son propre passeport, et paie ses propres frais consulaires — environ 350 € par tête, sans exception pour les enfants.
        </p>
        <p className="mb-4">
          L&apos;accompagnant <strong>n&apos;a pas à justifier de sa propre activité éligible</strong>. Il doit néanmoins fournir ses justificatifs personnels et financiers. Paris autorise un garant pour les mineurs ou les demandeurs DTV accompagnants : ne pas disposer d&apos;une épargne personnelle ne dispense donc pas de la preuve de fonds demandée par le poste.
        </p>

        <h3 className="text-xl font-bold text-white mb-3 mt-8">Le visa du titulaire principal à joindre</h3>
        <p className="mb-4">
          Pour le conjoint ou l&apos;enfant accompagnant, la <a href="https://www.thaiembassy.fr/fr/visa-rdv/les-types-de-visa-et-les-documents-necessaires/dtv/" target="_blank" rel="noopener noreferrer" className="text-fuchsia-400 hover:underline">liste officielle de Paris</a> demande la page de passeport et le visa DTV du titulaire principal, en plus de la preuve du lien familial.
        </p>
        <p className="mb-4">
          La liste ne prévoit pas de remplacer ce visa par un simple numéro de dossier en cours. Si vous envisagez des demandes rapprochées, faites confirmer l&apos;organisation du dépôt par le poste avant de soumettre les dossiers des accompagnants.
        </p>

        <h3 className="text-xl font-bold text-white mb-3 mt-8">Ce que fournit l&apos;accompagnant</h3>
        <ul className="space-y-4 mb-6">
          <li className="flex gap-3">
            <span className="text-fuchsia-500 flex-shrink-0">📌</span>
            <span><strong className="text-white">Une preuve du lien familial</strong> — Paris accepte l&apos;acte de mariage, l&apos;acte de naissance ou le livret de famille.</span>
          </li>
          <li className="flex gap-3">
            <span className="text-fuchsia-500 flex-shrink-0">📌</span>
            <span><strong className="text-white">Un relevé bancaire justifiant de 15 000 € pour l&apos;accompagnant.</strong> Si le compte est joint avec le titulaire, c&apos;est le même document qui est versé — mais il doit alors afficher le cumul des deux seuils.</span>
          </li>
          <li className="flex gap-3">
            <span className="text-fuchsia-500 flex-shrink-0">📌</span>
            <span><strong className="text-white">Une lettre de prise en charge</strong> signée du titulaire principal, attestant qu&apos;il assume financièrement son conjoint et ses enfants pendant le séjour.</span>
          </li>
          <li className="flex gap-3">
            <span className="text-fuchsia-500 flex-shrink-0">📌</span>
            <span><strong className="text-white">La page de passeport et le visa DTV du titulaire principal</strong>, conformément à la liste de Paris.</span>
          </li>
        </ul>

        <div className="border border-fuchsia-500/30 bg-fuchsia-500/5 rounded-xl p-5 mt-4">
          <p className="text-fuchsia-400 font-semibold mb-2">💡 Ce que ça change concrètement</p>
          <p className="text-gray-400 text-sm">
            Une famille mariée de quatre personnes justifie de <strong><MontantFonds prefixe="" personnes={4} /></strong> : l&apos;ambassade de Paris exige 15 000 € par demandeur, enfants compris, sur chacun des trois derniers relevés mensuels. Le mariage ne réduit pas la somme, il évite au conjoint d&apos;avoir à prouver sa propre activité professionnelle. Pour un couple pacsé, la somme est identique par tête, mais <strong>chaque adulte doit en plus justifier de sa propre voie d&apos;éligibilité</strong> — c&apos;est tout l&apos;objet de la section suivante.
          </p>
        </div>
      </section>

      {/* ── SECTION 2 ── */}
      <section className="mb-12" id="reconnaissance-unions">
        <h2 className="text-2xl font-bold text-white mb-4 scroll-mt-24">
          2. Reconnaissance des unions : Votre couple est-il éligible ?
        </h2>
        <p className="mb-4">
          Pour pouvoir lier administrativement deux dossiers de visa sur la base d'une union, celle-ci doit être formellement reconnue par la législation de l'Immigration thaïlandaise.
        </p>
        <figure className="my-8">
          <Image
            src="/images/blog/visa-dtv-famille-seuil-financier.jpg"
            alt="Mariage reconnu : le conjoint se rattache au dossier du titulaire. PACS non reconnu : chaque adulte doit monter son propre dossier."
            width={1200}
            height={800}
            className="rounded-2xl border border-white/10"
          />
          <figcaption className="mt-3 text-sm text-gray-500">
            Mariés : le conjoint se rattache et n&apos;a aucune activité à justifier. Pacsés : deux dossiers indépendants, chacun avec sa propre voie d&apos;éligibilité. C&apos;est le document d&apos;état civil qui fait la différence.
          </figcaption>
        </figure>

        <h3 className="text-xl font-bold text-white mb-3 mt-6">Le Mariage Civil : La norme de référence</h3>
        <p className="mb-4">
          Le Code civil et commercial thaïlandais reconnaît la validité des mariages célébrés à l'étranger, à la condition stricte qu'ils aient fait l'objet d'un enregistrement civil officiel dans le pays d'origine.
        </p>
        <p className="mb-4">
          <strong>Égalité matrimoniale :</strong> Il est important de noter une avancée historique majeure. Depuis l'entrée en vigueur de la <a href="https://www.ratchakitcha.soc.go.th/" target="_blank" rel="noopener noreferrer" className="text-fuchsia-400 hover:underline">Marriage Equality Act</a> le 23 janvier 2025, la Thaïlande reconnaît pleinement le mariage sans distinction de genre. Les couples de même sexe légalement mariés bénéficient donc exactement des mêmes droits migratoires et consulaires que les couples hétérosexuels.
        </p>
        <p className="mb-4">
          <strong>Les justificatifs requis à Paris :</strong> l'acte de mariage, l'acte de naissance ou le livret de famille peuvent établir le lien familial. Il faut également joindre la page de passeport et le DTV du titulaire principal. La <a href="https://www.thaiembassy.fr/fr/visa-rdv/les-types-de-visa-et-les-documents-necessaires/dtv/" target="_blank" rel="noopener noreferrer" className="text-fuchsia-400 hover:underline">liste officielle</a> ne présente pas la traduction et la double légalisation comme systématiques pour ces pièces : faites confirmer les éventuelles formalités supplémentaires adaptées à vos documents.
        </p>

        <h3 className="text-xl font-bold text-white mb-3 mt-8">Le PACS et le Concubinage : Le point de blocage</h3>
        <p className="mb-4">
          C'est le cas de figure le plus fréquent pour les ressortissants français, et le plus problématique : <strong>le droit thaïlandais ne reconnaît ni le PACS (Pacte Civil de Solidarité) ni le concubinage (union de fait).</strong>
        </p>
        <p>
          Présenter une attestation de PACS auprès des services consulaires ne confère aucun droit à l'obtention d'un visa lié au dossier de votre partenaire. Sans certificat de mariage civil, vous êtes considérés, sur le plan migratoire, comme deux individus célibataires distincts. Chacun doit alors répondre de manière autonome aux critères d'une des catégories du DTV.
        </p>
      </section>

      {/* ── SECTION 3 ── */}
      <section className="mb-12" id="options-non-maries">
        <h2 className="text-2xl font-bold text-white mb-4 scroll-mt-24">
          3. Options et stratégies pour un couple non marié
        </h2>
        <p className="mb-4">
          Si vous êtes pacsés ou en union libre, l'expatriation n'est pas impossible. Plusieurs options légales et adaptées à différents profils peuvent être envisagées :
        </p>

        <div className="space-y-6 mt-6">
          <div className="bg-[#111111] border border-white/5 p-6 rounded-2xl">
            <h4 className="text-fuchsia-500 font-bold mb-2">Option A : La double demande de DTV</h4>
            <p className="text-gray-400 text-sm leading-relaxed">
              De nombreux couples choisissent de demander deux visas DTV distincts. Le premier partenaire postule au titre de la catégorie <em>Workcation / Freelance</em>. Le second, s'il ne dispose pas d'une activité éligible au télétravail, explore la <Link href="/blog/visa-dtv-soft-power-ecoles" className="text-fuchsia-500 hover:underline font-medium">voie du Soft Power</Link> en s'inscrivant dans un programme culturel vérifié (cours de Muay Thaï intensifs, académie de cuisine agréée par le Ministère de l'Éducation).
            </p>
          </div>
          <div className="bg-[#111111] border border-white/5 p-6 rounded-2xl">
            <h4 className="text-fuchsia-500 font-bold mb-2">Option B : Le mix de visas long séjour</h4>
            <p className="text-gray-400 text-sm leading-relaxed">
              Si un seul des deux partenaires est éligible au DTV et dispose des fonds requis, le couple peut envisager une combinaison de statuts : le partenaire éligible obtient son Visa DTV (5 ans), tandis que le second opte pour un Visa Éducation (Non-ED) en s'inscrivant dans un établissement d'apprentissage linguistique, permettant ainsi de résider légalement.
            </p>
          </div>
          <div className="bg-[#111111] border border-white/5 p-6 rounded-2xl">
            <h4 className="text-fuchsia-500 font-bold mb-2">Option C : L'enregistrement d'un mariage civil</h4>
            <p className="text-gray-400 text-sm leading-relaxed">
              Pour les couples qui envisageaient une union à moyen terme, anticiper l'enregistrement d'un mariage civil en France (ou via les services consulaires) avant le dépôt de la demande de visa simplifie grandement la constitution du dossier et la reconnaissance de la cellule familiale par les autorités.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 4 (TABLEAU COMPARATIF + CONTEXTE) ── */}
      <section className="mb-12" id="dtv-vs-ltr-nono">
        <h2 className="text-2xl font-bold text-white mb-4 scroll-mt-24">
          4. DTV, LTR, Non-O : Quel visa choisir en famille ?
        </h2>
        <p className="mb-4">
          Avant de valider définitivement votre choix, il est crucial de comparer le DTV avec les autres grandes options de visas de long séjour disponibles pour s'installer en Thaïlande. 
        </p>
        <p className="mb-6">
          Pour un couple non marié ou une famille, la dynamique de choix change complètement. Par exemple, bien que le visa LTR (Long-Term Resident) semble idéal sur le papier car il inclut d'office jusqu'à quatre dépendants (conjoint et enfants) sur un seul dossier, ses seuils d'accessibilité financière le rendent hors de portée pour la grande majorité des freelances et digital nomads. À l'inverse, le visa Non-O permet de lier les conjoints mariés, mais interdit formellement de travailler. C'est dans ce contexte très restrictif que le DTV, malgré l'obligation de multiplier les demandes individuelles, s'impose souvent comme l'option la plus viable et rentable pour les familles.
        </p>

        <div className="overflow-x-auto border border-white/10 rounded-2xl bg-[#111111]">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-black/50">
                <th className="text-left py-4 px-5 text-gray-400 font-semibold uppercase tracking-wider text-xs">Type de Visa</th>
                <th className="text-left py-4 px-5 text-gray-400 font-semibold uppercase tracking-wider text-xs">Avantages Principaux</th>
                <th className="text-left py-4 px-5 text-gray-400 font-semibold uppercase tracking-wider text-xs">Limites à Prendre en Compte</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              <tr>
                <td className="py-4 px-5 text-white font-medium">DTV (Destination Thailand Visa)</td>
                <td className="py-4 px-5 text-gray-400">Valable 5 ans, entrées multiples, accessible aux indépendants et profils culturels.</td>
                <td className="py-4 px-5 text-gray-400">Une demande et 15 000 € par personne à Paris. Le mariage dispense le conjoint de justifier d&apos;une activité éligible, pas des fonds.</td>
              </tr>
              <tr>
                <td className="py-4 px-5 text-white font-medium">Non-O (Conjoint de résident)</td>
                <td className="py-4 px-5 text-gray-400">Permet de lier les statuts si l'un des deux possède un visa de travail (Non-B).</td>
                <td className="py-4 px-5 text-gray-400">Interdiction stricte de travailler par défaut (sauf démarche complexe d'adjonction de permis).</td>
              </tr>
              <tr>
                <td className="py-4 px-5 text-white font-medium">LTR (Long-Term Resident)</td>
                <td className="py-4 px-5 text-gray-400">Valable 10 ans, permet d'inclure directement jusqu'à 4 dépendants (conjoint/enfants).</td>
                <td className="py-4 px-5 text-gray-400">Accessible uniquement aux profils à très hauts revenus ou investisseurs majeurs.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ── SECTION 5 ── */}
      <section className="mb-12" id="parcours-administratif">
        <h2 className="text-2xl font-bold text-white mb-4 scroll-mt-24">
          5. Traduction et légalisation : si elles sont demandées
        </h2>
        <p className="mb-4">
          Avant d'engager des frais, distinguez les pièces exigées pour le DTV des formalités de légalisation d'un acte français. La liste DTV de Paris accepte le livret de famille et ne demande pas une double légalisation systématique. Si le poste réclame un document légalisé, suivez la procédure correspondant à cet acte.
        </p>
        <figure className="my-8">
          <Image
            src="/images/blog/visa-dtv-famille-legalisation.jpg"
            alt="Double légalisation des actes d&apos;état civil français pour un dossier DTV familial"
            width={1200}
            height={800}
            className="rounded-2xl border border-white/10"
          />
          <figcaption className="mt-3 text-sm text-gray-500">
            Si une légalisation est demandée, le circuit publié passe par le notariat français puis l&apos;ambassade, sous réserve des exceptions territoriales.
          </figcaption>
        </figure>
        
        <div className="border border-red-500/30 bg-red-500/5 rounded-xl p-5 mb-6">
          <p className="text-red-400 font-semibold mb-2">⚠️ Note juridique importante :</p>
          <p className="text-gray-400 text-sm">
            Une demande de légalisation ne se confond pas avec une apostille. Vérifiez la formalité attendue avant de commander une traduction ou de faire certifier un acte.
          </p>
        </div>

        <p className="mb-4">
          La <a href="https://www.thaiembassy.fr/fr/service-consulaire/legalisation/legalisation-francais/" target="_blank" rel="noopener noreferrer" className="text-fuchsia-400 hover:underline">procédure de légalisation publiée par Paris</a> prévoit :
        </p>
        <ol className="list-decimal pl-5 space-y-2 mb-6 text-gray-400 marker:text-white marker:font-bold">
          <li><strong>En France :</strong> légalisation préalable par la chambre ou le conseil des notaires compétent. L'ambassade vérifie notamment le code QR, le numéro de dossier et la date de délivrance.</li>
          <li><strong>Traduction :</strong> suivre les exigences de la procédure applicable à l'acte et à sa traduction. Pour la procédure avec traduction thaïlandaise, celle-ci doit aussi reprendre la vignette notariale.</li>
          <li><strong>À l'ambassade :</strong> sur-légalisation des pièces préalablement légalisées, selon les instructions du service.</li>
        </ol>
        <p className="mb-4 text-sm text-gray-400">
          Exception publiée : les actes publics établis en Nouvelle-Calédonie, en Polynésie française, à Wallis-et-Futuna et dans les Terres australes et antarctiques françaises relèvent encore du MEAE pour la première légalisation.
        </p>

        <p>
          Concernant la question géographique du dépôt, ce n'est plus une question de préférence depuis le 31 août 2026 : la demande doit être déposée auprès du poste consulaire dont vous relevez par votre nationalité ou par votre résidence légale — la plateforme e-Visa rattachée à Paris pour un Français vivant en France. Déposer auprès d'une ambassade thaïlandaise d'un pays limitrophe en Asie n'est plus une option pour qui ne réside pas dans ce pays : ce n'est pas seulement plus compliqué qu'avant, c'est fermé.
        </p>
      </section>

      {/* ── SECTION 6 ── */}
      <section className="mb-14" id="accompagnement-specialise">
        <h2 className="text-2xl font-bold text-white mb-4 scroll-mt-24">
          6. L'importance d'un accompagnement spécialisé
        </h2>
        <p className="mb-4">
          Aligner des relevés bancaires, prouver des liens de filiation et coordonner les demandes simultanées de toute une famille exige une rigueur absolue. Une simple erreur de traduction ou l'omission d'un justificatif peut entraîner le rejet de l'ensemble des dossiers du foyer.
        </p>
        <p className="mb-4">
          Avec DTV Thaïlande, j'accompagne les expatriés et les professionnels indépendants pour <strong>sécuriser chaque étape</strong> de leur transition vers la Thaïlande :
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <div className="border border-white/5 bg-[#111111] rounded-2xl p-6">
            <h3 className="text-fuchsia-500 font-bold mb-3 uppercase tracking-wider text-xs">Un dossier préparé étape par étape</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li>🛡️ <strong className="text-white">Audit de conformité :</strong> Analyse de votre situation familiale et validation des pièces justificatives.</li>
              <li>🛡️ <strong className="text-white">Précision technique :</strong> Respect strict des exigences financières et des déclarations (TDAC).</li>
              <li>🛡️ <strong className="text-white">Garantie de réévaluation :</strong> Restructuration sans frais si l'ambassade réclame des documents additionnels.</li>
            </ul>
          </div>
          <div className="flex flex-col justify-center">
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              L'expatriation familiale est un projet de vie majeur. Ne laissez pas un flou administratif en compromettre la réussite. Confiez-moi la préparation de vos dossiers de visa.
            </p>
            <Link href="/contact" className="text-fuchsia-400 hover:underline text-sm font-semibold">
              → Discuter de mon dossier familial avec un expert
            </Link>
          </div>
        </div>
      </section>

      {/* ── ENCART AUTEUR ── */}
      <div className="my-14 bg-[#111111] border border-gray-800 p-6 md:p-8 rounded-3xl flex flex-col md:flex-row items-center md:items-start gap-6 shadow-lg">
        <PhotoAuteur accent="fuchsia" />
        <div className="text-center md:text-left">
          <h3 className="text-xl font-bold text-white mb-1">Matthieu Moretti</h3>
          <p className="text-fuchsia-500 text-xs font-semibold mb-3 uppercase tracking-wider">Expertise Visas & Mobilité</p>
          <p className="text-gray-400 text-sm leading-relaxed">
            Entrepreneur et consultant basé à Phuket, j'accompagne les familles et les professionnels indépendants dans la structuration légale de leur départ. En contact direct avec la réalité administrative, je prépare un dossier sans approximation pour sécuriser votre arrivée.
          </p>
        </div>
      </div>

      {/* ── MAILLAGE INTERNE ── */}
      <div className="bg-[#111111] border border-white/5 rounded-2xl p-6 mb-12">
        <p className="text-white font-bold text-sm mb-4">📚 À lire pour compléter votre dossier :</p>
        <ul className="space-y-3">
          <li>
            <Link href="/blog/fonds-bancaires-visa-dtv" className="text-fuchsia-400 hover:text-fuchsia-300 hover:underline text-sm transition-colors">
              → Fonds bancaires Visa DTV : faut-il bloquer les 500 000 THB pendant 3 ou 6 mois ?
            </Link>
          </li>
          <li>
            <Link href="/blog/visa-dtv-freelance-auto-entrepreneur" className="text-fuchsia-400 hover:text-fuchsia-300 hover:underline text-sm transition-colors">
              → Indépendants & Télétravail : Comment valider son activité pour le DTV
            </Link>
          </li>
          <li>
            <Link href="/blog/tdac-thailande-carte-arrivee" className="text-fuchsia-400 hover:text-fuchsia-300 hover:underline text-sm transition-colors">
              → TDAC Thaïlande 2026 : Le formulaire d'arrivée numérique obligatoire
            </Link>
          </li>
        </ul>
      </div>

      {/* ── FAQ INTERNE ── */}
      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-6">FAQ : DTV en Famille</h2>
        <div className="space-y-4">
          {faqSchema.mainEntity.map((item) => (
            <details key={item.name} className="group border border-gray-800 rounded-xl overflow-hidden">
              <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer list-none bg-[#111111] hover:bg-[#161616] transition-colors">
                <span className="text-white font-semibold text-sm">{item.name}</span>
                <span className="text-gray-500 text-lg flex-none transition-transform group-open:rotate-45">+</span>
              </summary>
              <div className="px-5 py-4 bg-[#0d0d0d] border-t border-gray-800">
                <p className="text-gray-400 text-sm leading-relaxed">{item.acceptedAnswer.text}</p>
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* ── ZONE DE CONVERSION PRINCIPALE ── */}
      <div className="mt-4 bg-[#111111] border border-gray-800 p-8 md:p-10 rounded-3xl shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-fuchsia-500 opacity-5 rounded-full blur-3xl" />
        <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 relative z-10">
          Sécurisez votre expatriation familiale
        </h3>
        <p className="text-gray-400 mb-8 text-sm md:text-base relative z-10">
          Ne laissez pas une erreur de traduction ou une mauvaise interprétation de la loi briser votre projet. Je prends en charge la vérification et le montage de votre dossier consulaire de A à Z.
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
      <PartageArticle slug="visa-dtv-couple-famille-pacs" variant="fin" />

      <BlogNavigation variant="article-bottom" />
    </article>
  );
}
