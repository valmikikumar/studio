
export type Template = {
  id: string;
  slug: string;
  title: string;
  description: string;
  coverUrl: string;
  gdocUrl: string;
  wordFileUrl?: string;
  tags: string[];
  price: number;
  category: string;
  type: 'Docs' | 'Slides' | 'Sheets';
  createdAt?: any;
};

export type NewTemplateData = Omit<Template, 'id' | 'slug'> & {
    slug?: string;
};

export type Category = {
  id: string;
  name: string;
  count: number;
  children?: Category[];
};
