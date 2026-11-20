import type en from "@/i18n/locales/en.json";

type ContactInfoKey = keyof typeof en.contact.info;
type ContactValueKey = Extract<ContactInfoKey, `${string}Value`>;

export const WHATSAPP_NUMBER = "201031611085";

interface ContactLink {
  label: string;
  href: string;
}

interface ContactItem {
  key: Exclude<ContactInfoKey, ContactValueKey>;
  value?: string;
  valueKey?: `contact.info.${ContactValueKey}`;
  href?: string;
  ltr?: boolean;
  links?: readonly ContactLink[];
}

export const contactItems: readonly ContactItem[] = [
  {
    key: "email",
    value: "dev.esraa13@gmail.com",
    href: "mailto:dev.esraa13@gmail.com",
    ltr: true,
  },
  {
    key: "phone",
    value: "+20 103 161 1085",
    href: `tel:+${WHATSAPP_NUMBER}`,
    ltr: true,
  },
  { key: "location", valueKey: "contact.info.locationValue" },
  {
    key: "online",
    links: [
      {
        label: "LinkedIn",
        href: "https://linkedin.com/in/esraa-tarek-frontend",
      },
      { label: "GitHub", href: "https://github.com/esraaTarek13" },
    ],
  },
];
