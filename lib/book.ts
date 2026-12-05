/**
 * Links and media for "Have You Read Dimitrios Lately?".
 *
 * TODO (content): drop the real PDF and audio files into `public/` and
 * update the paths below.
 */

export type Store = {
  id: string;
  name: string;
  /** Where the store sells or lists the book (opens in a new tab). */
  url: string;
  /** Logo under `public/assets/stores/`, shown on a white plate. */
  logo: string;
  /** Rendered logo height in px; keeps wide and tall wordmarks visually even. */
  logoHeight: number;
  /** Short hint shown under the name, e.g. the market the store serves. */
  region: string;
};

export const book = {
  title: "Have You Read Dimitrios Lately?",
  author: "Dimitrios Laskaris",
  isbn: "9798183102079",
  /** "Read Book" — the PDF / e-book download. */
  readUrl: "/downloads/have-you-read-dimitrios-lately.pdf",
  /** "Buy This Book" — stores listed in the chooser dialog, in display order. */
  stores: [
    {
      id: "amazon",
      name: "Amazon",
      url: "https://www.amazon.com/s?k=9798183102079",
      logo: "/assets/stores/amazon.svg",
      logoHeight: 34,
      region: "Worldwide",
    },
    {
      id: "barnes-noble",
      name: "Barnes & Noble",
      url: "https://www.barnesandnoble.com/w/have-you-read-dimitrios-lately-dimitrios-laskaris/1151951628?ean=9798183102079",
      logo: "/assets/stores/barnes-noble.svg",
      logoHeight: 30,
      region: "United States",
    },
    {
      id: "thriftbooks",
      name: "ThriftBooks",
      url: "https://www.thriftbooks.com/w/have-you-read-dimitrios-lately/60947516/#edition=77078116&idiq=91403320",
      logo: "/assets/stores/thriftbooks.svg",
      logoHeight: 36,
      region: "United States",
    },
    {
      id: "abebooks",
      name: "AbeBooks",
      url: "https://www.abebooks.com/servlet/SearchResults?isbn=9798183102079",
      logo: "/assets/stores/abebooks.svg",
      logoHeight: 36,
      region: "Worldwide",
    },
    {
      id: "alibris",
      name: "Alibris",
      url: "https://www.alibris.com/booksearch.detail?invId=19153892242&pwork=59250306&pisbn=9798183102079",
      logo: "/assets/stores/alibris.png",
      logoHeight: 30,
      region: "United States",
    },
    {
      id: "orell-fuessli",
      name: "Orell Füssli",
      url: "https://www.orellfuessli.ch/shop/home/artikeldetails/A1082670921",
      logo: "/assets/stores/orell-fuessli.svg",
      logoHeight: 28,
      region: "Switzerland",
    },
    {
      id: "zvab",
      name: "ZVAB",
      url: "https://www.zvab.com/servlet/SearchResults?isbn=9798183102079",
      logo: "/assets/stores/zvab.svg",
      logoHeight: 34,
      region: "Germany",
    },
  ] satisfies Store[],
  /** "Listen Novel" — audiobook narrations. */
  audio: {
    male: "/audio/have-you-read-dimitrios-lately-male.mp3",
    female: "/audio/have-you-read-dimitrios-lately-female.mp3",
  },
};
