const formateur = new Intl.NumberFormat("fr-FR", {
  maximumFractionDigits: 0,
});

export const formatPrix = (prix: number | null | undefined) => {
  if (prix === null || prix === undefined) return "Sur devis";
  return `${formateur.format(prix)} FCFA`;
};

export const formatDate = (date: Date | string | null | undefined) => {
  if (!date) return "";
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
};
