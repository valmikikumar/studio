
export type Template = {
  id: string;
  slug: string;
  title: string;
  description: string;
  coverUrl: string;
  tags: string[];
  price: number;
  category: string;
  type: 'Docs' | 'Slides' | 'Sheets';
};

export type Category = {
  id: string;
  name: string;
  count: number;
  children?: Category[];
};

    