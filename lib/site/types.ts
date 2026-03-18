export type ProfileContact = {
  id: string;
  label: string;
  value: string;
  href: string;
};

export type ProfileCta = {
  id: string;
  label: string;
  href: string;
};

export type ProfileConfig = {
  name: string;
  tagline: string;
  bio: string;
  details: string;
  avatar: string;
  avatarAlt: string;
  contacts: ProfileContact[];
  cta: ProfileCta[];
};

export type DailyItem = {
  id: string;
  date: string;
  title: string;
  summary: string;
  href?: string;
  image?: string;
};

export type FriendLink = {
  id: string;
  name: string;
  url: string;
  description: string;
  avatar?: string;
  tags?: string[];
};

export type PortalKind = "internal" | "external";

export type PortalLink = {
  id: string;
  name: string;
  url: string;
  kind: PortalKind;
  description?: string;
  group?: string;
};
