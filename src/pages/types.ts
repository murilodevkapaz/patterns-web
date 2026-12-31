/* Types for pattern sections and patterns just to define the structure of pattern content */

type ISection = {
  heading: string;
  text?: string;
  image?: string;
  code?: string;
};

type IPattern = {
  title: string;
  description: string;
  sections: ISection[];
};
