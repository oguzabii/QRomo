export const languages = ['de', 'en', 'tr', 'fr', 'it', 'es'] as const;

export type Language = (typeof languages)[number];

export type Dictionary = {
  common: {
    appName: string;
    continue: string;
  };
  home: {
    title: string;
    subtitle: string;
    tiles: {
      menu: string;
      waiter: string;
      pay: string;
      offers: string;
      games: string;
      recommendation: string;
    };
  };
};
