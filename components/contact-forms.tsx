"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { filieres, mediasOffers, packsPhares, site, studiosServices } from "@/lib/content";

type FormTab = "devis" | "school" | "partenariat";

export function ContactForms({ defaultTab = "devis" }: { defaultTab?: FormTab }) {
  const searchParams = useSearchParams();
  const [tab, setTab] = useState<FormTab>(defaultTab);
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);

  // Devis fields
  const [devisName, setDevisName] = useState("");
  const [devisOrg, setDevisOrg] = useState("");
  const [devisPhone, setDevisPhone] = useState("");
  const [devisEmail, setDevisEmail] = useState("");
  const [devisService, setDevisService] = useState("Photographie professionnelle");
  const [devisBudget, setDevisBudget] = useState("");
  const [devisDate, setDevisDate] = useState("");
  const [devisDesc, setDevisDesc] = useState("");
  const [consent, setConsent] = useState(true);

  // School fields
  const [schoolName, setSchoolName] = useState("");
  const [schoolPhone, setSchoolPhone] = useState("");
  const [schoolEmail, setSchoolEmail] = useState("");
  const [schoolFiliere, setSchoolFiliere] = useState<string>(filieres[0].title);
  const [schoolLevel, setSchoolLevel] = useState("Débutant(e)");
  const [schoolDispo, setSchoolDispo] = useState("Prochaine rentrée");
  const [schoolNote, setSchoolNote] = useState("");

  // Partenariat fields
  const [partOrg, setPartOrg] = useState("");
  const [partContact, setPartContact] = useState("");
  const [partPhone, setPartPhone] = useState("");
  const [partEmail, setPartEmail] = useState("");
  const [partType, setPartType] = useState("Partenariat institutionnel / ONG");
  const [partMsg, setPartMsg] = useState("");

  useEffect(() => {
    const pole = searchParams.get("pole");
    const offre = searchParams.get("offre");
    if (pole === "school") setTab("school");
    else if (pole === "partenariat") setTab("partenariat");
    else if (pole === "studios" || pole === "medias") setTab("devis");

    if (offre) {
      if (pole === "school") setSchoolFiliere(offre);
      else setDevisService(offre);
    }
  }, [searchParams]);

  const allOffers = [
    ...studiosServices.map((s) => `KDS Studios — ${s.title}`),
    ...mediasOffers.map((m) => `KDS Medias — ${m.name}`),
    ...packsPhares.map((p) => p.title),
  ];

  const openWhatsAppWithText = (text: string) => {
    const url = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;
    setSubmittedMsg(text);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const submitDevis = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      "Bonjour KOVART DIGITAL STUDIOS, voici ma demande de devis :",
      `• Nom & Prénom : ${devisName}`,
      devisOrg ? `• Structure : ${devisOrg}` : null,
      `• Téléphone : ${devisPhone}`,
      devisEmail ? `• E-mail : ${devisEmail}` : null,
      `• Prestation souhaitée : ${devisService}`,
      devisDate ? `• Date / Période : ${devisDate}` : null,
      devisBudget ? `• Budget estimatif : ${devisBudget}` : null,
      `• Besoin : ${devisDesc}`,
    ]
      .filter(Boolean)
      .join("\n");
    openWhatsAppWithText(lines);
  };

  const submitSchool = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      "Bonjour KOVART DIGITAL SCHOOL, voici ma demande de préinscription :",
      `• Nom & Prénom : ${schoolName}`,
      `• Téléphone / WhatsApp : ${schoolPhone}`,
      schoolEmail ? `• E-mail : ${schoolEmail}` : null,
      `• Filière / Programme : ${schoolFiliere}`,
      `• Niveau actuel : ${schoolLevel}`,
      `• Disponibilité : ${schoolDispo}`,
      schoolNote ? `• Message : ${schoolNote}` : null,
    ]
      .filter(Boolean)
      .join("\n");
    openWhatsAppWithText(lines);
  };

  const submitPartenariat = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      "Bonjour KOVART DIGITAL, voici une proposition de partenariat :",
      `• Structure : ${partOrg}`,
      `• Contact & Fonction : ${partContact}`,
      `• Téléphone : ${partPhone}`,
      partEmail ? `• E-mail : ${partEmail}` : null,
      `• Nature du partenariat : ${partType}`,
      `• Proposition : ${partMsg}`,
    ]
      .filter(Boolean)
      .join("\n");
    openWhatsAppWithText(lines);
  };

  return (
    <div className="border border-ink/10 bg-white p-5 shadow-[0_20px_50px_rgba(14,33,71,0.08)] sm:p-8">
      {/* Onglets */}
      <div className="grid grid-cols-1 gap-2 border-b border-ink/10 pb-5 sm:grid-cols-3">
        {[
          { id: "devis" as const, label: "Demander un devis", sub: "Studios & Medias" },
          { id: "school" as const, label: "Préinscription", sub: "KDS School" },
          { id: "partenariat" as const, label: "Devenir partenaire", sub: "ONG & Entreprises" },
        ].map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setTab(item.id);
                setSubmittedMsg(null);
              }}
              className={`p-3.5 text-left transition-colors ${
                active
                  ? "bg-navy text-cream"
                  : "border border-ink/10 bg-paper text-navy hover:border-orange"
              }`}
            >
              <span className="block text-xs font-semibold uppercase tracking-[0.15em] text-orange">
                {item.sub}
              </span>
              <span className="mt-0.5 block font-serif text-lg">{item.label}</span>
            </button>
          );
        })}
      </div>

      {submittedMsg ? (
        <div className="mt-6 border-l-4 border-orange bg-cream p-5 text-navy">
          <p className="font-serif text-2xl">Demande prête et transmise !</p>
          <p className="mt-1 text-sm text-ink/80">
            Votre récapitulatif s’est ouvert dans WhatsApp vers le numéro officiel de KDS (
            <strong>{site.phoneDisplay}</strong>). Si la fenêtre ne s’est pas ouverte, cliquez
            ci-dessous :
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(submittedMsg)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-orange px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-white"
            >
              Ouvrir dans WhatsApp
            </a>
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent("Demande KDS (" + tab + ")")}&body=${encodeURIComponent(submittedMsg)}`}
              className="border border-navy/30 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-navy hover:border-orange hover:text-orange"
            >
              Envoyer aussi par e-mail
            </a>
            <button
              type="button"
              onClick={() => setSubmittedMsg(null)}
              className="border border-navy/25 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-navy"
            >
              Modifier le formulaire
            </button>
          </div>
        </div>
      ) : null}

      {/* FORMULAIRE 1 : DEVIS */}
      {tab === "devis" ? (
        <form onSubmit={submitDevis} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                Nom et prénom *
              </span>
              <input
                type="text"
                required
                value={devisName}
                onChange={(e) => setDevisName(e.target.value)}
                placeholder="Ex. : Jean-Marc Houngbédji"
                className="mt-1.5 w-full border border-ink/20 bg-paper px-3.5 py-2.5 text-sm text-ink"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                Entreprise / Organisation (facultatif)
              </span>
              <input
                type="text"
                value={devisOrg}
                onChange={(e) => setDevisOrg(e.target.value)}
                placeholder="Nom de votre structure"
                className="mt-1.5 w-full border border-ink/20 bg-paper px-3.5 py-2.5 text-sm text-ink"
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                Téléphone / WhatsApp *
              </span>
              <input
                type="tel"
                required
                value={devisPhone}
                onChange={(e) => setDevisPhone(e.target.value)}
                placeholder="+229 01 ..."
                className="mt-1.5 w-full border border-ink/20 bg-paper px-3.5 py-2.5 text-sm text-ink"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                Adresse e-mail
              </span>
              <input
                type="email"
                value={devisEmail}
                onChange={(e) => setDevisEmail(e.target.value)}
                placeholder="contact@entreprise.bj"
                className="mt-1.5 w-full border border-ink/20 bg-paper px-3.5 py-2.5 text-sm text-ink"
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <label className="block sm:col-span-1">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                Prestation souhaitée *
              </span>
              <select
                value={devisService}
                onChange={(e) => setDevisService(e.target.value)}
                className="mt-1.5 w-full border border-ink/20 bg-paper px-3.5 py-2.5 text-sm text-ink"
              >
                {allOffers.map((offer) => (
                  <option key={offer} value={offer}>
                    {offer}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                Date ou période souhaitée
              </span>
              <input
                type="text"
                value={devisDate}
                onChange={(e) => setDevisDate(e.target.value)}
                placeholder="Ex. : Janvier 2027"
                className="mt-1.5 w-full border border-ink/20 bg-paper px-3.5 py-2.5 text-sm text-ink"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                Budget estimatif (facultatif)
              </span>
              <input
                type="text"
                value={devisBudget}
                onChange={(e) => setDevisBudget(e.target.value)}
                placeholder="À définir / Estimatif"
                className="mt-1.5 w-full border border-ink/20 bg-paper px-3.5 py-2.5 text-sm text-ink"
              />
            </label>
          </div>

          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
              Description de votre besoin *
            </span>
            <textarea
              required
              rows={4}
              value={devisDesc}
              onChange={(e) => setDevisDesc(e.target.value)}
              placeholder="Précisez le lieu, l’objectif du projet, les livrables attendus..."
              className="mt-1.5 w-full border border-ink/20 bg-paper px-3.5 py-2.5 text-sm text-ink"
            />
          </label>

          <label className="flex items-start gap-2.5 text-xs text-ink/75">
            <input
              type="checkbox"
              required
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 accent-orange"
            />
            <span>
              J’accepte que mes informations soient utilisées par Kovart Digital Studios pour
              traiter ma demande de devis et me recontacter.
            </span>
          </label>

          <button
            type="submit"
            className="shine w-full bg-orange px-6 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-white sm:w-auto"
          >
            Envoyer ma demande de devis →
          </button>
        </form>
      ) : null}

      {/* FORMULAIRE 2 : PRÉINSCRIPTION KDS SCHOOL */}
      {tab === "school" ? (
        <form onSubmit={submitSchool} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                Nom et prénom *
              </span>
              <input
                type="text"
                required
                value={schoolName}
                onChange={(e) => setSchoolName(e.target.value)}
                placeholder="Votre nom complet"
                className="mt-1.5 w-full border border-ink/20 bg-paper px-3.5 py-2.5 text-sm text-ink"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                Téléphone / WhatsApp *
              </span>
              <input
                type="tel"
                required
                value={schoolPhone}
                onChange={(e) => setSchoolPhone(e.target.value)}
                placeholder="+229 01 ..."
                className="mt-1.5 w-full border border-ink/20 bg-paper px-3.5 py-2.5 text-sm text-ink"
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                Filière ou programme souhaité *
              </span>
              <select
                value={schoolFiliere}
                onChange={(e) => setSchoolFiliere(e.target.value)}
                className="mt-1.5 w-full border border-ink/20 bg-paper px-3.5 py-2.5 text-sm text-ink"
              >
                {filieres.map((f) => (
                  <option key={f.num} value={f.title}>
                    {f.title}
                  </option>
                ))}
                <option value="Programme Bourses Women Empowerment">
                  Programme Bourses Women Empowerment (Femmes)
                </option>
                <option value="Programme Vacances Imolè Kids (10-17 ans)">
                  Programme Vacances Imolè Kids (10 à 17 ans)
                </option>
              </select>
            </label>
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                Adresse e-mail (facultatif)
              </span>
              <input
                type="email"
                value={schoolEmail}
                onChange={(e) => setSchoolEmail(e.target.value)}
                placeholder="exemple@email.com"
                className="mt-1.5 w-full border border-ink/20 bg-paper px-3.5 py-2.5 text-sm text-ink"
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                Niveau ou expérience préalable
              </span>
              <select
                value={schoolLevel}
                onChange={(e) => setSchoolLevel(e.target.value)}
                className="mt-1.5 w-full border border-ink/20 bg-paper px-3.5 py-2.5 text-sm text-ink"
              >
                <option value="Débutant(e)">Débutant(e) — Aucune expérience requise</option>
                <option value="Initié(e) / Autodidacte">Initié(e) / Autodidacte</option>
                <option value="Perfectionnement professionnel">
                  Perfectionnement professionnel
                </option>
              </select>
            </label>
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                Disponibilités
              </span>
              <input
                type="text"
                value={schoolDispo}
                onChange={(e) => setSchoolDispo(e.target.value)}
                placeholder="Ex. : Prochaine rentrée / Cours accélérés"
                className="mt-1.5 w-full border border-ink/20 bg-paper px-3.5 py-2.5 text-sm text-ink"
              />
            </label>
          </div>

          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
              Message complémentaire ou questions
            </span>
            <textarea
              rows={3}
              value={schoolNote}
              onChange={(e) => setSchoolNote(e.target.value)}
              placeholder="Vos objectifs professionnels ou questions sur la formation..."
              className="mt-1.5 w-full border border-ink/20 bg-paper px-3.5 py-2.5 text-sm text-ink"
            />
          </label>

          <button
            type="submit"
            className="shine w-full bg-orange px-6 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-white sm:w-auto"
          >
            Valider ma préinscription KDS School →
          </button>
        </form>
      ) : null}

      {/* FORMULAIRE 3 : PARTENARIAT */}
      {tab === "partenariat" ? (
        <form onSubmit={submitPartenariat} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                Nom de la structure *
              </span>
              <input
                type="text"
                required
                value={partOrg}
                onChange={(e) => setPartOrg(e.target.value)}
                placeholder="ONG, Institution, Entreprise, Média..."
                className="mt-1.5 w-full border border-ink/20 bg-paper px-3.5 py-2.5 text-sm text-ink"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                Nom et fonction du contact *
              </span>
              <input
                type="text"
                required
                value={partContact}
                onChange={(e) => setPartContact(e.target.value)}
                placeholder="Nom & Poste"
                className="mt-1.5 w-full border border-ink/20 bg-paper px-3.5 py-2.5 text-sm text-ink"
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                Téléphone *
              </span>
              <input
                type="tel"
                required
                value={partPhone}
                onChange={(e) => setPartPhone(e.target.value)}
                placeholder="+229 ..."
                className="mt-1.5 w-full border border-ink/20 bg-paper px-3.5 py-2.5 text-sm text-ink"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                E-mail
              </span>
              <input
                type="email"
                value={partEmail}
                onChange={(e) => setPartEmail(e.target.value)}
                placeholder="partenariat@organisation.org"
                className="mt-1.5 w-full border border-ink/20 bg-paper px-3.5 py-2.5 text-sm text-ink"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                Nature du partenariat
              </span>
              <select
                value={partType}
                onChange={(e) => setPartType(e.target.value)}
                className="mt-1.5 w-full border border-ink/20 bg-paper px-3.5 py-2.5 text-sm text-ink"
              >
                <option value="Soutien Bourses Women Empowerment">
                  Soutien Bourses Women Empowerment
                </option>
                <option value="Partenariat institutionnel / ONG">
                  Partenariat institutionnel / ONG
                </option>
                <option value="Insertion & Stages apprenants">
                  Insertion & Stages apprenants
                </option>
                <option value="Co-production & Événementiel">
                  Co-production & Événementiel
                </option>
              </select>
            </label>
          </div>

          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
              Proposition / Message *
            </span>
            <textarea
              required
              rows={4}
              value={partMsg}
              onChange={(e) => setPartMsg(e.target.value)}
              placeholder="Décrivez la collaboration envisagée avec Kovart Digital..."
              className="mt-1.5 w-full border border-ink/20 bg-paper px-3.5 py-2.5 text-sm text-ink"
            />
          </label>

          <button
            type="submit"
            className="shine w-full bg-navy px-6 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-cream hover:bg-orange sm:w-auto"
          >
            Transmettre la proposition →
          </button>
        </form>
      ) : null}
    </div>
  );
}
