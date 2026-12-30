export type ImageSearchInput = {
  file: File;
  locale: "my" | "rk" | "en";
};

export type ImageSearchMatch = {
  productId: string;
  score: number;
};

export type ImageSearchResult = {
  matches: ImageSearchMatch[];
};

export interface ImageSearchService {
  search(input: ImageSearchInput): Promise<ImageSearchResult>;
}

export const imageSearchService: ImageSearchService = {
  async search() {
    return { matches: [] };
  },
};
