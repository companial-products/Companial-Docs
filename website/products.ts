export type Product = {
  id: string;
  label: string;
  folder: string;
  name: string;
  description: string;
  logo?: string;
  languages: {
    code: string;
    label: string;
  }[];
};

export const products: Product[] = [
  {
    id: 'brazil',
    label: 'Brazil',
    folder: 'Localization-for-Brazil',
    name: 'Localization for Brazil',
    description: 'Product documentation for the Brazilian localization of Microsoft Dynamics 365 Business Central.',
    languages: [
      {code: 'pt-br', label: 'Português (Brasil)'},
    ],
  },
  {
    id: 'ireland',
    label: 'Ireland',
    folder: 'Localization-for-Ireland',
    name: 'Localization for Ireland',
    description: 'Product documentation for the Irish localization of Microsoft Dynamics 365 Business Central.',
    languages: [
      {code: 'en', label: 'English'},
    ],
  },
  {
    id: 'poland',
    label: 'Poland',
    folder: 'Localization-for-Poland',
    name: 'Localization for Poland',
    description: 'Product documentation for the Polish localization of Microsoft Dynamics 365 Business Central.',
    languages: [
      {code: 'en', label: 'English'},
      {code: 'pl', label: 'Polski'},
    ],
  },
];

export const comingSoonProducts = [
  {
    id: 'portugal',
    name: 'Localization for Portugal',
  },
  {
    id: 'romania',
    name: 'Localization for Romania',
  },
];

export function getFeatureListDocId(
  product: Product,
  languageCode: string
): string {
  return `${product.folder}/${languageCode}/Feature-List/${product.folder}_Feature-List`;
}