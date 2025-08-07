import { ViewSchema } from "../domain/services";

export const aboutUsSchema: ViewSchema = [
  {
    id: 1,
    textHeader: 'ABOUT_US.TITLE',
    textSub: [
      'ABOUT_US.PARAGRAPH_1',
      'ABOUT_US.PARAGRAPH_2',
      'ABOUT_US.PARAGRAPH_3'
    ],
    image: 'assets/about/andressa-moni.jpg',
    showText: false
  }
];
