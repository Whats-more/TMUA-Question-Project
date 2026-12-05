// Auto-extracted & verified from official UAT-UK (esat-tmua.ac.uk) ESAT preparation PDFs
// Covers NSAA 2016–2023 Part A (Mathematics 1) + unique ENGAA 2018 Part A Q5 + ENGAA 2016–2023 Part B Odd (Mathematics 2)
// Pure mathematics only (Physics, Chemistry, Biology, and duplicate shared items excluded)
import type { TmuaQuestion, YearId } from './tmuaData';

export interface EsatPaperSetMeta {
  year: Exclude<YearId, 'Specimen'>;
  label: string;
  nsaaQp: string;
  nsaaAk: string;
  engaaQp: string;
  engaaAk: string;
  math1Count: number;
  math2Count: number;
}

export const ESAT_OFFICIAL_RESOURCES = {
  prepPortal: 'https://esat-tmua.ac.uk/esat-preparation-materials/',
  math1Guide: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2026/06/30103534/ESAT_Guide_Mathematics_1.pdf',
  math2Notes: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2026/06/30103537/Notes_on_Mathematics_-for_TMUA_and_ESAT_M2.pdf',
};

export const ESAT_PAPER_SETS: EsatPaperSetMeta[] = [
  {
    year: '2023',
    label: '2023 真题',
    nsaaQp: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120523/NSAA_2023_S1_QuestionPaper.pdf',
    nsaaAk: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2023_S1_AnswerKey.pdf',
    engaaQp: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115605/ENGAA_2023_S1_QuestionPaper.pdf',
    engaaAk: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115610/ENGAA_2023_S1_AnswerKey.pdf',
    math1Count: 20,
    math2Count: 10,
  },
  {
    year: '2022',
    label: '2022 真题',
    nsaaQp: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120525/NSAA_2022_S1_QuestionPaper.pdf',
    nsaaAk: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2022_S1_AnswerKey.pdf',
    engaaQp: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115611/ENGAA_2022_S1_QuestionPaper.pdf',
    engaaAk: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115612/ENGAA_2022_S1_AnswerKey.pdf',
    math1Count: 20,
    math2Count: 10,
  },
  {
    year: '2021',
    label: '2021 真题',
    nsaaQp: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_QuestionPaper.pdf',
    nsaaAk: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_AnswerKey.pdf',
    engaaQp: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115611/ENGAA_2021_S1_QuestionPaper.pdf',
    engaaAk: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115613/ENGAA_2021_S1_AnswerKey.pdf',
    math1Count: 20,
    math2Count: 10,
  },
  {
    year: '2020',
    label: '2020 真题',
    nsaaQp: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120533/NSAA_2020_S1_QuestionPaper.pdf',
    nsaaAk: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2020_S1_AnswerKey.pdf',
    engaaQp: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115613/ENGAA_2020_S1_QuestionPaper.pdf',
    engaaAk: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115614/ENGAA_2020_S1_AnswerKey.pdf',
    math1Count: 20,
    math2Count: 10,
  },
  {
    year: '2019',
    label: '2019 真题',
    nsaaQp: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120534/NSAA_2019_S1_QuestionPaper.pdf',
    nsaaAk: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2019_S1_AnswerKey.pdf',
    engaaQp: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115511/ENGAA_2019_S1_QuestionPaper.pdf',
    engaaAk: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115515/ENGAA_2019_S1_AnswerKey.pdf',
    math1Count: 18,
    math2Count: 10,
  },
  {
    year: '2018',
    label: '2018 真题',
    nsaaQp: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120537/NSAA_2018_S1_QuestionPaper.pdf',
    nsaaAk: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120537/NSAA_2018_S1_AnswerKey.pdf',
    engaaQp: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07113017/ENGAA_2018_S1_QuestionPaper.pdf',
    engaaAk: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07113023/ENGAA_2018_S1_AnswerKey.pdf',
    math1Count: 19,
    math2Count: 13,
  },
  {
    year: '2017',
    label: '2017 真题',
    nsaaQp: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120538/NSAA_2017_S1_QuestionPaper.pdf',
    nsaaAk: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120538/NSAA_2017_S1_AnswerKey.pdf',
    engaaQp: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112231/ENGAA_2017_S1_QuestionPaper.pdf',
    engaaAk: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112228/ENGAA_2017_S1_AnswerKey.pdf',
    math1Count: 18,
    math2Count: 13,
  },
  {
    year: '2016',
    label: '2016 真题',
    nsaaQp: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120539/NSAA_2016_S1_QuestionPaper.pdf',
    nsaaAk: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120540/NSAA_2016_S1_AnswerKey.pdf',
    engaaQp: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112055/ENGAA_2016_S1_QuestionPaper.pdf',
    engaaAk: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112109/ENGAA_2016_S1_AnswerKey.pdf',
    math1Count: 18,
    math2Count: 13,
  },
];

export const ESAT_QUESTIONS: TmuaQuestion[] = [
  {
    "id": "ESAT-M1-NSAA-2023-Q01",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2023",
    "paper": 1,
    "qNum": 1,
    "paperPage": 6,
    "workedPage": 1,
    "answer": "A",
    "topic": "geometry",
    "tags": [
      "ESAT Math 1",
      "立体几何"
    ],
    "snippet": "The surface area of a solid sphere of radius R is equal to the total surface area of 10 solid closed cylinders of radius r and height 4 r . Which of the following is an expression for R in terms of r ? 2 (The surface area of a sphere of radius R is 4 π R .) A R = 5 r B R = 12 r C R = 2 5 r 1 D R = 10 r 2 E R = 10 r 3 F R = 10 r 2 G R = 15 r",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120523/NSAA_2023_S1_QuestionPaper.pdf#page=6",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2023_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2023-Q02",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2023",
    "paper": 1,
    "qNum": 2,
    "paperPage": 6,
    "workedPage": 1,
    "answer": "E",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "Which of the following statements is/are correct? 47 33 71 33 1 ÷ = ÷ 93 71 93 47 2 53% of 84 = 84% of 53 2 2 3 ( 2 3 ) = ( 3 2 ) A none of them B 1 only C 2 only D 3 only E 1 and 2 only F 1 and 3 only G 2 and 3 only H 1, 2 and 3",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120523/NSAA_2023_S1_QuestionPaper.pdf#page=6",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2023_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2023-Q03",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2023",
    "paper": 1,
    "qNum": 3,
    "paperPage": 7,
    "workedPage": 1,
    "answer": "C",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1",
      "统计量"
    ],
    "snippet": "Which of the following is a correct rearrangement of q − r y = p – s − x to make x the subject? q − r A x = s – p + y q − r B x = – s p + y q − r C x = s – p − y q − r D x = – s p − y q − r E x = s – y − p q − r F x = – s y − p",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120523/NSAA_2023_S1_QuestionPaper.pdf#page=7",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2023_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2023-Q04",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2023",
    "paper": 1,
    "qNum": 4,
    "paperPage": 7,
    "workedPage": 1,
    "answer": "A",
    "topic": "number_stats",
    "tags": [
      "ESAT Math 1",
      "单调性",
      "统计量"
    ],
    "snippet": "Six numbers in increasing order are: 2, x , x , y , 23.5, 27.5 The mean of the six numbers is 12. The median of the six numbers is 7.25. What is the mode of the six numbers? A 4.5 B 4.75 C 5 D 9.625 E 10 F 11.75",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120523/NSAA_2023_S1_QuestionPaper.pdf#page=7",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2023_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2023-Q05",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2023",
    "paper": 1,
    "qNum": 5,
    "paperPage": 8,
    "workedPage": 1,
    "answer": "F",
    "topic": "geometry",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "X N Y M P W Z [diagram not to scale] WXYZ is a square of side length 1. WM : MX = 1 : 2 XN : NY = 3 : 1 YP : PZ = 4 : 1 What is the area of triangle MNP ? 1 A 3 2 B 5 9 C 20 1 D 30 19 E 60 23 F 60",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120523/NSAA_2023_S1_QuestionPaper.pdf#page=8",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2023_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2023-Q06",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2023",
    "paper": 1,
    "qNum": 6,
    "paperPage": 9,
    "workedPage": 1,
    "answer": "D",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "Which of the following is a simplification of 4 x − 8 x − 6 ÷ 2 3 x + 4 x − 12 x − 36 x 1 A 4 1 B 4 x C 4 D 4 x 4 x x ( + 6 ) E ( x − 6 ) 4 x x ( − 6 ) F ( x + 6 ) 4 G 2 x x ( + 6 ) 4 H 2 x x ( − 6 )",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120523/NSAA_2023_S1_QuestionPaper.pdf#page=9",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2023_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2023-Q07",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2023",
    "paper": 1,
    "qNum": 7,
    "paperPage": 9,
    "workedPage": 1,
    "answer": "D",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "Given that 2( x − 2) 27 3 2 = (81) ( 2 x − 3 ) 9 what is the value of x ? A 0 B 2.5 C 3 D 6 E 7.5 F 9 G 10.5 H 12",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120523/NSAA_2023_S1_QuestionPaper.pdf#page=9",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2023_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2023-Q08",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2023",
    "paper": 1,
    "qNum": 8,
    "paperPage": 10,
    "workedPage": 1,
    "answer": "E",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "2 The solutions of the equation 3 x – 6 x – 2 = 0 are p and q , where p > q . What is the value of 3 p + 2 q ? 2 A – 10 – 15 3 2 B – 10 – 3 3 1 C – 5 – 15 3 1 D – 5 – 3 3 1 E 5 + 15 3 1 F 5 + 3 3 2 G 10 + 15 3 2 H 10 + 3 3",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120523/NSAA_2023_S1_QuestionPaper.pdf#page=10",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2023_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2023-Q09",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2023",
    "paper": 1,
    "qNum": 9,
    "paperPage": 10,
    "workedPage": 1,
    "answer": "D",
    "topic": "number_stats",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "Last year, the salary of the coach of a football club was 80% of the salary of the star player. At the start of the new year, the coach received a 15% increase in salary and the star player received a 38% increase in salary. What percentage of the star player’s new salary is the coach’s new salary? A 46% B 57% 3 C 61 % 5 2 D 66 3 % E 77% 83 1 F 3 %",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120523/NSAA_2023_S1_QuestionPaper.pdf#page=10",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2023_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2023-Q10",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2023",
    "paper": 1,
    "qNum": 10,
    "paperPage": 11,
    "workedPage": 1,
    "answer": "B",
    "topic": "trigonometry",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "Two of the angles of a triangle are 90° and θ , where tan θ = 2 The length of the hypotenuse of the triangle is 3 6 cm. 2 What is the area of the triangle, in cm ? 9 2 A 2 B 9 2 C 9 3 D 9 6 E 18 2 F 18 3 G 18 6",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120523/NSAA_2023_S1_QuestionPaper.pdf#page=11",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2023_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2023-Q11",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2023",
    "paper": 1,
    "qNum": 11,
    "paperPage": 11,
    "workedPage": 1,
    "answer": "B",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "An athlete’s training session consists of several complete repetitions of a three-part programme: –1 1. Walk 100 m at an average speed of 6 km h –1 2. Jog 200 m at an average speed of 10 km h –1 3. Run 100 m at an average speed of 20 km h –1 What is the athlete’s average speed for the complete training session, in km h ? A 7.2 B 9.6 C 11.5 D 12 E 14.4",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120523/NSAA_2023_S1_QuestionPaper.pdf#page=11",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2023_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2023-Q12",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2023",
    "paper": 1,
    "qNum": 12,
    "paperPage": 12,
    "workedPage": 1,
    "answer": "C",
    "topic": "coordinate",
    "tags": [
      "ESAT Math 1",
      "垂直平分线"
    ],
    "snippet": "The line joining the points with coordinates ( q , 2 – q ) and (2 q + 2, q – 4) is perpendicular to the line with equation 3 x – 4 y + 5 = 0 What is the value of q ? 2 A − 5 1 B − 6 C 1 18 D 11 16 E 7 5 F 2 G 6",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120523/NSAA_2023_S1_QuestionPaper.pdf#page=12",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2023_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2023-Q13",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2023",
    "paper": 1,
    "qNum": 13,
    "paperPage": 12,
    "workedPage": 1,
    "answer": "H",
    "topic": "geometry",
    "tags": [
      "ESAT Math 1",
      "立体几何"
    ],
    "snippet": "Two objects X and Y are similar. The surface area of object Y is double the surface area of object X. 3 The volume of object Y is 7 2 cm more than the volume of object X. 3 What is the volume of object X, in cm ? A 14 – 7 2 B 14 + 7 2 42 − 7 2 C 17 42 + 7 2 D 17 7 2 E 3 F 7 2 G 4 – 2 H 4 + 2",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120523/NSAA_2023_S1_QuestionPaper.pdf#page=12",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2023_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2023-Q14",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2023",
    "paper": 1,
    "qNum": 14,
    "paperPage": 13,
    "workedPage": 1,
    "answer": "D",
    "topic": "geometry",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "x , y and z are positive variables. y is inversely proportional to the square of x . When y = 20, x = 3 z is directly proportional to x . When z = 1.2, x = 6 What is z when y = 80? A 0.0225 B 0.03 C 0.15 D 0.3 E 0.36 F 0.6 G 1.2",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120523/NSAA_2023_S1_QuestionPaper.pdf#page=13",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2023_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2023-Q15",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2023",
    "paper": 1,
    "qNum": 15,
    "paperPage": 13,
    "workedPage": 1,
    "answer": "B",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "The equation 4 3 2 ⎛ a × 10 + 2 a × 10 ⎞ 9 ⎜ ⎟ = 8 × 10 ⎜ − 1 ⎟ ⎝ 3 × 10 ⎠ has two solutions for a . What is the positive difference between these two solutions? A 0 B 2 5 C 4 5 D 20 5 E 40 5 F 200 5",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120523/NSAA_2023_S1_QuestionPaper.pdf#page=13",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2023_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2023-Q16",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2023",
    "paper": 1,
    "qNum": 16,
    "paperPage": 14,
    "workedPage": 1,
    "answer": "B",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "For any real number x , the function V ( x ) is defined as: x 2 + 6 x + 7 V ( x ) = 10 What is the smallest value of V ( x )? A 0.001 B 0.01 C 0.1 D 1 E 10 F 100 G 1000",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120523/NSAA_2023_S1_QuestionPaper.pdf#page=14",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2023_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2023-Q17",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2023",
    "paper": 1,
    "qNum": 17,
    "paperPage": 14,
    "workedPage": 1,
    "answer": "E",
    "topic": "coordinate",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "X and Y are the end-points of a line segment. Point P has coordinates ( – 8, 5). ⎯⎯ → ⎛ 4 ⎞ P lies on the line segment XY such that XP : PY is 1 : 2 and XP = ⎜ ⎟ ⎝ − 3 ⎠ ⎯⎯ → ⎛ 7 ⎞ A point Q is such that QY = ⎜ ⎟ ⎝ 6 ⎠ What are the coordinates of point Q ? A (7, 5) B (3, 8) C (1, – 12) D ( – 3, – 10) E ( – 7, – 7) F ( – 11, – 4)",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120523/NSAA_2023_S1_QuestionPaper.pdf#page=14",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2023_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2023-Q18",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2023",
    "paper": 1,
    "qNum": 18,
    "paperPage": 15,
    "workedPage": 1,
    "answer": "C",
    "topic": "sequences",
    "tags": [
      "ESAT Math 1",
      "等差数列"
    ],
    "snippet": "nd th The 2 term of a linear (arithmetic) sequence is equal to twice the 8 term. th 9 The 5 term is 4 th What is the 20 term of the sequence? A – 9 7 B − 4 3 C − 2 D 6 31 E 4 27 F 2",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120523/NSAA_2023_S1_QuestionPaper.pdf#page=15",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2023_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2023-Q19",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2023",
    "paper": 1,
    "qNum": 19,
    "paperPage": 15,
    "workedPage": 1,
    "answer": "C",
    "topic": "trigonometry",
    "tags": [
      "ESAT Math 1",
      "驻点与极值"
    ],
    "snippet": "Find the maximum value of sin x – sin x 2 × 3 where 0° ≤ x ≤ 360° 2 A 3 B 1 3 C 2 D 2 E 3 F 6",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120523/NSAA_2023_S1_QuestionPaper.pdf#page=15",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2023_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2023-Q20",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2023",
    "paper": 1,
    "qNum": 20,
    "paperPage": 16,
    "workedPage": 1,
    "answer": "E",
    "topic": "number_stats",
    "tags": [
      "ESAT Math 1",
      "概率"
    ],
    "snippet": "Two bags contain counters which are identical except for colour. The first bag contains 3 blue and 2 yellow counters. The second bag contains x red, 1 blue and 2 yellow counters. A counter is picked at random from the first bag and placed in the second bag. A counter is then picked at random from the second bag. The probability that this counter is yellow is 0.2. What is the probability that this counter is red? 1 A…",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120523/NSAA_2023_S1_QuestionPaper.pdf#page=16",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2023_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2023-Q21",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2023",
    "paper": 2,
    "qNum": 21,
    "paperPage": 20,
    "workedPage": 1,
    "answer": "H",
    "topic": "number_stats",
    "tags": [
      "ESAT Math 2"
    ],
    "snippet": "2 3 2 x – x – 6 is a factor of x + a x + 2 x + b , where a and b are real constants. What is the value of a + b ? A – 39 B – 21 C – 3 3 D − 5 3 E 5 F 3 G 21 H 39",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115605/ENGAA_2023_S1_QuestionPaper.pdf#page=20",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115610/ENGAA_2023_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2023-Q23",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2023",
    "paper": 2,
    "qNum": 23,
    "paperPage": 21,
    "workedPage": 1,
    "answer": "A",
    "topic": "sequences",
    "tags": [
      "ESAT Math 2",
      "等差数列"
    ],
    "snippet": "An arithmetic progression has first term a and common difference d . The sum of the first 9 terms plus the sum of the first 10 terms is equal to the sum of the first 11 terms. Which of the following is a correct expression for a in terms of d ? 13 A a = − d 4 15 B a = − d 4 16 C a = − d 3 19 D a = − d 3 E a = – 7 d F a = – 8 d",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115605/ENGAA_2023_S1_QuestionPaper.pdf#page=21",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115610/ENGAA_2023_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2023-Q25",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2023",
    "paper": 2,
    "qNum": 25,
    "paperPage": 22,
    "workedPage": 1,
    "answer": "G",
    "topic": "sequences",
    "tags": [
      "ESAT Math 2",
      "等比数列"
    ],
    "snippet": "The first three terms of a convergent geometric progression are: 2 p , p – 3, p – 7 What is the sum to infinity of this progression? A – 54 B – 27 C − 13 1 2 D – 2 E 2 13 1 F 2 G 27 H 54",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115605/ENGAA_2023_S1_QuestionPaper.pdf#page=22",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115610/ENGAA_2023_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2023-Q27",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2023",
    "paper": 2,
    "qNum": 27,
    "paperPage": 23,
    "workedPage": 1,
    "answer": "E",
    "topic": "coordinate",
    "tags": [
      "ESAT Math 2",
      "圆"
    ],
    "snippet": "The diagram shows a circle with centre O . 55° 40° O x [diagram not to scale] What is the value of x ? A 40° B 50° C 55° D 70° E 75° F 80°",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115605/ENGAA_2023_S1_QuestionPaper.pdf#page=23",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115610/ENGAA_2023_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2023-Q29",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2023",
    "paper": 2,
    "qNum": 29,
    "paperPage": 25,
    "workedPage": 1,
    "answer": "F",
    "topic": "algebra",
    "tags": [
      "ESAT Math 2"
    ],
    "snippet": "The function 2 f ( x ) = 2 x – 6 x + 4 can be written in the form 2 f ( x ) = p ( x + q ) + r where p , q and r are constants. What is the value of p ( r – q )? A 2 B 7 2 C 3 – 2 D 3 – 7 2 E 4 – 3 2 F 4 2 – 6 G 4 2 – 12 H 7 2 – 18",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115605/ENGAA_2023_S1_QuestionPaper.pdf#page=25",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115610/ENGAA_2023_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2023-Q31",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2023",
    "paper": 2,
    "qNum": 31,
    "paperPage": 27,
    "workedPage": 1,
    "answer": "E",
    "topic": "algebra",
    "tags": [
      "ESAT Math 2"
    ],
    "snippet": "Which of the following is equal to 3 − 5 2 x d x ∫ 3 − 5 − ( 3 − 5 ) A 0 2 B 3 8 C 3 D 4 28 − 12 5 E 3 F 28 − 12 5",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115605/ENGAA_2023_S1_QuestionPaper.pdf#page=27",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115610/ENGAA_2023_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2023-Q33",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2023",
    "paper": 2,
    "qNum": 33,
    "paperPage": 28,
    "workedPage": 1,
    "answer": "C",
    "topic": "differentiation",
    "tags": [
      "ESAT Math 2"
    ],
    "snippet": "A function f is defined by a b f ( x ) = + x x 2 where a and b are constants. It is given that f ′ (1) = 2 and f ″ ( – 1) = – 2 What is the value of a + b ? A – 5 B – 4 7 C − 5 D – 1 9 E 5 F 2 14 G 5 H 3",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115605/ENGAA_2023_S1_QuestionPaper.pdf#page=28",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115610/ENGAA_2023_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2023-Q35",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2023",
    "paper": 2,
    "qNum": 35,
    "paperPage": 30,
    "workedPage": 1,
    "answer": "A",
    "topic": "exp_log",
    "tags": [
      "ESAT Math 2"
    ],
    "snippet": "Find the real value of x that satisfies 2 2 log 3 ( x + 3 x + 2) = 2 + log 3 ( x + 2 x ) 1 A 8 1 B 7 1 C 6 1 D 2 E 2 F 7",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115605/ENGAA_2023_S1_QuestionPaper.pdf#page=30",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115610/ENGAA_2023_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2023-Q37",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2023",
    "paper": 2,
    "qNum": 37,
    "paperPage": 31,
    "workedPage": 1,
    "answer": "B",
    "topic": "sequences",
    "tags": [
      "ESAT Math 2",
      "二项式展开"
    ],
    "snippet": "⎛ 2 x ⎞ What is the constant term in the simplified binomial expansion of ⎜ + ⎟ ? ⎝ x 4 ⎠ 7 A 2 35 B 8 1 C 16 7 D 256 35 E 1024 1 F 2048",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115605/ENGAA_2023_S1_QuestionPaper.pdf#page=31",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115610/ENGAA_2023_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2023-Q39",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2023",
    "paper": 2,
    "qNum": 39,
    "paperPage": 33,
    "workedPage": 1,
    "answer": "G",
    "topic": "algebra",
    "tags": [
      "ESAT Math 2"
    ],
    "snippet": "Given that 2 2 x + y = 1 what is the greatest possible value of 2 x + 3 y ? 7 A 2 B 3 5 2 C 2 D 7 E 10 13 10 F 10 G 13 12 13 H 13 –1 –1",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115605/ENGAA_2023_S1_QuestionPaper.pdf#page=33",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115610/ENGAA_2023_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2022-Q01",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2022",
    "paper": 1,
    "qNum": 1,
    "paperPage": 6,
    "workedPage": 1,
    "answer": "E",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "Which one of the following is a simplification of 1 2 § · 2 ¨ 3 x z ¸ y ¨ 3 ¸ ¨ y ¸ © ¹ 2 3 xz A 4 y 2 3 xz B 5 y 1 2 2 C 9 x z 5 y 2 9 xz D 4 y 2 9 xz E 5 y 5 2 2 F 9 x z 5 y",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120525/NSAA_2022_S1_QuestionPaper.pdf#page=6",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2022_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2022-Q02",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2022",
    "paper": 1,
    "qNum": 2,
    "paperPage": 6,
    "workedPage": 1,
    "answer": "D",
    "topic": "geometry",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "Triangle PQR has a right angle at Q . 1 The point T lies on QR such that QT = QR 4 PT = 6 cm PR = 12 cm What is the length of QT , in cm? A 2 B 2 3 3 C 2 2 6 D 5 5 2 E 21 7",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120525/NSAA_2022_S1_QuestionPaper.pdf#page=6",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2022_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2022-Q03",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2022",
    "paper": 1,
    "qNum": 3,
    "paperPage": 7,
    "workedPage": 1,
    "answer": "D",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1",
      "不等式"
    ],
    "snippet": "Find the complete set of values of x that satisfy the inequality 3 1 (5 – x ) – (6 – x ) – x < 0 4 2 1 A x < 3 1 B x > 3 3 C x < 5 3 D x > 5 3 E x < 4 3 F x > 4 3 G x < 2 3 H x > 2",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120525/NSAA_2022_S1_QuestionPaper.pdf#page=7",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2022_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2022-Q04",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2022",
    "paper": 1,
    "qNum": 4,
    "paperPage": 7,
    "workedPage": 1,
    "answer": "E",
    "topic": "number_stats",
    "tags": [
      "ESAT Math 1",
      "概率"
    ],
    "snippet": "I have two fair dice, X and Y, each of which has six sides. The faces on X are labelled 1, 1, 2, 3, 4, 5. The faces on Y are labelled 2, 3, 4, 5, 6, 6. I roll the dice together and calculate my total score by adding the number rolled on X to the number rolled on Y. What is the probability that my total score is greater than 9? 1 A 4 1 B 6 1 C 9 5 D 12 5 E 36",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120525/NSAA_2022_S1_QuestionPaper.pdf#page=7",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2022_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2022-Q05",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2022",
    "paper": 1,
    "qNum": 5,
    "paperPage": 8,
    "workedPage": 1,
    "answer": "D",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "Rob keeps a record of what he earns each day. On Monday, he earned 50% less than he earned on Sunday. On Tuesday, he earned 20% more than he earned on Monday. On Wednesday, he earned 30% less than he earned on Tuesday. On Wednesday, he earned £84. How much did Rob earn on Sunday? A £15.12 B £35.28 C £117.60 D £200 E £210 F £300 G £1200 th 2",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120525/NSAA_2022_S1_QuestionPaper.pdf#page=8",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2022_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2022-Q06",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2022",
    "paper": 1,
    "qNum": 6,
    "paperPage": 8,
    "workedPage": 1,
    "answer": "D",
    "topic": "sequences",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "th 2 The n term of a sequence T is ( n – 3) , where n is a positive integer. th The n term of another sequence V is 3 n + p , where p is a constant and n is a positive integer. th th The 10 term in T is equal to twice the 5 term in V. th What is the 4 term in V? A – 16 B 4 C 16.5 D 21.5 E 31 F 46 G 95",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120525/NSAA_2022_S1_QuestionPaper.pdf#page=8",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2022_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2022-Q07",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2022",
    "paper": 1,
    "qNum": 7,
    "paperPage": 9,
    "workedPage": 1,
    "answer": "C",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "Which one of the following is a simplification of 2 2 5 x − 17 x − 12 x + x − 12 ÷ 2 2 25 x − 9 x − x − 6 ( x − 4)( x + 2) A ( x − 3)( x + 4) ( x − 3)( x + 2) B (5 x − 3)( x + 3) ( x − 4)( x + 2) C (5 x − 3)( x + 4) ( x − 4)( x − 3) D (5 x − 3)( x − 6) ( x + 2) E (5 x + 3) ( x + 4)( x − 6) F (5 x + 3)( x + 2) ( x − 3)( x + 2) G (5 x + 3)( x + 3)",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120525/NSAA_2022_S1_QuestionPaper.pdf#page=9",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2022_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2022-Q08",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2022",
    "paper": 1,
    "qNum": 8,
    "paperPage": 9,
    "workedPage": 1,
    "answer": "B",
    "topic": "number_stats",
    "tags": [
      "ESAT Math 1",
      "统计量"
    ],
    "snippet": "S is a list of six numbers: 1, 2, x , x + 1, x + 1, 15 where 2  x  14 The mean of S is one more than the median of S. What is the value of x ? 2 A 2 3 2 B 3 3 2 C 4 3 2 D 5 3 2 E 6 3",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120525/NSAA_2022_S1_QuestionPaper.pdf#page=9",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2022_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2022-Q09",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2022",
    "paper": 1,
    "qNum": 9,
    "paperPage": 10,
    "workedPage": 1,
    "answer": "B",
    "topic": "geometry",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "A rectangle PQRS has length (2 x – 1) cm and width ( x + 1) cm as shown on the diagram. A larger rectangle is made by adding 3 cm to both the length and the width of PQRS , as shown. 2 The larger rectangle has an area of 360 cm . 3 cm Q R ( x + 1) cm P S (2 x – 1) cm 3 cm [diagram not to scale] What is the ratio of PQ to PS ? A 1 : 2 B 4 : 7 C 5 : 8 D 7 : 11 E 10 : 17 F 17 : 31",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120525/NSAA_2022_S1_QuestionPaper.pdf#page=10",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2022_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2022-Q10",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2022",
    "paper": 1,
    "qNum": 10,
    "paperPage": 11,
    "workedPage": 1,
    "answer": "B",
    "topic": "geometry",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "t is inversely proportional to the square of w . t and w are positive numbers. –2 t = 36 when w = 2 × 10 What is the value of w when t = 100 ? – 4 A 1.2 × 10 –2 B 1.2 × 10 –6 C 1.44 × 10 –3 D 1.44 × 10 10 – 4 E × 10 3 10 –2 F × 10 3 –6 G 7.2 × 10 –3 H 7.2 × 10",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120525/NSAA_2022_S1_QuestionPaper.pdf#page=11",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2022_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2022-Q11",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2022",
    "paper": 1,
    "qNum": 11,
    "paperPage": 12,
    "workedPage": 1,
    "answer": "G",
    "topic": "trigonometry",
    "tags": [
      "ESAT Math 1",
      "梯形法则"
    ],
    "snippet": "PQRS is a trapezium as shown. Q R 40 m 30° P S [diagram not to scale] 5 tan RSQ = 8 What is the length of PS , in metres? A 45 B 65 C 80 D 120 40 3 E 25 + 3 64 3 F 40 + 3 G 25 + 40 3 H 64 + 40 3",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120525/NSAA_2022_S1_QuestionPaper.pdf#page=12",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2022_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2022-Q12",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2022",
    "paper": 1,
    "qNum": 12,
    "paperPage": 13,
    "workedPage": 1,
    "answer": "C",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "A cyclist rides along a track to the top of a hill then immediately turns around and descends along the same track to her starting point. –1 She takes 40 minutes at an average speed of 12 km h to reach the top. –1 Her average speed for the whole journey is 15 km h . What is the average speed of her descent? –1 A 16 km h –1 B 18 km h –1 C 20 km h –1 D 24 km h –1 E 30 km h",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120525/NSAA_2022_S1_QuestionPaper.pdf#page=13",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2022_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2022-Q13",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2022",
    "paper": 1,
    "qNum": 13,
    "paperPage": 13,
    "workedPage": 1,
    "answer": "G",
    "topic": "geometry",
    "tags": [
      "ESAT Math 1",
      "立体几何"
    ],
    "snippet": "A solid cylinder has radius r cm and height h cm. A cube has side length 3 r cm. The total surface area of the cylinder is equal to four times the total surface area of the cube. Which of the following is an expression for h in terms of r ? § 18 · A ¨ − 2 ¸ r © ʌ ¹ § 18 · B ¨ − 1 ¸ r © ʌ ¹ 27 r C ʌ § 27 · D ¨ − 1 ¸ r © ʌ ¹ § 27 · E ¨ − 1 ¸ r © 4 ʌ ¹ 108 r F ʌ § 108 · G ¨ − 1 ¸ r © ʌ ¹ § 108 1 · H ¨ − ¸ r © ʌ 2 ¹",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120525/NSAA_2022_S1_QuestionPaper.pdf#page=13",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2022_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2022-Q14",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2022",
    "paper": 1,
    "qNum": 14,
    "paperPage": 14,
    "workedPage": 1,
    "answer": "C",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "2 Consider the equation 2 x + 4 x + c = 0, where c is a constant. The positive difference between the roots of this equation is 10 . What is the value of c ? A – 5 B – 4.5 C – 3 D – 0.5 E 0.75 F 8",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120525/NSAA_2022_S1_QuestionPaper.pdf#page=14",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2022_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2022-Q15",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2022",
    "paper": 1,
    "qNum": 15,
    "paperPage": 14,
    "workedPage": 1,
    "answer": "E",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1",
      "统计量"
    ],
    "snippet": "The variables x and y are related by the equation: 3 2 y + 1 x = 5 − 3 1 − 2 y Which of the following is a rearrangement to make y the subject? x − 4 A y = 3 8 x − 48 x − 6 B y = 3 8 x − 32 x − 2 C y = 3 x − 6 x − 3 D y = 3 x − 4 x − 4 E y = 3 2 x − 12 x − 6 F y = 3 2 x − 8",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120525/NSAA_2022_S1_QuestionPaper.pdf#page=14",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2022_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2022-Q16",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2022",
    "paper": 1,
    "qNum": 16,
    "paperPage": 15,
    "workedPage": 1,
    "answer": "B",
    "topic": "geometry",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "PQR is a triangle as shown. S and T are points on the sides PQ and PR . ST is parallel to QR . PS = 3 cm ST = x cm QS = ( x + 2) cm QR = (2 x + 1) cm P 3 cm x cm S T ( x + 2) cm Q R (2 x + 1) cm [diagram not to scale] What is the length, in cm, of QR ? A 2 + 5 B 2 + 13 C 5 + 2 7 D 5 + 2 11 E 7 F 9",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120525/NSAA_2022_S1_QuestionPaper.pdf#page=15",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2022_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2022-Q17",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2022",
    "paper": 1,
    "qNum": 17,
    "paperPage": 16,
    "workedPage": 1,
    "answer": "E",
    "topic": "geometry",
    "tags": [
      "ESAT Math 1",
      "概率"
    ],
    "snippet": "Three different numbers are chosen at random from 1 , 2 , 3 , 4 , 5 . What is the probability that the three numbers form the three sides of a right-angled triangle? 1 A 15 1 B 10 3 C 10 1 D 3 2 E 5 2 F 3 4 G 5",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120525/NSAA_2022_S1_QuestionPaper.pdf#page=16",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2022_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2022-Q18",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2022",
    "paper": 1,
    "qNum": 18,
    "paperPage": 16,
    "workedPage": 1,
    "answer": "A",
    "topic": "geometry",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "P, Q and R are regular polygons. Q has three times as many sides as P. An interior angle of Q is 10° larger than an interior angle of P. R has twice as many sides as Q. How much larger is an interior angle of R than an interior angle of Q, in degrees? 1 A 2 2 B 5 2 C 6 3 1 D 7 2 E 10 F 15 2 G 16 3",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120525/NSAA_2022_S1_QuestionPaper.pdf#page=16",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2022_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2022-Q19",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2022",
    "paper": 1,
    "qNum": 19,
    "paperPage": 17,
    "workedPage": 1,
    "answer": "D",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1",
      "图像变换"
    ],
    "snippet": "The point ( – 1, 5) is translated to the point (3, 2) by two successive translations. § 3 p · The first translation is by the vector ¨ ¸ © − 4 p ¹ § q · The second translation is by the vector ¨ ¸ © − 2 q ¹ What is the value of p + q ? A – 14 B – 7 C – 5 D – 1 E 1 F 5 G 7 H 14",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120525/NSAA_2022_S1_QuestionPaper.pdf#page=17",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2022_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2022-Q20",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2022",
    "paper": 1,
    "qNum": 20,
    "paperPage": 17,
    "workedPage": 1,
    "answer": "C",
    "topic": "number_stats",
    "tags": [
      "ESAT Math 1",
      "驻点与极值",
      "统计量"
    ],
    "snippet": "Consider the graphs of the form 2 y = x + 2 a x + a What is the complete range of values of a for which the minimum point of the graph lies above the x -axis? A There are no values of a B a < 0 C 0 < a < 1 D – 1 < a < 1 E a < – 1 or a > 1 F a < 0 or a > 1 G a can take any value",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120525/NSAA_2022_S1_QuestionPaper.pdf#page=17",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120531/NSAA_2022_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2022-Q21",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2022",
    "paper": 2,
    "qNum": 21,
    "paperPage": 22,
    "workedPage": 1,
    "answer": "A",
    "topic": "algebra",
    "tags": [
      "ESAT Math 2"
    ],
    "snippet": "Find the value of 4 2 2 x − 3 d x  x x 1 19 A 3 37 B 3 53 C 3 73 D 4 81 E 4 87 F 4",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115611/ENGAA_2022_S1_QuestionPaper.pdf#page=22",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115612/ENGAA_2022_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2022-Q23",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2022",
    "paper": 2,
    "qNum": 23,
    "paperPage": 23,
    "workedPage": 1,
    "answer": "A",
    "topic": "coordinate",
    "tags": [
      "ESAT Math 2",
      "圆",
      "正余弦定理"
    ],
    "snippet": "The diagram shows a semicircle of radius 5 units and a triangle. y 5 ( x, y ) 0 5 10 x The triangle has vertices at (0, 0), (10, 0) and ( x , y ). ( x , y ) is a point on the arc of the semicircle. Which of the following is an expression in terms of x for the area of this triangle? 2 A 5 10 x − x B 5 x 10 − x 2 C 5 x 10 x − x − 20 D 15 x E 25 x F 5 x (10 – x )",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115611/ENGAA_2022_S1_QuestionPaper.pdf#page=23",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115612/ENGAA_2022_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2022-Q25",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2022",
    "paper": 2,
    "qNum": 25,
    "paperPage": 25,
    "workedPage": 1,
    "answer": "B",
    "topic": "geometry",
    "tags": [
      "ESAT Math 2",
      "单调性",
      "立体几何",
      "统计量"
    ],
    "snippet": "Four mathematically similar solids, W, X, Y and Z, have the following properties: • The ratio of the lengths of W to the lengths of X is 1 : 2 • The ratio of the surface area of X to the surface area of Y is 2 : 1 • The ratio of the volume of Y to the volume of Z is 1 : 2 What is the order of the solids when arranged in increasing volume? A W Y X Z B W Y Z X C W Z Y X D Y W X Z E Y W Z X F Y Z W X",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115611/ENGAA_2022_S1_QuestionPaper.pdf#page=25",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115612/ENGAA_2022_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2022-Q27",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2022",
    "paper": 2,
    "qNum": 27,
    "paperPage": 27,
    "workedPage": 1,
    "answer": "A",
    "topic": "algebra",
    "tags": [
      "ESAT Math 2"
    ],
    "snippet": "Which one of the following expressions is equal to 2 ( 2 + 20 ) 3 ( 1 + 5 ) A 5 – 1 5 − 1 B 2 6 5 ( 5 − 1 ) C 31 3 5 ( 5 − 1 ) D 31 − 22 + 10 2 + 11 5 − 4 10 E 2 − 22 + 10 2 + 11 5 − 4 10 F 4",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115611/ENGAA_2022_S1_QuestionPaper.pdf#page=27",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115612/ENGAA_2022_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2022-Q29",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2022",
    "paper": 2,
    "qNum": 29,
    "paperPage": 29,
    "workedPage": 1,
    "answer": "B",
    "topic": "algebra",
    "tags": [
      "ESAT Math 2"
    ],
    "snippet": "Evaluate ∞  1 1 1   + +  r r r   2 3 4  r = 2 21 A 40 3 B 4 13 C 12 157 D 120 11 E 6 23 F 12",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115611/ENGAA_2022_S1_QuestionPaper.pdf#page=29",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115612/ENGAA_2022_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2022-Q31",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2022",
    "paper": 2,
    "qNum": 31,
    "paperPage": 30,
    "workedPage": 1,
    "answer": "A",
    "topic": "algebra",
    "tags": [
      "ESAT Math 2",
      "不等式"
    ],
    "snippet": "What is the complete set of real values of x for which 2 2 x ( x + 4 ) < 21 A – 3 < x < 3 B – 7 < x < 7 C x < – 3 or x > 3 D x < – 7 or x > 7 E – 7 < x < – 3 or 3 < x < 7 F x < – 7 or – 3 < x < 3 or x > 7",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115611/ENGAA_2022_S1_QuestionPaper.pdf#page=30",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115612/ENGAA_2022_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2022-Q33",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2022",
    "paper": 2,
    "qNum": 33,
    "paperPage": 32,
    "workedPage": 1,
    "answer": "D",
    "topic": "trigonometry",
    "tags": [
      "ESAT Math 2",
      "圆",
      "正余弦定理",
      "驻点与极值"
    ],
    "snippet": "A sector of a circle has perimeter 24. For what value of the radius does the sector have the maximum possible area? A 3 2 B 2 6 C 3 6 D 6 E 12 F 18 G 36",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115611/ENGAA_2022_S1_QuestionPaper.pdf#page=32",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115612/ENGAA_2022_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2022-Q35",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2022",
    "paper": 2,
    "qNum": 35,
    "paperPage": 33,
    "workedPage": 1,
    "answer": "D",
    "topic": "geometry",
    "tags": [
      "ESAT Math 2",
      "驻点与极值"
    ],
    "snippet": "2 The curve y = x – x – 6 intersects the x -axis at the points A and B , and has a minimum at the point C . The rectangle ABDE has two of its vertices at A and B . The point C lies on the edge DE , between D and E . What is the area of the rectangle ABDE ? A 6 B 6.25 C 30 D 31.25 E 35 F 36.75 G 42 H 43.75",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115611/ENGAA_2022_S1_QuestionPaper.pdf#page=33",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115612/ENGAA_2022_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2022-Q37",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2022",
    "paper": 2,
    "qNum": 37,
    "paperPage": 35,
    "workedPage": 1,
    "answer": "C",
    "topic": "coordinate",
    "tags": [
      "ESAT Math 2",
      "垂直平分线"
    ],
    "snippet": "A straight line passes through the points (0, 2 a ) and ( a , 0), where a is a positive constant. What is the perpendicular distance of the point P ( a , 2 a ) from this line? 2 A a 5 5 B a 2 2 5 C a 5 4 5 D a 5 3 10 E a 5",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115611/ENGAA_2022_S1_QuestionPaper.pdf#page=35",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115612/ENGAA_2022_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2022-Q39",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2022",
    "paper": 2,
    "qNum": 39,
    "paperPage": 36,
    "workedPage": 1,
    "answer": "F",
    "topic": "exp_log",
    "tags": [
      "ESAT Math 2"
    ],
    "snippet": "Find the sum of the real solutions to the equation x x + 6 2 − ( 2 ) + 12 = 0 A 8 B 16 4 + 2 C 2 2 6 + 2 D 2 2 1 E 1 + log 2 3 2 F 4 + 2 log 2 3 − 4 2",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115611/ENGAA_2022_S1_QuestionPaper.pdf#page=36",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115612/ENGAA_2022_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2021-Q01",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2021",
    "paper": 1,
    "qNum": 1,
    "paperPage": 6,
    "workedPage": 1,
    "answer": "E",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "Simplify fully 2 2 –3 2 5 x y × (5 x y ) × 5 x y where x and y are positive. 1 A 7 2 125 x y 1 B 6 2 125 x y 1 C 6 25 x y 1 D 4 25 x y 1 E 3 5 x 1 F 2 5 x y G 2 x 2 H 5 x y",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_QuestionPaper.pdf#page=6",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2021-Q02",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2021",
    "paper": 1,
    "qNum": 2,
    "paperPage": 7,
    "workedPage": 1,
    "answer": "B",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "Which of the following is a simplification of 2 x + 3 x 2 − 2 12 x + x − 1 where x > 1 ? 7 x − 1 A 4 x − 1 7 x − 2 B 4 x − 1 7 x + 1 C 4 x + 1 7 x + 2 D 4 x + 1 9 x − 1 E 4 x − 1 9 x − 2 F 4 x − 1 9 x + 1 G 4 x + 1 9 x + 2 H 4 x + 1",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_QuestionPaper.pdf#page=7",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2021-Q03",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2021",
    "paper": 1,
    "qNum": 3,
    "paperPage": 8,
    "workedPage": 1,
    "answer": "D",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1",
      "统计量"
    ],
    "snippet": "Which of the following is a rearrangement of p 3 4 + = 2 q r so that q is the subject? 2 r A q = 24 − 3 pr 3 r B q = 2 r − p 6 r C q = 4 − p 6 r D q = 8 − pr r − 2 E q = 12 p 3 r − 6 F q = 4 p pr − 8 G q = 12 p 3 pr − 24 H q = 4 p",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_QuestionPaper.pdf#page=8",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2021-Q04",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2021",
    "paper": 1,
    "qNum": 4,
    "paperPage": 8,
    "workedPage": 1,
    "answer": "A",
    "topic": "coordinate",
    "tags": [
      "ESAT Math 1",
      "圆",
      "切线"
    ],
    "snippet": "A circle has its centre at (0, 0). What is the equation of the tangent that touches the circle at the point (4, 3) ? A 3 y + 4 x = 25 B 3 y – 4 x = 25 C 3 y – 4 x = – 7 D 3 y – 4 x = 7 E 4 y + 3 x = 24 F 4 y – 3 x = 24 G 3 y + 4 x = 24 H 3 y – 4 x = 24",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_QuestionPaper.pdf#page=8",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2021-Q05",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2021",
    "paper": 1,
    "qNum": 5,
    "paperPage": 9,
    "workedPage": 1,
    "answer": "C",
    "topic": "geometry",
    "tags": [
      "ESAT Math 1",
      "立体几何"
    ],
    "snippet": "Two solid cylinders, P and Q, are shown, where x > y . Q P x y x y Cylinder P has diameter x and height y . Cylinder Q has diameter y and height x . What is the positive difference between the total surface areas of P and Q? A 0 π 2 2 B ( x – y ) 4 π 2 2 C ( x – y ) 2 2 2 D π ( x – y ) 2 2 E 2 π ( x – y ) π F x y ( x – y ) 4 G π x y ( x – y )",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_QuestionPaper.pdf#page=9",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2021-Q06",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2021",
    "paper": 1,
    "qNum": 6,
    "paperPage": 10,
    "workedPage": 1,
    "answer": "E",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "Given that x x 13 8 + 27 = 36 x x 5 8 – 27 = 36 what is the value of x ? A – 4 B – 3 C – 2 3 D − 2 2 E − 3 1 F − 2 1 G − 3 1 H − 4",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_QuestionPaper.pdf#page=10",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2021-Q07",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2021",
    "paper": 1,
    "qNum": 7,
    "paperPage": 10,
    "workedPage": 1,
    "answer": "A",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "The price of item P is reduced by 10%. The next day, the new price is increased by 10%. The price of item Q is increased by 10%. The next day, the new price is reduced by 10%. How does the final price of each item compare to the original price of that item? item P final price item Q final price A lower than original lower than original B lower than original higher than original C higher than original lower than orig…",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_QuestionPaper.pdf#page=10",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2021-Q08",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2021",
    "paper": 1,
    "qNum": 8,
    "paperPage": 11,
    "workedPage": 1,
    "answer": "F",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "Here is a pattern of numbers: 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 The pattern of numbers is continued in the same way. What number will appear directly below 196? A 218 B 219 C 220 D 221 E 222 F 223 G 224 H 225",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_QuestionPaper.pdf#page=11",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2021-Q09",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2021",
    "paper": 1,
    "qNum": 9,
    "paperPage": 12,
    "workedPage": 1,
    "answer": "D",
    "topic": "geometry",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "S R 8 cm 8 cm P T Q 4 cm [diagram not to scale] SQT is a right-angled triangle with the right angle at Q . The point R is on SQ such that SR : RQ = 1 : 3 QRP is a right-angled triangle with the right angle at Q . PR = ST = 8 cm QT = 4 cm What is the length of PQ , in cm? A 2 3 B 4 3 C 19 D 37 E 55 F 61",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_QuestionPaper.pdf#page=12",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2021-Q10",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2021",
    "paper": 1,
    "qNum": 10,
    "paperPage": 13,
    "workedPage": 1,
    "answer": "E",
    "topic": "number_stats",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "Pat and Alex have a combined total of £63. The ratio of Pat’s money to Alex’s money is 5 : 2 They each spend an equal amount on sweets. The ratio of Pat’s money to Alex’s money is now 3 : 1 How much did Pat spend on sweets? A £0.50 B £2.00 C £2.25 D £3.00 E £4.50 F £6.75 2",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_QuestionPaper.pdf#page=13",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2021-Q11",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2021",
    "paper": 1,
    "qNum": 11,
    "paperPage": 13,
    "workedPage": 1,
    "answer": "F",
    "topic": "coordinate",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "2 The curve with equation y = x – 4 x + 5 meets the straight line with equation y = 2 x + c at two points, which have x -coordinates p and q , where q > p . Given that q – p = 8, what is the value of the constant c ? A – 43 B – 12 C – 2 D 0 E 2 F 12 G 43",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_QuestionPaper.pdf#page=13",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2021-Q12",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2021",
    "paper": 1,
    "qNum": 12,
    "paperPage": 14,
    "workedPage": 1,
    "answer": "D",
    "topic": "number_stats",
    "tags": [
      "ESAT Math 1",
      "概率"
    ],
    "snippet": "An online company sells storage containers. The following items are available: capacity of container number available 2 litres 2 3 litres 3 7 litres 4 8 litres 1 A customer orders two containers at random from those available. What is the probability that the two containers will have a combined capacity of exactly 10 litres? 7 A 25 14 B 25 7 C 45 14 D 45 7 E 50",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_QuestionPaper.pdf#page=14",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2021-Q13",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2021",
    "paper": 1,
    "qNum": 13,
    "paperPage": 15,
    "workedPage": 1,
    "answer": "F",
    "topic": "trigonometry",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "Given that sin 60 ° − 1 y = cos 60 ° 3 what is the value of y ? 3 A − 9 B − 5 2 + 10 C 3 3 − 8 D 6 3 − 10 E 14 2 − 20 F 15 3 − 26 G 21 3 − 38",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_QuestionPaper.pdf#page=15",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2021-Q14",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2021",
    "paper": 1,
    "qNum": 14,
    "paperPage": 16,
    "workedPage": 1,
    "answer": "E",
    "topic": "trigonometry",
    "tags": [
      "ESAT Math 1",
      "圆"
    ],
    "snippet": "P , Q and R are points on the circumference of a circle with centre O as shown in the diagram. O P 7 cm 140° Q R [diagram not to scale] Angle PQR = 140 ° PR = 7 cm Which of the following expressions gives the radius of the circle, in cm? A 7 sin 10 ° B 3 . 5 sin 55 ° C 3 . 5 sin 70 ° D 7 sin 55 ° 3 . 5 E sin 40 ° 7 F sin 80 ° 3 . 5 G sin 20 ° 7 H sin 40 °",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_QuestionPaper.pdf#page=16",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2021-Q15",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2021",
    "paper": 1,
    "qNum": 15,
    "paperPage": 17,
    "workedPage": 1,
    "answer": "B",
    "topic": "number_stats",
    "tags": [
      "ESAT Math 1",
      "概率"
    ],
    "snippet": "Charlie has a bowl containing red sweets and green sweets only. The sweets are identical in all respects except colour. There are nine sweets in total in the bowl. Charlie eats two sweets from the bowl at random. 5 The probability of Charlie not eating any green sweets is 12 What is the probability that Charlie eats two green sweets? 2 A 27 1 B 12 1 C 9 4 D 27 1 E 6 1 F 4 7 G 12",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_QuestionPaper.pdf#page=17",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2021-Q16",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2021",
    "paper": 1,
    "qNum": 16,
    "paperPage": 18,
    "workedPage": 1,
    "answer": "G",
    "topic": "geometry",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "The following right-angled triangles have the same hypotenuse length. 60° y cm 45° x cm [diagram not to scale] Which of the following is a correct expression for y in terms of x ? A y = 2 x 2 x B y = 2 2 x C y = 3 2 x D y = 6 E y = 6 x 6 x F y = 2 6 x G y = 3 6 x H y = 6",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_QuestionPaper.pdf#page=18",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2021-Q17",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2021",
    "paper": 1,
    "qNum": 17,
    "paperPage": 19,
    "workedPage": 1,
    "answer": "A",
    "topic": "geometry",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "The greatest diagonal distance between the two vertices of a cuboid, as shown in the diagram, is 77 cm. A similar cuboid has all its lengths exactly half the lengths of the original cuboid. The sides of this smaller cuboid are 2 cm, 3 cm and x cm. What is the value of x , in cm? 5 A 2 B 5 5 2 C 2 D 5 2 102 E 2 F 102",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_QuestionPaper.pdf#page=19",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2021-Q18",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2021",
    "paper": 1,
    "qNum": 18,
    "paperPage": 20,
    "workedPage": 1,
    "answer": "F",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "Alex, Cameron and Sam are all taking part in a 400 m race. They are each running at a different constant speed. Alex is running 12% faster than Cameron, whilst Sam is running 2% slower than Cameron. When Alex crosses the finish line, how many metres is Sam from the finish line? A 9.6 B 14 C 24 D 25 E 28 F 50 G 56",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_QuestionPaper.pdf#page=20",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2021-Q19",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2021",
    "paper": 1,
    "qNum": 19,
    "paperPage": 21,
    "workedPage": 1,
    "answer": "H",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "A car journey is m miles long. One kilometre is equivalent to x miles. The car uses one litre of fuel to travel a distance of f kilometres. Fuel for the car costs p pence per litre. Which of the following expressions gives the cost of fuel for this journey, in pounds? (There are 100 pence in one pound.) A 100 f m p x 100 fmp B x 100 mpx C f 100 mp D fx fmpx E 100 fmp F 100 x mpx G 100 f mp H 100 fx",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_QuestionPaper.pdf#page=21",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2021-Q20",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2021",
    "paper": 1,
    "qNum": 20,
    "paperPage": 22,
    "workedPage": 1,
    "answer": "F",
    "topic": "trigonometry",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "How many solutions are there to the equation tan x = 100 x where – 360 ≤ x ≤ 360 ? A 0 B 1 C 2 D 3 E 4 F 5 G infinitely many",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_QuestionPaper.pdf#page=22",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120532/NSAA_2021_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2021-Q21",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2021",
    "paper": 2,
    "qNum": 21,
    "paperPage": 24,
    "workedPage": 1,
    "answer": "C",
    "topic": "algebra",
    "tags": [
      "ESAT Math 2"
    ],
    "snippet": "Given that 2 ⎛ 1 ⎞ y = ⎜ 2 x − ⎟ ⎝ 2 x ⎠ d y 1 find the value of when x = d x 2 A – 12 1 B − 4 C 3 63 D 16 E 5",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115611/ENGAA_2021_S1_QuestionPaper.pdf#page=24",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115613/ENGAA_2021_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2021-Q23",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2021",
    "paper": 2,
    "qNum": 23,
    "paperPage": 25,
    "workedPage": 1,
    "answer": "G",
    "topic": "sequences",
    "tags": [
      "ESAT Math 2",
      "等差数列"
    ],
    "snippet": "A particular arithmetic series has first term a and common difference d . The sum of the first k terms of this series is denoted by S k Which of the following is a simplification of S n +1 – S n –1 ? A d B 2 d C 2 a + d D 2 a + 2 d E 2 a + n d F 2 a + 2 n d G 2 a + (2 n – 1) d H 2 a + (4 n – 2) d",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115611/ENGAA_2021_S1_QuestionPaper.pdf#page=25",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115613/ENGAA_2021_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2021-Q25",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2021",
    "paper": 2,
    "qNum": 25,
    "paperPage": 26,
    "workedPage": 1,
    "answer": "D",
    "topic": "algebra",
    "tags": [
      "ESAT Math 2"
    ],
    "snippet": "Find how many distinct real solutions there are to the equation 2 2 ( x + 4 x + 3) = 1 A 0 B 1 C 2 D 3 E 4",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115611/ENGAA_2021_S1_QuestionPaper.pdf#page=26",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115613/ENGAA_2021_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2021-Q27",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2021",
    "paper": 2,
    "qNum": 27,
    "paperPage": 28,
    "workedPage": 1,
    "answer": "H",
    "topic": "coordinate",
    "tags": [
      "ESAT Math 2",
      "圆"
    ],
    "snippet": "2 2 The line x = 1 divides the circle x + y = 4 into two segments. What is the area of the smaller segment? 2 π 3 A − 3 2 2 π B − 3 3 π 1 C − 2 2 π D − 1 2 1 E π − 2 F π − 1 4 π 3 G − 3 2 4 π H − 3 3",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115611/ENGAA_2021_S1_QuestionPaper.pdf#page=28",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115613/ENGAA_2021_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2021-Q29",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2021",
    "paper": 2,
    "qNum": 29,
    "paperPage": 30,
    "workedPage": 1,
    "answer": "E",
    "topic": "exp_log",
    "tags": [
      "ESAT Math 2",
      "统计量"
    ],
    "snippet": "What is the mean of log 10 27, log 10 64, and log 10 216 ? log 10 307 A 3 log 10 81 B 3 12 log 6 C 10 3 D log 10 64 E log 10 72 F log 10 108",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115611/ENGAA_2021_S1_QuestionPaper.pdf#page=30",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115613/ENGAA_2021_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2021-Q31",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2021",
    "paper": 2,
    "qNum": 31,
    "paperPage": 31,
    "workedPage": 1,
    "answer": "A",
    "topic": "trigonometry",
    "tags": [
      "ESAT Math 2"
    ],
    "snippet": "Which of the following is the largest in value? (All angles are in radians.) A cos 0.5 B cos 0.75 C cos 1 D sin 0.5 E sin 0.75 F sin 1 –6 2",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115611/ENGAA_2021_S1_QuestionPaper.pdf#page=31",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115613/ENGAA_2021_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2021-Q33",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2021",
    "paper": 2,
    "qNum": 33,
    "paperPage": 32,
    "workedPage": 1,
    "answer": "B",
    "topic": "sequences",
    "tags": [
      "ESAT Math 2",
      "等比数列"
    ],
    "snippet": "A geometric progression has first term u 1 = a and common ratio r . 8 The sum to infinity of the geometric progression is 5 3 The sum to infinity of the even-numbered terms ( u 2 + u 4 + u 6 + L ) is 5 What is the value of a + r ? 3 A 5 31 B 25 23 C 5 28 D 5 67 E 8",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115611/ENGAA_2021_S1_QuestionPaper.pdf#page=32",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115613/ENGAA_2021_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2021-Q35",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2021",
    "paper": 2,
    "qNum": 35,
    "paperPage": 33,
    "workedPage": 1,
    "answer": "C",
    "topic": "algebra",
    "tags": [
      "ESAT Math 2"
    ],
    "snippet": "At how many distinct points do the following two curves meet? 2 y = ( x – 4)( x – 2 x – 8) 2 y = – x + 8 x – 16 A 0 B 1 C 2 D 3 E 4 F 5",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115611/ENGAA_2021_S1_QuestionPaper.pdf#page=33",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115613/ENGAA_2021_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2021-Q37",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2021",
    "paper": 2,
    "qNum": 37,
    "paperPage": 34,
    "workedPage": 1,
    "answer": "H",
    "topic": "algebra",
    "tags": [
      "ESAT Math 2"
    ],
    "snippet": "Evaluate 3 3 3 3 + + + L + 27 + 21 24 + 18 21 + 15 9 + 3 3 2 A 2 B 3 2 3 3 C 2 D 3 E 1 + 2 F 3 ( 1 + 2 ) 3 ⎛ 2 ⎞ G ⎜ 1 + ⎟ 3 ⎜ ⎟ ⎝ 2 ⎠ ⎛ 2 ⎞ H 3 ⎜ 1 + ⎟ ⎜ 2 ⎟ ⎝ ⎠ –2",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115611/ENGAA_2021_S1_QuestionPaper.pdf#page=34",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115613/ENGAA_2021_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2021-Q39",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2021",
    "paper": 2,
    "qNum": 39,
    "paperPage": 35,
    "workedPage": 1,
    "answer": "B",
    "topic": "geometry",
    "tags": [
      "ESAT Math 2",
      "驻点与极值"
    ],
    "snippet": "x = 15 y y = √ x S R 0 P Q 0 x PQRS is a rectangle. P and Q lie on the x -axis. Q and R lie on the line x = 15 S lies on the curve y = x What is the maximum possible area of the rectangle? A 5 5 B 10 5 C 50 D 25 5 E 100 F 125",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115611/ENGAA_2021_S1_QuestionPaper.pdf#page=35",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115613/ENGAA_2021_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2020-Q01",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2020",
    "paper": 1,
    "qNum": 1,
    "paperPage": 6,
    "workedPage": 1,
    "answer": "G",
    "topic": "sequences",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "th The n term of a sequence is 2 n – 5. Which row in the table is correct for this sequence? term-to-term rule term which has a value of 17 th A subtract 5 11 th B subtract 5 29 th C subtract 2 11 th D subtract 2 29 th E add 5 11 th F add 5 29 th G add 2 11 th H add 2 29",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120533/NSAA_2020_S1_QuestionPaper.pdf#page=6",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2020_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2020-Q02",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2020",
    "paper": 1,
    "qNum": 2,
    "paperPage": 6,
    "workedPage": 1,
    "answer": "D",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "The admission charge to a cinema is different for adults and children. Admission for 2 adults and 3 children costs £20. Admission for 4 adults and 4 children costs £34. What does admission cost for 6 adults and 2 children? A £27 B £29 C £33 D £39 E £44 F £48 G £72",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120533/NSAA_2020_S1_QuestionPaper.pdf#page=6",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2020_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2020-Q03",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2020",
    "paper": 1,
    "qNum": 3,
    "paperPage": 7,
    "workedPage": 1,
    "answer": "A",
    "topic": "coordinate",
    "tags": [
      "ESAT Math 1",
      "正余弦定理"
    ],
    "snippet": "Q R x P S M PQRS is a square with side length x . M is the midpoint of side PS . A circular arc, with centre M , is drawn inside the square from S to P . Another circular arc, with centre P , is drawn inside the square from S to Q . What is the area of the shaded region in terms of x ? 1 2 A π x 8 3 2 B π x 16 1 2 C π x 4 5 2 D π x 16 3 2 E π x 8 7 2 F π x 16 1 2 G π x 2",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120533/NSAA_2020_S1_QuestionPaper.pdf#page=7",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2020_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2020-Q04",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2020",
    "paper": 1,
    "qNum": 4,
    "paperPage": 8,
    "workedPage": 1,
    "answer": "A",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1",
      "概率"
    ],
    "snippet": "A fair spinner has eight equal sections. Each section has one number written on it, as shown. 3 1 1 3 3 2 1 3 The spinner is spun twice, and the two numbers scored are added. What is the probability that the sum of the two numbers is 5? 1 A 8 5 B 8 1 C 16 3 D 16 25 E 64 55 F 64",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120533/NSAA_2020_S1_QuestionPaper.pdf#page=8",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2020_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2020-Q05",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2020",
    "paper": 1,
    "qNum": 5,
    "paperPage": 9,
    "workedPage": 1,
    "answer": "B",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1",
      "垂直平分线"
    ],
    "snippet": "Consider the four lines with the following equations. 1 2 x + 6 y = 3 2 9 y = 3 x – 4 3 2 y = 6 x + 3 4 4 x + 6 y – 9 = 0 Which two lines are perpendicular? A 1 and 2 B 1 and 3 C 1 and 4 D 2 and 3 E 2 and 4 F 3 and 4 3",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120533/NSAA_2020_S1_QuestionPaper.pdf#page=9",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2020_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2020-Q06",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2020",
    "paper": 1,
    "qNum": 6,
    "paperPage": 9,
    "workedPage": 1,
    "answer": "C",
    "topic": "geometry",
    "tags": [
      "ESAT Math 1",
      "立体几何"
    ],
    "snippet": "3 A balloon contains 5000 cm of gas. The gas in the balloon gradually escapes so that the volume of the balloon decreases. 60% of the volume of the balloon is lost each week. 3 What is the volume of the balloon, in cm , after 3 weeks? A 0 B 128 C 320 D 800 E 1080",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120533/NSAA_2020_S1_QuestionPaper.pdf#page=9",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2020_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2020-Q07",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2020",
    "paper": 1,
    "qNum": 7,
    "paperPage": 10,
    "workedPage": 1,
    "answer": "F",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "Find the sum of the solutions of 2 ⎛ x ⎞ ⎛ x ⎞ 2 ⎜ + 3 ⎟ − ⎜ + 3 ⎟ − 36 = 0 ⎝ 4 ⎠ ⎝ 4 ⎠ A 2 3 B 2 1 C 2 D – 4 E – 13 F – 22 G – 26 H – 34",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120533/NSAA_2020_S1_QuestionPaper.pdf#page=10",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2020_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2020-Q08",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2020",
    "paper": 1,
    "qNum": 8,
    "paperPage": 10,
    "workedPage": 1,
    "answer": "B",
    "topic": "trigonometry",
    "tags": [
      "ESAT Math 1",
      "圆"
    ],
    "snippet": "The equilateral triangle PQR has sides of length 8 cm. A circle, centre O , passes through each of the vertices of the triangle. Find an expression for the circumference of the circle, in cm. sin 60 ° A 8 π 8 π B sin 60 ° cos 60 ° C 8 π 8 π D cos 60 ° tan 60 ° E 8 π 8 π F tan 60 °",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120533/NSAA_2020_S1_QuestionPaper.pdf#page=10",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2020_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2020-Q09",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2020",
    "paper": 1,
    "qNum": 9,
    "paperPage": 11,
    "workedPage": 1,
    "answer": "E",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "Which one of the following expressions is equivalent to a a b – b c c A 0 2 a ( b − 1 ) B bc 2 2 a ( b − c ) C bc 2 2 2 a b − c D abc 2 a ( c − 1 ) E bc 2 2 2 a c − b F abc 2 2 b − a G abc",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120533/NSAA_2020_S1_QuestionPaper.pdf#page=11",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2020_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2020-Q10",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2020",
    "paper": 1,
    "qNum": 10,
    "paperPage": 11,
    "workedPage": 1,
    "answer": "A",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "When the expression 2 2 (2 x + 3) – ( x – 3) 2 is written in the form p ( x + q ) + r , where p , q and r are constants, what is the value of r ? A – 27 B – 9 C 0 D 3 E 15",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120533/NSAA_2020_S1_QuestionPaper.pdf#page=11",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2020_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2020-Q11",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2020",
    "paper": 1,
    "qNum": 11,
    "paperPage": 12,
    "workedPage": 1,
    "answer": "B",
    "topic": "geometry",
    "tags": [
      "ESAT Math 1",
      "立体几何"
    ],
    "snippet": "The number of pairs of winter boots sold on a day is inversely proportional to the cube of the outside temperature on that day, measured in °C. On a day when the outside temperature is 8 °C, 250 pairs of boots are sold. The next day, when the outside temperature is x °C, the number of pairs of boots sold is 700% more than on the previous day. What is the value of x ? A 2 B 4 8 C 3 7 3 D 8 7 E 16",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120533/NSAA_2020_S1_QuestionPaper.pdf#page=12",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2020_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2020-Q12",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2020",
    "paper": 1,
    "qNum": 12,
    "paperPage": 12,
    "workedPage": 1,
    "answer": "F",
    "topic": "number_stats",
    "tags": [
      "ESAT Math 1",
      "统计量"
    ],
    "snippet": "The table shows statistics relating to the test marks of two groups of students. number of mean range students group X 10 36 16 group Y 20 48 21 The results for the two groups of students are combined. What can be deduced about the mean and range of the combined results? A mean = 40, range ≤ 16 B mean = 40, 16 < range < 21 C mean = 40, range ≥ 21 D mean = 44, range ≤ 16 E mean = 44, 16 < range < 21 F mean = 44, rang…",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120533/NSAA_2020_S1_QuestionPaper.pdf#page=12",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2020_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2020-Q13",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2020",
    "paper": 1,
    "qNum": 13,
    "paperPage": 13,
    "workedPage": 1,
    "answer": "A",
    "topic": "number_stats",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "A paint colour is a mixture of red paint, blue paint and yellow paint. The ratio of red paint to blue paint in the mixture is 18 : 5 The ratio of blue paint to yellow paint in the mixture is p : 3 The ratio of red paint to yellow paint in the mixture is 12 : 5 What is the value of p ? A 2 B 4.5 C 5 D 7.5 E 12",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120533/NSAA_2020_S1_QuestionPaper.pdf#page=13",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2020_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2020-Q14",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2020",
    "paper": 1,
    "qNum": 14,
    "paperPage": 13,
    "workedPage": 1,
    "answer": "E",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1",
      "单调性"
    ],
    "snippet": "In a sale, all prices are reduced by 25%. A customer calculates the pre-sale price of a bicycle incorrectly by increasing the marked sale price by 25%. The customer’s calculated pre-sale price is incorrect by £15. What is the correct pre-sale price of the bicycle? A £180 B £195 C £210 D £225 E £240",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120533/NSAA_2020_S1_QuestionPaper.pdf#page=13",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2020_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2020-Q15",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2020",
    "paper": 1,
    "qNum": 15,
    "paperPage": 14,
    "workedPage": 1,
    "answer": "E",
    "topic": "number_stats",
    "tags": [
      "ESAT Math 1",
      "概率"
    ],
    "snippet": "Two identical fair six-sided dice each have their faces numbered from 1 to 6, with one number on each face. Both dice are thrown, and the number on each of the dice is recorded. They are then both thrown again, and the number on each of the dice is recorded. What is the probability that at least one of the four recorded numbers is even? 1 A 4 1 B 2 9 C 16 3 D 4 15 E 16",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120533/NSAA_2020_S1_QuestionPaper.pdf#page=14",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2020_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2020-Q16",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2020",
    "paper": 1,
    "qNum": 16,
    "paperPage": 15,
    "workedPage": 1,
    "answer": "F",
    "topic": "trigonometry",
    "tags": [
      "ESAT Math 1",
      "垂直平分线"
    ],
    "snippet": "Q y z 61° P x S R [diagram not to scale] In the diagram, QS is perpendicular to PR . PS = x cm PQ = y cm QR = z cm angle QRS = 61 ° PSR is a straight line. Which one of the following is an expression for the length z , in cm? 2 2 A y + x sin 61 ° 2 2 B y − x sin 61 ° 2 2 C y + x cos 61 ° 2 2 D y − x cos 61 ° 2 2 y + x E sin 61 ° 2 2 y − x F sin 61 ° 2 2 y + x G cos 61 ° 2 2 y − x H cos 61 °",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120533/NSAA_2020_S1_QuestionPaper.pdf#page=15",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2020_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2020-Q17",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2020",
    "paper": 1,
    "qNum": 17,
    "paperPage": 16,
    "workedPage": 1,
    "answer": "D",
    "topic": "geometry",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "Two vertices of a square are at (1, 1) and (3, 5). What is the difference between the perimeters of the largest and smallest possible squares that can be drawn with these points as two of their vertices? A 0 B 4 3 ( 2 − 2 ) C 4 3 ( 2 − 1 ) D 4 5 ( 2 − 2 ) E 4 5 ( 2 − 1 ) F 4 13 ( 2 − 2 ) G 4 13 ( 2 − 1 ) H 4 3 5 ( 2 − 2 ) 2",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120533/NSAA_2020_S1_QuestionPaper.pdf#page=16",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2020_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2020-Q18",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2020",
    "paper": 1,
    "qNum": 18,
    "paperPage": 16,
    "workedPage": 1,
    "answer": "B",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1",
      "二次函数与判别式"
    ],
    "snippet": "2 The quadratic equation 2 x – p x – 4 = 0, where p is a positive constant, has two solutions that differ by 6. What is the value of p ? A 2 B 4 7 C 12 D 4 11 E 4 34 F 6 30",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120533/NSAA_2020_S1_QuestionPaper.pdf#page=16",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2020_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2020-Q19",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2020",
    "paper": 1,
    "qNum": 19,
    "paperPage": 17,
    "workedPage": 1,
    "answer": "D",
    "topic": "geometry",
    "tags": [
      "ESAT Math 1",
      "垂直平分线",
      "立体几何"
    ],
    "snippet": "A solid cone has a base radius x cm. The ratio of the perpendicular height of the cone to the radius of the cone is 5 : 2 y A solid hemisphere of radius cm is made from the same material as the cone. 2 Which one of the following is a correct expression for volume of the cone volume of the hemisphere 1 2 (Volume of a cone = π r h where r is the radius and h is the perpendicular height.) 3 4 3 (Volume of a sphere = π…",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120533/NSAA_2020_S1_QuestionPaper.pdf#page=17",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2020_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2020-Q20",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2020",
    "paper": 1,
    "qNum": 20,
    "paperPage": 18,
    "workedPage": 1,
    "answer": "C",
    "topic": "coordinate",
    "tags": [
      "ESAT Math 1",
      "图像变换"
    ],
    "snippet": "The point M is (2, 5) and the point N is ( – 3, – 1). The line segment MN is transformed to the line segment TU by two transformations: MN is rotated 90° clockwise about the origin to give the line segment RS . ⎛ p ⎞ RS is then translated by the vector ⎜ ⎟ to give the line segment TU . ⎝ q ⎠ The coordinates of the midpoint of TU are (7, – 2.5). ⎛ p ⎞ Find the vector ⎜ ⎟ ⎝ q ⎠ ⎛ 2 ⎞ A ⎜ ⎟ ⎝ 0 . 5 ⎠ ⎛ 0 . 5 ⎞ B ⎜ ⎟ ⎝…",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120533/NSAA_2020_S1_QuestionPaper.pdf#page=18",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2020_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2020-Q21",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2020",
    "paper": 2,
    "qNum": 21,
    "paperPage": 18,
    "workedPage": 1,
    "answer": "B",
    "topic": "algebra",
    "tags": [
      "ESAT Math 2"
    ],
    "snippet": "4 3 2 ( x – 1) and ( x – 2) are both factors of x + a x + b x – 12 x + 4 What are the values of a and b ? A a = – 6 and b = – 23 B a = – 6 and b = 13 C a = 6 and b = – 11 D a = 6 and b = 1",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115613/ENGAA_2020_S1_QuestionPaper.pdf#page=18",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115614/ENGAA_2020_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2020-Q23",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2020",
    "paper": 2,
    "qNum": 23,
    "paperPage": 19,
    "workedPage": 1,
    "answer": "E",
    "topic": "geometry",
    "tags": [
      "ESAT Math 2"
    ],
    "snippet": "2 What is the area of the region enclosed between the curve y = 1 x , the line y = – x , and the 2 lines x = 1 and x = 3 ? 1 A 3 B 2 C 4 D 6 25 E 3 28 F 3",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115613/ENGAA_2020_S1_QuestionPaper.pdf#page=19",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115614/ENGAA_2020_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2020-Q25",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2020",
    "paper": 2,
    "qNum": 25,
    "paperPage": 21,
    "workedPage": 1,
    "answer": "C",
    "topic": "coordinate",
    "tags": [
      "ESAT Math 2",
      "图像变换"
    ],
    "snippet": "A line with non-zero gradient m is reflected in the line y = x What is the gradient of the reflected line? A m B – m 1 C m 1 D – m",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115613/ENGAA_2020_S1_QuestionPaper.pdf#page=21",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115614/ENGAA_2020_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2020-Q27",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2020",
    "paper": 2,
    "qNum": 27,
    "paperPage": 23,
    "workedPage": 1,
    "answer": "A",
    "topic": "sequences",
    "tags": [
      "ESAT Math 2",
      "等差数列"
    ],
    "snippet": "The sum of the first 20 terms of an arithmetic progression is 50. The sum of the next 20 terms of the arithmetic progression is – 50. What is the sum of the first 100 terms of the arithmetic progression? A – 750 B – 350 C – 50 159 D – 8 159 E 8 F 50 G 350 H 750",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115613/ENGAA_2020_S1_QuestionPaper.pdf#page=23",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115614/ENGAA_2020_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2020-Q29",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2020",
    "paper": 2,
    "qNum": 29,
    "paperPage": 25,
    "workedPage": 1,
    "answer": "D",
    "topic": "geometry",
    "tags": [
      "ESAT Math 2",
      "垂直平分线"
    ],
    "snippet": "The line L with equation y = m x + c , where m > 0 and c ≥ 0, passes through the point (2, 4). A line is drawn through the point (2, 4) perpendicular to L. The triangle enclosed between the two lines and the y -axis has area 5 square units. What is the larger of the two possible values of m ? A – 0.5 B 0.5 C 1.25 D 2 E 5",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115613/ENGAA_2020_S1_QuestionPaper.pdf#page=25",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115614/ENGAA_2020_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2020-Q31",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2020",
    "paper": 2,
    "qNum": 31,
    "paperPage": 27,
    "workedPage": 1,
    "answer": "E",
    "topic": "sequences",
    "tags": [
      "ESAT Math 2",
      "等比数列"
    ],
    "snippet": "P and Q are two different geometric progressions. rd The 3 term of each geometric progression is 4. th The 5 term of each geometric progression is 2. What is the modulus of the difference between the sums to infinity of P and Q ? A 0 B 8 C 8 2 D 16 E 16 2 F 32 G 32 2",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115613/ENGAA_2020_S1_QuestionPaper.pdf#page=27",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115614/ENGAA_2020_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2020-Q33",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2020",
    "paper": 2,
    "qNum": 33,
    "paperPage": 29,
    "workedPage": 1,
    "answer": "A",
    "topic": "algebra",
    "tags": [
      "ESAT Math 2",
      "驻点与极值"
    ],
    "snippet": "The curve 3 2 y = x + 3 5 px + 3 p x + 13 has two distinct turning points. What are all the possible values of p ? A p < 0 , p > 0.2 B p ≤ 0 , p ≥ 0.2 C 0 < p < 0.2 D 0 ≤ p ≤ 0.2 E p < 0 , p > 1.2 F p ≤ 0 , p ≥ 1.2 G 0 < p < 1.2 H 0 ≤ p ≤ 1.2 –1",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115613/ENGAA_2020_S1_QuestionPaper.pdf#page=29",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115614/ENGAA_2020_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2020-Q35",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2020",
    "paper": 2,
    "qNum": 35,
    "paperPage": 30,
    "workedPage": 1,
    "answer": "E",
    "topic": "trigonometry",
    "tags": [
      "ESAT Math 2",
      "统计量"
    ],
    "snippet": "Find the number of solutions of the equation 3 2 14 cos x + 10 sin x cos x = 13 cos x in the range – 2 π ≤ x ≤ 2 π A 4 B 6 C 8 D 10 E 12 F 14",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115613/ENGAA_2020_S1_QuestionPaper.pdf#page=30",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115614/ENGAA_2020_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2020-Q37",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2020",
    "paper": 2,
    "qNum": 37,
    "paperPage": 32,
    "workedPage": 1,
    "answer": "D",
    "topic": "exp_log",
    "tags": [
      "ESAT Math 2"
    ],
    "snippet": "Find the product of the real roots of the equation 2 2 ( log 10 x ) + log 10 x = 3 − 3 2 A 10 − 1 B 10 − 1 2 C 10 − 1 4 D 10 3 5 E 10 1 F 10",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115613/ENGAA_2020_S1_QuestionPaper.pdf#page=32",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115614/ENGAA_2020_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2020-Q39",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2020",
    "paper": 2,
    "qNum": 39,
    "paperPage": 34,
    "workedPage": 1,
    "answer": "C",
    "topic": "differentiation",
    "tags": [
      "ESAT Math 2",
      "驻点与极值"
    ],
    "snippet": "Find the maximum value of the gradient of the curve with equation 3 2 2 y = 2 – 4 x + 4 x – x where x > 0 A – 4 8 B – 9 1 C 2 D 2 E 4",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115613/ENGAA_2020_S1_QuestionPaper.pdf#page=34",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115614/ENGAA_2020_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2019-Q01",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2019",
    "paper": 1,
    "qNum": 1,
    "paperPage": 6,
    "workedPage": 1,
    "answer": "F",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "Evaluate 2 2 ( 7 + 3 ) − ( 7 − 3 ) A 0 B 2 7 C 4 7 D 2 21 E 10 F 4 21 G 20",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120534/NSAA_2019_S1_QuestionPaper.pdf#page=6",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2019_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2019-Q02",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2019",
    "paper": 1,
    "qNum": 2,
    "paperPage": 6,
    "workedPage": 1,
    "answer": "H",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1",
      "不等式"
    ],
    "snippet": "Find the complete set of values of x which satisfy the inequality 1 2 ( 3 x − 2 ) − ( x − 4 ) < x 2 3 A x < – 22 B x > – 22 C x < – 2.5 D x > – 2.5 E x < 1.2 F x > 1.2 G x < 10 H x > 10",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120534/NSAA_2019_S1_QuestionPaper.pdf#page=6",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2019_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2019-Q03",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2019",
    "paper": 1,
    "qNum": 3,
    "paperPage": 7,
    "workedPage": 1,
    "answer": "E",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1",
      "统计量"
    ],
    "snippet": "The equation gives y in terms of x : 2 ⎛ x ⎞ y = 3 − 4 ⎜ 1 − ⎟ ⎝ 2 ⎠ Which one of the following is a rearrangement for x in terms of y ? 3 − y A x = − 2 ± 2 4 4 − y B x = − 2 ± 2 3 3 − y C x = 1 ± 4 3 − y D x = 1 ± 2 4 3 − y E x = 2 ± 2 4 4 − y F x = 2 ± 2 3 3 + y G x = 2 ± 2 4",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120534/NSAA_2019_S1_QuestionPaper.pdf#page=7",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2019_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2019-Q04",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2019",
    "paper": 1,
    "qNum": 4,
    "paperPage": 7,
    "workedPage": 1,
    "answer": "C",
    "topic": "geometry",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "The resistance to the motion of a car is directly proportional to the square of the speed of the car. The car increases its speed by 20%. What is the percentage increase in the resistance to the motion of the car? A 20% B 24% C 44% D 120% E 224% F 240% G 400%",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120534/NSAA_2019_S1_QuestionPaper.pdf#page=7",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2019_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2019-Q05",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2019",
    "paper": 1,
    "qNum": 5,
    "paperPage": 8,
    "workedPage": 1,
    "answer": "E",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "2 The equation of a curve is y = px + qx where p and q are constants. The curve passes through the points (2, 6) and (4, – 4). What is the value of q – p ? A 1 B 2 C 5 D 6 E 9 F 16",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120534/NSAA_2019_S1_QuestionPaper.pdf#page=8",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2019_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2019-Q06",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2019",
    "paper": 1,
    "qNum": 6,
    "paperPage": 8,
    "workedPage": 1,
    "answer": "D",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "Which of the following is a simplification of x ( 3 x + 1 ) 4 − 2 2 x ( 3 x − 2 x − 1 ) 3 2 12 x − 8 x − 7 x − 1 A x ( 3 x − 1 )( x − 1 ) 2 4 x + 4 x − 1 B x ( x + 1 ) 2 4 x + 4 x + 1 C x ( x + 1 ) 2 4 x − 4 x − 1 D x ( x − 1 ) 2 4 x − 4 x + 1 E x ( x − 1 ) 3 2 12 x − 8 x − x + 1 F x ( 3 x − 1 )( x − 1 )",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120534/NSAA_2019_S1_QuestionPaper.pdf#page=8",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2019_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2019-Q07",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2019",
    "paper": 1,
    "qNum": 7,
    "paperPage": 9,
    "workedPage": 1,
    "answer": "B",
    "topic": "geometry",
    "tags": [
      "ESAT Math 1",
      "立体几何"
    ],
    "snippet": "3 The ball for a garden game is a solid sphere of volume 192 cm . For the children’s version of the game the ball is a solid sphere made of the same material, but the radius is reduced by 25%. 3 What is the volume, in cm , of the children’s ball? A 48 B 81 C 96 D 108 E 144",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120534/NSAA_2019_S1_QuestionPaper.pdf#page=9",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2019_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2019-Q08",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2019",
    "paper": 1,
    "qNum": 8,
    "paperPage": 9,
    "workedPage": 1,
    "answer": "F",
    "topic": "geometry",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "The diagram shows a right-angled triangle, with sides of length x + 4, 2 x + 2 and 3 x , all in cm. x + 4 3 x 2 x + 2 [diagram not to scale] 2 What is the area, in cm , of the triangle? A 10 B 12 C 28 D 36 E 40 F 54 G 70",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120534/NSAA_2019_S1_QuestionPaper.pdf#page=9",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2019_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2019-Q09",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2019",
    "paper": 1,
    "qNum": 9,
    "paperPage": 10,
    "workedPage": 1,
    "answer": "A",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "Given that 2 x − 1 1 x 9 × = 81 x 27 what is the value of x ? 2 A − 3 2 B − 5 1 C − 3 1 D − 4 1 E − 5",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120534/NSAA_2019_S1_QuestionPaper.pdf#page=10",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2019_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2019-Q10",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2019",
    "paper": 1,
    "qNum": 10,
    "paperPage": 10,
    "workedPage": 1,
    "answer": "D",
    "topic": "geometry",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "PR and QS are the diagonals of a rhombus PQRS . PR = (3 x + 2) cm QS = (8 – 2 x ) cm 2 The area of PQRS is 11 cm . What is the difference, in cm, between the two possible lengths of PR ? 2 A 2 3 1 B 4 2 1 C 5 3 D 8 E 14",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120534/NSAA_2019_S1_QuestionPaper.pdf#page=10",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2019_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2019-Q11",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2019",
    "paper": 1,
    "qNum": 11,
    "paperPage": 11,
    "workedPage": 1,
    "answer": "E",
    "topic": "coordinate",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "Q S 3 cm 4 cm 4 cm 3 cm P R T [diagram not to scale] The diagram shows two congruent right-angled triangles PQR and TSR with right angles at Q and S , respectively. PQ = TS = 3 cm QR = SR = 4 cm PRT is a straight line. What is the length, in cm, of QS ? A 4 B 3 2 C 5.2 D 4 2 E 6.4 F 8.2 G 10",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120534/NSAA_2019_S1_QuestionPaper.pdf#page=11",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2019_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2019-Q12",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2019",
    "paper": 1,
    "qNum": 12,
    "paperPage": 12,
    "workedPage": 1,
    "answer": "G",
    "topic": "number_stats",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "The total of three numbers p , q and r is 375 The ratio p : q is 5 : 7 The ratio q : r is 4 : 11 What is the value of p + r ? A 16 B 60 C 97 D 125 E 144 F 231 G 291 H 315",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120534/NSAA_2019_S1_QuestionPaper.pdf#page=12",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2019_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2019-Q13",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2019",
    "paper": 1,
    "qNum": 13,
    "paperPage": 12,
    "workedPage": 1,
    "answer": "D",
    "topic": "coordinate",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "The straight line P has equation 3 y – 2 x = 12 and intercepts the y -axis at the point (0, p ). The straight line Q is parallel to P , passes through the point (6, – 1) and intercepts the y -axis at the point (0, q ). What is the value of p – q ? A – 9 B – 7 C 1 D 9 E 14 F 17",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120534/NSAA_2019_S1_QuestionPaper.pdf#page=12",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2019_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2019-Q14",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2019",
    "paper": 1,
    "qNum": 14,
    "paperPage": 13,
    "workedPage": 1,
    "answer": "G",
    "topic": "coordinate",
    "tags": [
      "ESAT Math 1",
      "图像变换"
    ],
    "snippet": "The vertices of a rectangle have coordinates: P (4, 5) Q (4, 8) R (10, 8) S (10, 5) PQRS is transformed by a clockwise rotation of 90° about P followed by a reflection in the x -axis. What are the coordinates of the final position of R ? A ( – 8, – 10) B ( – 7, – 1) C ( – 4, 1) D ( – 1, 11) E (1, – 11) F (4, – 1) G (7, 1) H (8, 10)",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120534/NSAA_2019_S1_QuestionPaper.pdf#page=13",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2019_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2019-Q15",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2019",
    "paper": 1,
    "qNum": 15,
    "paperPage": 14,
    "workedPage": 1,
    "answer": "C",
    "topic": "number_stats",
    "tags": [
      "ESAT Math 1",
      "概率"
    ],
    "snippet": "Box A contains exactly 10 balls, of which 6 are red and 4 are blue. Box B contains exactly 15 balls, of which 3 are red and 12 are blue. All the balls are identical in every respect, apart from colour. One of the two boxes is chosen at random by tossing two fair coins, as follows: “If both coins show heads, box A is selected. Otherwise box B is selected.” One ball is then randomly taken from the selected box. What i…",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120534/NSAA_2019_S1_QuestionPaper.pdf#page=14",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2019_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2019-Q16",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2019",
    "paper": 1,
    "qNum": 16,
    "paperPage": 15,
    "workedPage": 1,
    "answer": "C",
    "topic": "trigonometry",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "Three towns Ryeton, Tonbridge and Uphampton are represented on the diagram by the points labelled R, T and U, respectively. North T R U [diagram not to scale] The distance from Tonbridge to Ryeton is the same as the distance from Tonbridge to Uphampton. Uphampton is south of Tonbridge. Ryeton is on a bearing of 210° from Tonbridge. What is the bearing of Uphampton from Ryeton? A 030° B 075° C 105° D 150° E 300° F 34…",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120534/NSAA_2019_S1_QuestionPaper.pdf#page=15",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2019_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2019-Q17",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2019",
    "paper": 1,
    "qNum": 17,
    "paperPage": 16,
    "workedPage": 1,
    "answer": "C",
    "topic": "number_stats",
    "tags": [
      "ESAT Math 1",
      "统计量"
    ],
    "snippet": "A list of five numbers has mean x , median y and range z . A sixth number is added to the list. This sixth number is greater than x . Which of the following statements must be true? 1 The median of the six numbers cannot be one of the numbers in the list. 2 The mean of the six numbers is greater than x . 3 The range of the six numbers is greater than z . A none of them B 1 only C 2 only D 3 only E 1 and 2 only F 1 a…",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120534/NSAA_2019_S1_QuestionPaper.pdf#page=16",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2019_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2019-Q18",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2019",
    "paper": 1,
    "qNum": 18,
    "paperPage": 17,
    "workedPage": 1,
    "answer": "E",
    "topic": "geometry",
    "tags": [
      "ESAT Math 1",
      "立体几何"
    ],
    "snippet": "h 12 cm [diagram not to scale] A solid pyramid has a square base of side length 12 cm and a vertical height of h cm. 3 2 The volume of the pyramid, in cm , is equal to the total surface area of the pyramid, in cm . What is the value of h ? 1 (volume of pyramid = × area of base × vertical height) 3 72 A 35 B 2 3 C 6 144 D 23 E 8 F 2 21",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120534/NSAA_2019_S1_QuestionPaper.pdf#page=17",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120535/NSAA_2019_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2019-Q21",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2019",
    "paper": 2,
    "qNum": 21,
    "paperPage": 20,
    "workedPage": 1,
    "answer": "C",
    "topic": "geometry",
    "tags": [
      "ESAT Math 2"
    ],
    "snippet": "Find the area of the shape bounded by the four lines: 2 y + x = 4 x = – 6 x = 0 y = 0 A 4 B 12 C 21 D 25 E 27 F 30",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115511/ENGAA_2019_S1_QuestionPaper.pdf#page=20",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115515/ENGAA_2019_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2019-Q23",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2019",
    "paper": 2,
    "qNum": 23,
    "paperPage": 21,
    "workedPage": 1,
    "answer": "B",
    "topic": "differentiation",
    "tags": [
      "ESAT Math 2",
      "驻点与极值"
    ],
    "snippet": "The curve 3 2 y = x + px + qx + r has a local maximum when x = – 1 and a local minimum when x = 3 What is the value of p ? A – 9 B – 3 C – 1 D 1 E 3 F 9 –1",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115511/ENGAA_2019_S1_QuestionPaper.pdf#page=21",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115515/ENGAA_2019_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2019-Q25",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2019",
    "paper": 2,
    "qNum": 25,
    "paperPage": 22,
    "workedPage": 1,
    "answer": "B",
    "topic": "algebra",
    "tags": [
      "ESAT Math 2"
    ],
    "snippet": "1 When simplified, is written in the form a + b 2 where a and b are integers. 3 ( 1 − 2 ) What is the value of b ? A – 7 B – 5 C – 1 D 1 E 5 F 7 –7 2",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115511/ENGAA_2019_S1_QuestionPaper.pdf#page=22",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115515/ENGAA_2019_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2019-Q27",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2019",
    "paper": 2,
    "qNum": 27,
    "paperPage": 23,
    "workedPage": 1,
    "answer": "D",
    "topic": "trigonometry",
    "tags": [
      "ESAT Math 2"
    ],
    "snippet": "It is given that 7 cos x + tan x sin x = 5 where 0° < x < 90° What are the possible values of tan x ? 1 1 A or 2 3 1 1 B or 3 2 2 3 2 2 C or 2 3 D 3 or 2 2 E 3 or 2",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115511/ENGAA_2019_S1_QuestionPaper.pdf#page=23",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115515/ENGAA_2019_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2019-Q29",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2019",
    "paper": 2,
    "qNum": 29,
    "paperPage": 25,
    "workedPage": 1,
    "answer": "E",
    "topic": "coordinate",
    "tags": [
      "ESAT Math 2",
      "圆"
    ],
    "snippet": "An equilateral triangle of side 8 cm is drawn so that its vertices lie on the circumference of a circle, as shown in the diagram. 8 cm 2 What is the total of the three areas shaded in the diagram, in cm ? A 8 ( 2 π − 3 ) B 24 ( π − 3 ) C 48 ( 4 π − 3 ) 16 D ( 4 π − 6 − 3 3 ) 3 16 E ( 4 π − 3 3 ) 3",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115511/ENGAA_2019_S1_QuestionPaper.pdf#page=25",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115515/ENGAA_2019_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2019-Q31",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2019",
    "paper": 2,
    "qNum": 31,
    "paperPage": 27,
    "workedPage": 1,
    "answer": "B",
    "topic": "exp_log",
    "tags": [
      "ESAT Math 2"
    ],
    "snippet": "Which one of the following is the real solution of the equation 2 x + 1 x 3 × 5 − 5 − 2 = 0 ⎛ 1 ⎞ A x = log 5 ⎜ ⎟ ⎝ 3 ⎠ ⎛ 2 ⎞ B x = log 5 ⎜ ⎟ ⎝ 5 ⎠ ⎛ 3 ⎞ C x = log 5 ⎜ ⎟ ⎝ 5 ⎠ ⎛ 2 ⎞ D x = log 5 ⎜ ⎟ ⎝ 3 ⎠ ⎛ 5 ⎞ E x = log 5 ⎜ ⎟ ⎝ 3 ⎠ ⎛ 5 ⎞ F x = log 5 ⎜ ⎟ ⎝ 2 ⎠",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115511/ENGAA_2019_S1_QuestionPaper.pdf#page=27",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115515/ENGAA_2019_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2019-Q33",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2019",
    "paper": 2,
    "qNum": 33,
    "paperPage": 28,
    "workedPage": 1,
    "answer": "A",
    "topic": "algebra",
    "tags": [
      "ESAT Math 2"
    ],
    "snippet": "For a particular function f ( x ), it is given that: 2 4 2 f ( x ) d x + f ( x ) d x = 4 ∫ – 2 ∫ 2 and also: 2 4 5 f ( x ) d x – f ( x ) d x = 7 ∫ – 2 ∫ – 2 4 Find the value of f ( x ) d x ∫ 2 1 A 3 11 B 7 11 C 6 13 D 6 13 E 3",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115511/ENGAA_2019_S1_QuestionPaper.pdf#page=28",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115515/ENGAA_2019_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2019-Q35",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2019",
    "paper": 2,
    "qNum": 35,
    "paperPage": 30,
    "workedPage": 1,
    "answer": "E",
    "topic": "sequences",
    "tags": [
      "ESAT Math 2",
      "二项式展开"
    ],
    "snippet": "Given that x 7 f ( x ) = ( 3 + 2 t ) d t ∫ 0 4 what is the coefficient of x in the expansion of f ( x ) in powers of x ? A 70 B 162 2835 C 4 D 3024 E 5670 F 15 120 G 22 680 – 6 2",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115511/ENGAA_2019_S1_QuestionPaper.pdf#page=30",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115515/ENGAA_2019_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2019-Q37",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2019",
    "paper": 2,
    "qNum": 37,
    "paperPage": 31,
    "workedPage": 1,
    "answer": "D",
    "topic": "trigonometry",
    "tags": [
      "ESAT Math 2"
    ],
    "snippet": "The three internal angles in a triangle are α , β and θ , and 3 tan α – 2 sin β = 2 5 tan α + 6 sin β = 8 What is the value of θ in degrees? A 15 B 45 C 75 D 105 E 135",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115511/ENGAA_2019_S1_QuestionPaper.pdf#page=31",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115515/ENGAA_2019_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2019-Q39",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2019",
    "paper": 2,
    "qNum": 39,
    "paperPage": 32,
    "workedPage": 1,
    "answer": "F",
    "topic": "algebra",
    "tags": [
      "ESAT Math 2",
      "不等式"
    ],
    "snippet": "Find the complete set of values of x for which 3 2 x – 2 x – 7 x – 4 > 0 A x < – 1 B x > – 1 C – 1 < x < 4 D x < – 1 or x > 4 E x < 4 F x > 4",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115511/ENGAA_2019_S1_QuestionPaper.pdf#page=32",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07115515/ENGAA_2019_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2018-Q01",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2018",
    "paper": 1,
    "qNum": 1,
    "paperPage": 6,
    "workedPage": 1,
    "answer": "E",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "A group of drivers, consisting of 200 women and 300 men, was asked if they passed their driving test at the first attempt. Altogether 167 of the group said they passed at the first attempt. Of the women, 143 said they did not pass at the first attempt. How many of the men said they passed at the first attempt? A 10 B 24 C 33 D 57 E 110 F 133 G 157",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120537/NSAA_2018_S1_QuestionPaper.pdf#page=6",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120537/NSAA_2018_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2018-Q02",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2018",
    "paper": 1,
    "qNum": 2,
    "paperPage": 6,
    "workedPage": 1,
    "answer": "B",
    "topic": "geometry",
    "tags": [
      "ESAT Math 1",
      "立体几何"
    ],
    "snippet": "A cuboid has sides of length x , 2 x and 2 x , measured in cm. 3 2 The volume, in cm , of the cuboid is numerically equal to twice the total surface area, in cm , of the cuboid. What is the value of x ? A 10 B 6 + 2 2 C 5 D 3 + 2 5 E 2 3 1 F + 2 2 2",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120537/NSAA_2018_S1_QuestionPaper.pdf#page=6",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120537/NSAA_2018_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2018-Q03",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2018",
    "paper": 1,
    "qNum": 3,
    "paperPage": 7,
    "workedPage": 1,
    "answer": "H",
    "topic": "coordinate",
    "tags": [
      "ESAT Math 1",
      "直线"
    ],
    "snippet": "The line joining the points with coordinates (p, p − 1) and (1 − p, 2p) is parallel to the line with equation 2x + 3y + 1 = 0. What is the value of p?",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120537/NSAA_2018_S1_QuestionPaper.pdf#page=7",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120537/NSAA_2018_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2018-Q04",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2018",
    "paper": 1,
    "qNum": 4,
    "paperPage": 8,
    "workedPage": 1,
    "answer": "D",
    "topic": "coordinate",
    "tags": [
      "ESAT Math 1",
      "圆"
    ],
    "snippet": "A rectangle PQRS is drawn inside a circle, with its vertices on the circumference of the circle. P Q S R [diagram not to scale] The ratio of the length of PQ to the length of QR is 2 : 1 2 The area of the rectangle PQRS is 96 cm . What is the radius, in cm, of the circle? A 6 B 3 C 3 2 D 2 15 E 4 6 F 12 G 12 2 H 8 15",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120537/NSAA_2018_S1_QuestionPaper.pdf#page=8",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120537/NSAA_2018_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2018-Q05",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2018",
    "paper": 1,
    "qNum": 5,
    "paperPage": 9,
    "workedPage": 1,
    "answer": "C",
    "topic": "geometry",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "The expected number of bottles of water sold in a day at a sports ground is directly proportional to the square of the average outside temperature, in degrees Celsius, for that day. On a day when the average outside temperature is 16 °C, 64 bottles of water, the expected number, are sold. On a warmer day, when the average outside temperature is T °C, 256 bottles of water are sold, which is 31 bottles more than the e…",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120537/NSAA_2018_S1_QuestionPaper.pdf#page=9",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120537/NSAA_2018_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-ENGAA-2018-Q05",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "ENGAA",
    "year": "2018",
    "paper": 1,
    "qNum": 5,
    "paperPage": 7,
    "workedPage": 1,
    "answer": "H",
    "topic": "coordinate",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "The line joining the points with coordinates ( p , p – 1) and (1 – p , 2 p ) is parallel to the line with equation 2 x + 3 y + 1 = 0 What is the value of p ? A – 1 1 B − 7 1 C 9 1 D 8 E 1 5 F 4 G 2 H 5",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07113017/ENGAA_2018_S1_QuestionPaper.pdf#page=7",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07113023/ENGAA_2018_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2018-Q06",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2018",
    "paper": 1,
    "qNum": 6,
    "paperPage": 10,
    "workedPage": 1,
    "answer": "E",
    "topic": "geometry",
    "tags": [
      "ESAT Math 1",
      "立体几何"
    ],
    "snippet": "320 cm 3 [diagram not to scale] At a cinema, drinks are sold in regular and large sizes. The cups for these are mathematically similar. The ratio of the heights of the cups and the ratio of the depths of the drinks are both 4 : 5 3 The volume of drink in a regular size cup is 320 cm . 3 What is the volume, in cm , of drink in a large size cup? A 384 B 400 C 500 D 576 E 625 F 640",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120537/NSAA_2018_S1_QuestionPaper.pdf#page=10",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120537/NSAA_2018_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2018-Q07",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2018",
    "paper": 1,
    "qNum": 7,
    "paperPage": 11,
    "workedPage": 1,
    "answer": "A",
    "topic": "number_stats",
    "tags": [
      "ESAT Math 1",
      "统计量"
    ],
    "snippet": "The mean of n numbers is p The mean of two of these numbers is q The mean of the remaining numbers is 10 Which of the following is a correct expression for n in terms of p and q ? 2 ( q − 10 ) A ( p − 10 ) 2 ( q − 10 ) B ( 10 − p ) 2 ( q − 10 ) C ( p + 10 ) 2 ( 10 − q ) D ( p + 10 ) 2 ( 10 + q ) E ( p − 10 ) 2 ( 10 + q ) F ( 10 − p )",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120537/NSAA_2018_S1_QuestionPaper.pdf#page=11",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120537/NSAA_2018_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2018-Q08",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2018",
    "paper": 1,
    "qNum": 8,
    "paperPage": 11,
    "workedPage": 1,
    "answer": "C",
    "topic": "geometry",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "The straight lines 5 x + 2 y = 20 y = 3 x – 23 x = 0 enclose a region with area K square units. What is the value of K ? A 39 B 78 C 99 D 129 E 198 F 258",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120537/NSAA_2018_S1_QuestionPaper.pdf#page=11",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120537/NSAA_2018_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2018-Q09",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2018",
    "paper": 1,
    "qNum": 9,
    "paperPage": 12,
    "workedPage": 1,
    "answer": "E",
    "topic": "geometry",
    "tags": [
      "ESAT Math 1",
      "立体几何",
      "统计量"
    ],
    "snippet": "A scale model of a cylindrical pillar is to be made. 3 The full-sized pillar has a volume of 12 π m . The model will use a length scale of 1 : 40 4 –3 The model is to be a solid cylinder made of a plastic which has a density of g cm . 3 What is the mass of the model in grams? 9 A π 640 1 B π 40 C 40 π 1125 D π 8 E 250 π F 10 000 π G 225 000 π H 400 000 π",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120537/NSAA_2018_S1_QuestionPaper.pdf#page=12",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120537/NSAA_2018_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2018-Q10",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2018",
    "paper": 1,
    "qNum": 10,
    "paperPage": 13,
    "workedPage": 1,
    "answer": "D",
    "topic": "geometry",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "P T Q U S R [diagram not to scale] PQRST is a regular pentagon. RSU is an equilateral triangle. What is the size of angle STU ? A 48° B 54° C 60° D 66° E 84°",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120537/NSAA_2018_S1_QuestionPaper.pdf#page=13",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120537/NSAA_2018_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2018-Q11",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2018",
    "paper": 1,
    "qNum": 11,
    "paperPage": 14,
    "workedPage": 1,
    "answer": "C",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "The original price of an item is p The price is increased by 125% The increased price is then decreased by 40% to q The relationship between p and q can be expressed as mp = q What is the value of m ? 7 A 20 17 B 20 27 C 20 33 D 20 37 E 20",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120537/NSAA_2018_S1_QuestionPaper.pdf#page=14",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120537/NSAA_2018_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2018-Q12",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2018",
    "paper": 1,
    "qNum": 12,
    "paperPage": 14,
    "workedPage": 1,
    "answer": "F",
    "topic": "number_stats",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "80% of a number is equal to two-thirds of a second number. The whole number ratio of the first number to the second number in its lowest terms is x : y What is the value of x – y ? A 7 B 2 C 1 D 0.2 E – 0.2 F – 1 G – 2 H – 7",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120537/NSAA_2018_S1_QuestionPaper.pdf#page=14",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120537/NSAA_2018_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2018-Q13",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2018",
    "paper": 1,
    "qNum": 13,
    "paperPage": 15,
    "workedPage": 1,
    "answer": "E",
    "topic": "trigonometry",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "Q is 5 km away from P on a bearing of 065° R is 5 km away from Q on a bearing of 155° What is the bearing of P from R ? A 070° B 110° C 225° D 270° E 290° F 315° G 335°",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120537/NSAA_2018_S1_QuestionPaper.pdf#page=15",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120537/NSAA_2018_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2018-Q14",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2018",
    "paper": 1,
    "qNum": 14,
    "paperPage": 15,
    "workedPage": 1,
    "answer": "A",
    "topic": "number_stats",
    "tags": [
      "ESAT Math 1",
      "概率"
    ],
    "snippet": "With school lunch, students can select tomato sauce, or mayonnaise, or both, or neither. n students selected both, 3n + 1 selected tomato sauce, 3n − 1 selected only mayonnaise, and there were 7n + 5 students in total. Given P(only mayonnaise) = 1/3, find P(only tomato sauce).",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120537/NSAA_2018_S1_QuestionPaper.pdf#page=15",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120537/NSAA_2018_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2018-Q15",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2018",
    "paper": 1,
    "qNum": 15,
    "paperPage": 16,
    "workedPage": 1,
    "answer": "C",
    "topic": "differentiation",
    "tags": [
      "ESAT Math 1",
      "圆",
      "切线"
    ],
    "snippet": "R Q S O 75° P T [diagram not to scale] The line segment RT is a tangent at the point S to a circle with centre O Q and P are points on the circumference of the circle such that QS = QP Angle PST = 75° What is the size of angle QSO ? A 15° B 30° C 37.5° D 45° E 52.5° F 60° G 67.5° H 75°",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120537/NSAA_2018_S1_QuestionPaper.pdf#page=16",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120537/NSAA_2018_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2018-Q16",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2018",
    "paper": 1,
    "qNum": 16,
    "paperPage": 17,
    "workedPage": 1,
    "answer": "C",
    "topic": "geometry",
    "tags": [
      "ESAT Math 1",
      "统计量"
    ],
    "snippet": "s cm h cm b cm [diagram not to scale] The vertical height h cm of an isosceles triangle is 3 cm longer than the base length of b cm. The sloping side is of length s cm. 2 The area of the triangle is 14 cm . There is one value of s which satisfies these conditions. Within which range does this value of s lie? A 5 < s < 6 B 6 < s < 7 C 7 < s < 8 D 8 < s < 9 E 9 < s < 10 F 10 < s < 11",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120537/NSAA_2018_S1_QuestionPaper.pdf#page=17",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120537/NSAA_2018_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2018-Q17",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2018",
    "paper": 1,
    "qNum": 17,
    "paperPage": 18,
    "workedPage": 1,
    "answer": "G",
    "topic": "sequences",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "The first five terms of a sequence in order are: 2 17 42 77 122 th 2 The n term of this sequence is pn + q where p and q are integers. p − q What is the value of ? p + q 1 A 4 1 B 2 C 1 23 D 17 13 E 7 F 2 G 4 H 14",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120537/NSAA_2018_S1_QuestionPaper.pdf#page=18",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120537/NSAA_2018_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2018-Q18",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2018",
    "paper": 1,
    "qNum": 18,
    "paperPage": 19,
    "workedPage": 1,
    "answer": "B",
    "topic": "number_stats",
    "tags": [
      "ESAT Math 1",
      "概率"
    ],
    "snippet": "A bag contains 6 red and 6 green sweets. The sweets are identical apart from their colour. A child takes a sweet at random from the bag. If the sweet is red, the child stops taking sweets. If the sweet is green, it is not replaced and the child takes another sweet. This continues until a red sweet is taken at which point the child stops taking sweets. What is the probability that the child takes more green sweets th…",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120537/NSAA_2018_S1_QuestionPaper.pdf#page=19",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120537/NSAA_2018_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2018-Q29",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2018",
    "paper": 2,
    "qNum": 29,
    "paperPage": 28,
    "workedPage": 1,
    "answer": "A",
    "topic": "integration",
    "tags": [
      "ESAT Math 2",
      "曲线围成面积"
    ],
    "snippet": "2 Curve C has equation y = 9 – x Line L has equation y = 5 What is the area enclosed between C and L ? 32 A 3 62 B 3 92 C 3 122 D 3 152 E 3",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07113017/ENGAA_2018_S1_QuestionPaper.pdf#page=28",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07113023/ENGAA_2018_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2018-Q31",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2018",
    "paper": 2,
    "qNum": 31,
    "paperPage": 29,
    "workedPage": 1,
    "answer": "D",
    "topic": "trigonometry",
    "tags": [
      "ESAT Math 2"
    ],
    "snippet": "3 π How many solutions of the equation 2 sin θ = sin θ lie in the interval – ≤ θ ≤ π ? 2 A 2 B 3 C 4 D 5 E 6 F 7",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07113017/ENGAA_2018_S1_QuestionPaper.pdf#page=29",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07113023/ENGAA_2018_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2018-Q33",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2018",
    "paper": 2,
    "qNum": 33,
    "paperPage": 30,
    "workedPage": 1,
    "answer": "C",
    "topic": "differentiation",
    "tags": [
      "ESAT Math 2",
      "切线"
    ],
    "snippet": "2 The line y = x + k , where k is a constant, is a tangent to the curve y = 3 x – 2 x + 1 What is the value of k ? A – 2 B – 1 1 C 4 1 D 3 1 E 2 3 F 4 G 1 H 2",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07113017/ENGAA_2018_S1_QuestionPaper.pdf#page=30",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07113023/ENGAA_2018_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2018-Q35",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2018",
    "paper": 2,
    "qNum": 35,
    "paperPage": 31,
    "workedPage": 1,
    "answer": "D",
    "topic": "trigonometry",
    "tags": [
      "ESAT Math 2",
      "圆",
      "正余弦定理"
    ],
    "snippet": "2 A sector S of a circle has area 10 π cm . π The angle of sector S is increased by radians to form sector T . 20 25 2 The total area of sector T is π cm . 2 What is the total arc length, in cm, of sector T ? 9 5 A π 10 5 2 B π 4 C 2 π 5 D π 2",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07113017/ENGAA_2018_S1_QuestionPaper.pdf#page=31",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07113023/ENGAA_2018_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2018-Q37",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2018",
    "paper": 2,
    "qNum": 37,
    "paperPage": 32,
    "workedPage": 1,
    "answer": "E",
    "topic": "sequences",
    "tags": [
      "ESAT Math 2",
      "等差数列"
    ],
    "snippet": "In a particular arithmetic progression: th st • the 13 term is six times the 1 term th th • the 11 term is 1 less than twice the 5 term rd What is the 3 term of the progression? A – 14.5 B – 11 29 C 19 D 3.5 E 11 F 14.5",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07113017/ENGAA_2018_S1_QuestionPaper.pdf#page=32",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07113023/ENGAA_2018_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2018-Q39",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2018",
    "paper": 2,
    "qNum": 39,
    "paperPage": 33,
    "workedPage": 1,
    "answer": "B",
    "topic": "sequences",
    "tags": [
      "ESAT Math 2",
      "等比数列"
    ],
    "snippet": "The first three terms of a geometric progression, whose terms are all greater than zero, are ( p – 2), (2 p + 2) and (5 p + 14) What is the fifth term of the progression? A 324 B 486 C 1250 D 1458 E 3888",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07113017/ENGAA_2018_S1_QuestionPaper.pdf#page=33",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07113023/ENGAA_2018_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2018-Q41",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2018",
    "paper": 2,
    "qNum": 41,
    "paperPage": 34,
    "workedPage": 1,
    "answer": "C",
    "topic": "exp_log",
    "tags": [
      "ESAT Math 2"
    ],
    "snippet": "Evaluate log ⎛ 5 ⎞ ⎛ 6 ⎞ 64 2 ⎜ ⎟ + log ⎛ ⎞ 2 ⎜ ⎟ + log ⎛ 7 ⎞ … 2 ⎜ ⎟ + + log 2 ⎜ ⎟ ⎝ 4 ⎠ ⎝ 5 ⎠ ⎝ 6 ⎠ ⎝ 63 ⎠ A – 2 B 3 C 4 D 6 E log 2 (3!) F log 2 60",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07113017/ENGAA_2018_S1_QuestionPaper.pdf#page=34",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07113023/ENGAA_2018_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2018-Q43",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2018",
    "paper": 2,
    "qNum": 43,
    "paperPage": 35,
    "workedPage": 1,
    "answer": "C",
    "topic": "coordinate",
    "tags": [
      "ESAT Math 2",
      "圆",
      "切线"
    ],
    "snippet": "2 2 Circle C has equation ( x + 3) + ( y – 2) = 5 The length of the tangent from the circle C to the point P is 5 3 What is the shortest distance from P to C ? A 5 3 B 5 3 + 5 C 3 5 D 5 E 10",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07113017/ENGAA_2018_S1_QuestionPaper.pdf#page=35",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07113023/ENGAA_2018_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2018-Q45",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2018",
    "paper": 2,
    "qNum": 45,
    "paperPage": 37,
    "workedPage": 1,
    "answer": "D",
    "topic": "algebra",
    "tags": [
      "ESAT Math 2"
    ],
    "snippet": "The points A ( – 3, 2), B (1, 3) and C ( – 1, u ) are such that the distances AC and AB are related by: AC = 2 AB What are the possible values of u ? A 2 and – 6 B – 2 and 6 C 6 and – 10 D – 6 and 10 E 2 + 2 13 and 2 – 2 13 F – 3 + 2 13 and – 3 – 2 13",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07113017/ENGAA_2018_S1_QuestionPaper.pdf#page=37",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07113023/ENGAA_2018_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2018-Q47",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2018",
    "paper": 2,
    "qNum": 47,
    "paperPage": 38,
    "workedPage": 1,
    "answer": "D",
    "topic": "sequences",
    "tags": [
      "ESAT Math 2",
      "二项式展开"
    ],
    "snippet": "3 5 5 What is the coefficient of x in the expansion of (1 – 2 x ) (1 + 2 x ) ? A – 6400 B – 640 C – 80 D 0 E 80 F 800 G 960",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07113017/ENGAA_2018_S1_QuestionPaper.pdf#page=38",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07113023/ENGAA_2018_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2018-Q49",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2018",
    "paper": 2,
    "qNum": 49,
    "paperPage": 40,
    "workedPage": 1,
    "answer": "E",
    "topic": "algebra",
    "tags": [
      "ESAT Math 2"
    ],
    "snippet": "Given that 2 m 16 2 x d x = ∫ 0 7 and 2 m + 1 32 2 x d x = ∫ 0 9 what is the value of m ? 11 A – 2 9 B – 2 22 C – 29 7 D 22 5 E 2 7 F 2",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07113017/ENGAA_2018_S1_QuestionPaper.pdf#page=40",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07113023/ENGAA_2018_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2018-Q51",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2018",
    "paper": 2,
    "qNum": 51,
    "paperPage": 41,
    "workedPage": 1,
    "answer": "A",
    "topic": "algebra",
    "tags": [
      "ESAT Math 2"
    ],
    "snippet": "The two functions f and g satisfy f ′ ( x ) = a x + g ( x ) where a is a constant. Given that 4 g ( x ) d x = 12 ∫ 2 and f (4) = 18 + f (2) what is the value of a ? A 1 B 3 C 5 D 6 E 15",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07113017/ENGAA_2018_S1_QuestionPaper.pdf#page=41",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07113023/ENGAA_2018_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2018-Q53",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2018",
    "paper": 2,
    "qNum": 53,
    "paperPage": 43,
    "workedPage": 1,
    "answer": "C",
    "topic": "geometry",
    "tags": [
      "ESAT Math 2",
      "驻点与极值",
      "立体几何"
    ],
    "snippet": "The dimensions of a solid cuboid, in cm, are x , 2 x and y 3 The volume of the cuboid is 576 cm . At this volume, the surface area of the cuboid has its maximum value. 2 What is the area, in cm , of the face that has the largest area? 2 3 A 2 ( 288 ) B 72 C 96 D 432 2 3 E 4 ( 144 ) –1",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07113017/ENGAA_2018_S1_QuestionPaper.pdf#page=43",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07113023/ENGAA_2018_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2017-Q01",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2017",
    "paper": 1,
    "qNum": 1,
    "paperPage": 6,
    "workedPage": 1,
    "answer": "F",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "Evaluate 2 ( 12 + 3 ) 2 ( 12 − 3 ) A 1 B 3 5 C 3 7 D 3 E 3 3 F 9",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120538/NSAA_2017_S1_QuestionPaper.pdf#page=6",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120538/NSAA_2017_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2017-Q02",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2017",
    "paper": 1,
    "qNum": 2,
    "paperPage": 6,
    "workedPage": 1,
    "answer": "E",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1",
      "不等式"
    ],
    "snippet": "Solve fully the inequality 2 2 x ≥ 15 − x A x ≤ − 3 B x ≥ 2 . 5 C x ≤ − 1 . 5 , x ≥ 5 D − 1 . 5 ≤ x ≤ 5 E x ≤ − 3 , x ≥ 2 . 5 F − 3 ≤ x ≤ 2 . 5",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120538/NSAA_2017_S1_QuestionPaper.pdf#page=6",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120538/NSAA_2017_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2017-Q03",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2017",
    "paper": 1,
    "qNum": 3,
    "paperPage": 7,
    "workedPage": 1,
    "answer": "B",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1",
      "统计量"
    ],
    "snippet": "The equation gives y in terms of x : 2 § x · y = 3 ¨ − 1 ¸ − 5 © 2 ¹ Which one of the following is a rearrangement for x in terms of y ? y − 5 A x = 2 ± 2 3 y + 5 B x = 2 ± 2 3 y + 5 C x = 2 ± 3 3 y + 5 D x = − 2 ± 2 3 y + 5 E x = − 2 ± 3 2 2 § y + 5 · F x = 2 + 2 ¨ ¸ © 3 ¹ 2 § y + 5 · G x = − 2 + 2 ¨ ¸ © 3 ¹",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120538/NSAA_2017_S1_QuestionPaper.pdf#page=7",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120538/NSAA_2017_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2017-Q04",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2017",
    "paper": 1,
    "qNum": 4,
    "paperPage": 8,
    "workedPage": 1,
    "answer": "G",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "A fruit stall sells apples costing £ x each, and pears costing £ y each. Sam bought 2 apples and 5 pears, and the total cost of these was £ P . Lesley bought 3 apples and 2 pears, and the total cost of these was £ Q . Which of the following is an expression for the cost, in pounds (£), of a pear? 2 Q − 3 P A 3 2 Q − 3 P B 11 Q − P C 3 Q − P D 11 P − Q E 3 3 P − 2 Q F 3 3 P − 2 Q G 11",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120538/NSAA_2017_S1_QuestionPaper.pdf#page=8",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120538/NSAA_2017_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2017-Q05",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2017",
    "paper": 1,
    "qNum": 5,
    "paperPage": 9,
    "workedPage": 1,
    "answer": "E",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "P is directly proportional to Q squared. When P is 2, Q is 4. Q is inversely proportional to R . When Q is 2, R is 5. What is P in terms of R ? 5 A P = R 5 B P = 4 R 1 C P = 2 800 R 5 D P = 2 4 R 25 E P = 2 2 R 800 F P = 2 R 2 R G P = 50 2 25 R H P = 2",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120538/NSAA_2017_S1_QuestionPaper.pdf#page=9",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120538/NSAA_2017_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2017-Q06",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2017",
    "paper": 1,
    "qNum": 6,
    "paperPage": 10,
    "workedPage": 1,
    "answer": "C",
    "topic": "sequences",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "Two sequences are defined by the following rules: th In sequence S the n term is 7 n + 1 th 2 In sequence T the n term is 99 − n th th What is the smallest value of n for which the n term of sequence S is greater than the n term of sequence T ? A 6 B 7 C 8 D 13 E 14 F 15",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120538/NSAA_2017_S1_QuestionPaper.pdf#page=10",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120538/NSAA_2017_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2017-Q07",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2017",
    "paper": 1,
    "qNum": 7,
    "paperPage": 10,
    "workedPage": 1,
    "answer": "D",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "Which one of the following is a simplification of 2 2 x ( 9 x − 4 ) 2 − 3 x ( 2 − 3 x ) 2 A − 1 − x 2 B − 1 + x 2 C 5 − x 2 D 5 + x 3 E 5 − x 3 F 5 + x",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120538/NSAA_2017_S1_QuestionPaper.pdf#page=10",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120538/NSAA_2017_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2017-Q08",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2017",
    "paper": 1,
    "qNum": 8,
    "paperPage": 11,
    "workedPage": 1,
    "answer": "B",
    "topic": "coordinate",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "The parallelogram OPQR , labelled clockwise, is in the first quadrant ( x ≥ 0 , y ≥ 0 ) with O at the origin. § 3 a · The point R has coordinates ¨ , 0 ¸ and the point Q has coordinates ( 2 a , a + 1 ) . © 2 ¹ The area of OPQR is 9 square units. What are the coordinates of point P ? § 3 · A ¨ , 1 + 3 ¸ ¨ 2 ¸ © ¹ B (1, 3) C (1.5, 4) D (2, 3) E (3, 4) F ( 2 3 , 1 + 3 )",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120538/NSAA_2017_S1_QuestionPaper.pdf#page=11",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120538/NSAA_2017_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2017-Q09",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2017",
    "paper": 1,
    "qNum": 9,
    "paperPage": 11,
    "workedPage": 1,
    "answer": "D",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "What is the value of x that makes the following expression correct? 3 + 2 x x − x 2 4 8 = 4 2 A − 2 . 25 B − 1 . 75 C − 1 . 5 D − 0 . 5 E − 0 . 25",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120538/NSAA_2017_S1_QuestionPaper.pdf#page=11",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120538/NSAA_2017_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2017-Q10",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2017",
    "paper": 1,
    "qNum": 10,
    "paperPage": 12,
    "workedPage": 1,
    "answer": "F",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "There are 100 students in Year 10. Each student studies exactly one of French, German, and Spanish. X girls study French and there are 3 X girls in total. 2 Y boys study German. There are 35 students studying Spanish of which Y are boys. Which of the following is an expression for the total number of students studying German? A X + 2 Y B X + Y + 35 C X + 3 Y − 35 D 2X + 2 Y E 2X + Y − 35 F 2X + 3 Y − 35 G 2X + Y + 35",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120538/NSAA_2017_S1_QuestionPaper.pdf#page=12",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120538/NSAA_2017_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2017-Q11",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2017",
    "paper": 1,
    "qNum": 11,
    "paperPage": 12,
    "workedPage": 1,
    "answer": "C",
    "topic": "geometry",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "An exterior angle of a regular polygon with n sides is 4° larger than an exterior angle of a regular polygon with ( n + 3 ) sides. What is the value of n ? A 10 B 12 C 15 D 18 E 21 F 24 G 27",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120538/NSAA_2017_S1_QuestionPaper.pdf#page=12",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120538/NSAA_2017_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2017-Q12",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2017",
    "paper": 1,
    "qNum": 12,
    "paperPage": 13,
    "workedPage": 1,
    "answer": "B",
    "topic": "trigonometry",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "The bearing of a ship R from a lighthouse L is 220° A canoe C is due North of R . C is the same distance from the ship and the lighthouse. What is the bearing of L from C ? A 070° B 080° C 090° D 100° E 140°",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120538/NSAA_2017_S1_QuestionPaper.pdf#page=13",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120538/NSAA_2017_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2017-Q13",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2017",
    "paper": 1,
    "qNum": 13,
    "paperPage": 13,
    "workedPage": 1,
    "answer": "B",
    "topic": "geometry",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "The hands of a 12-hour analogue clock move continuously. When the time on the clock is 4:00, the angle between the minute hand and the hour hand is 120°. What is the angle between the two hands at 4:40 ? A 80° B 100° C 110° D 120° E 140°",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120538/NSAA_2017_S1_QuestionPaper.pdf#page=13",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120538/NSAA_2017_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2017-Q14",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2017",
    "paper": 1,
    "qNum": 14,
    "paperPage": 14,
    "workedPage": 1,
    "answer": "D",
    "topic": "geometry",
    "tags": [
      "ESAT Math 1",
      "立体几何"
    ],
    "snippet": "The cost of manufacturing a cake is directly proportional to the volume of the cake. The baker makes a 70% profit when he sells a large rectangular cake. The baker sells a large rectangular cake for £6.80 The baker decides to sell smaller rectangular cakes. The length, width, and height of the smaller cakes are all half of those of the large rectangular cake. He sells a pack of 6 of the smaller cakes for £6.50 How m…",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120538/NSAA_2017_S1_QuestionPaper.pdf#page=14",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120538/NSAA_2017_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2017-Q15",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2017",
    "paper": 1,
    "qNum": 15,
    "paperPage": 14,
    "workedPage": 1,
    "answer": "C",
    "topic": "number_stats",
    "tags": [
      "ESAT Math 1",
      "概率"
    ],
    "snippet": "A pet shop has 4 female rabbits and x male rabbits for sale. A customer buys 2 of the rabbits, chosen at random, and each rabbit is equally likely to be chosen. 1 The probability that both the chosen rabbits are male is . 3 What is the value of x ? A 2 B 4 C 6 D 8 E 9 F 11 G 12",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120538/NSAA_2017_S1_QuestionPaper.pdf#page=14",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120538/NSAA_2017_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2017-Q16",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2017",
    "paper": 1,
    "qNum": 16,
    "paperPage": 15,
    "workedPage": 1,
    "answer": "F",
    "topic": "coordinate",
    "tags": [
      "ESAT Math 1",
      "圆"
    ],
    "snippet": "x O The diagram shows a square with side of length x cm. A circle is drawn with centre O which lies at the mid-point of one of the sides of the square. This side forms part of a diameter of the circle. The circle passes through two corners of the square as shown. 2 What is the area, in cm , of the shaded part of the semi-circle? 2 A ( π − 1 ) x § π − 2 · 2 B ¨ ¸ x © 2 ¹ § 3 π − 2 · 2 C ¨ ¸ x © 2 ¹ § 3 π − 4 · 2 D ¨…",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120538/NSAA_2017_S1_QuestionPaper.pdf#page=15",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120538/NSAA_2017_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2017-Q17",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2017",
    "paper": 1,
    "qNum": 17,
    "paperPage": 16,
    "workedPage": 1,
    "answer": "G",
    "topic": "coordinate",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "A cylindrical hollow metal pipe is 16 cm long. It has an external diameter of 10 cm and an internal diameter of 8 cm. 3 The density of the metal from which the pipe is made is 8 grams per cm . [diagram not to scale] 8 cm 16 cm 10 cm What is the mass of the pipe in grams? A 8 π B 16 π C 18 π D 72 π E 128 π F 512 π G 1152 π H 4608 π",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120538/NSAA_2017_S1_QuestionPaper.pdf#page=16",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120538/NSAA_2017_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2017-Q18",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2017",
    "paper": 1,
    "qNum": 18,
    "paperPage": 17,
    "workedPage": 1,
    "answer": "E",
    "topic": "geometry",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "The shortest distance between two opposite sides of a regular hexagon is 12 cm. 2 Find the area, in cm , of the regular hexagon. A 36 3 B 72 C 54 3 D 108 E 72 3 F 144 G 144 3 H 288 3",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120538/NSAA_2017_S1_QuestionPaper.pdf#page=17",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120538/NSAA_2017_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2017-Q29",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2017",
    "paper": 2,
    "qNum": 29,
    "paperPage": 24,
    "workedPage": 1,
    "answer": "E",
    "topic": "algebra",
    "tags": [
      "ESAT Math 2"
    ],
    "snippet": "Which one of the following is a simplification of 2 § 3 + 3 · 1 − ¨ ¸ ¨ ¸ © 6 − 2 3 ¹ 3 A − 4 3 B 4 3 3 C − − 4 7 3 3 D − 4 7 3 E − − 3 4 3 F − 3 4 3 G − 2 3 H 2",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112231/ENGAA_2017_S1_QuestionPaper.pdf#page=24",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112228/ENGAA_2017_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2017-Q31",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2017",
    "paper": 2,
    "qNum": 31,
    "paperPage": 26,
    "workedPage": 1,
    "answer": "C",
    "topic": "trigonometry",
    "tags": [
      "ESAT Math 2",
      "统计量"
    ],
    "snippet": "k is the smallest positive value of x which is a solution to both the equations 2 sin x + 1 = 0 and 2 cos 2 x = 1 How many values of x in the range 0 ≤ x ≤ k are solutions to at least one of these equations? A 0 B 2 C 3 D 4 E 8",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112231/ENGAA_2017_S1_QuestionPaper.pdf#page=26",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112228/ENGAA_2017_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2017-Q33",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2017",
    "paper": 2,
    "qNum": 33,
    "paperPage": 28,
    "workedPage": 1,
    "answer": "B",
    "topic": "exp_log",
    "tags": [
      "ESAT Math 2"
    ],
    "snippet": "( 2 x + 1 ) x Which of the following is a solution to the equation 3 − 6 ( 3 ) = 0 ? A log 2 3 B log 3 2 C 2 D log 10 2 2 E 3",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112231/ENGAA_2017_S1_QuestionPaper.pdf#page=28",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112228/ENGAA_2017_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2017-Q35",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2017",
    "paper": 2,
    "qNum": 35,
    "paperPage": 29,
    "workedPage": 1,
    "answer": "C",
    "topic": "coordinate",
    "tags": [
      "ESAT Math 2",
      "圆",
      "正余弦定理"
    ],
    "snippet": "The diagram shows the outline of a keyhole consisting of three straight sides and an arc from a circle. The sides PQ and RS are both 18 mm in length and when extended meet at the centre of the π circle O forming an angle of radians. 6 The longer arc from Q to R has length 22 π mm. [diagram not to scale] O Q R P S 2 What is the area, in mm , of the keyhole as shaded in the diagram? 841 A 121 π + 4 841 3 B 121 π + 4 C…",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112231/ENGAA_2017_S1_QuestionPaper.pdf#page=29",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112228/ENGAA_2017_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2017-Q37",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2017",
    "paper": 2,
    "qNum": 37,
    "paperPage": 31,
    "workedPage": 1,
    "answer": "F",
    "topic": "exp_log",
    "tags": [
      "ESAT Math 2"
    ],
    "snippet": "p § 1 · It is given that y = 8 and z = ¨ ¸ where p and q are real numbers. © 2 ¹ 3 § y · Which of the following expressions is a simplification of log 2 ¨ ¸ ¨ 2 ? ¸ © z ¹ A 6 p − 4 q B 6 p + 4 q C 6 p − 8 q D 6 p + 8 q E 9 p − 4 q F 9 p + 4 q G 9 p − 8 q H 9 p + 8 q –1 –2",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112231/ENGAA_2017_S1_QuestionPaper.pdf#page=31",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112228/ENGAA_2017_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2017-Q39",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2017",
    "paper": 2,
    "qNum": 39,
    "paperPage": 32,
    "workedPage": 1,
    "answer": "D",
    "topic": "differentiation",
    "tags": [
      "ESAT Math 2",
      "驻点与极值"
    ],
    "snippet": "3 2 The graph of the function y = x + px + qx + 6 , where p and q are real constants, has a local maximum when x = 2 and a local minimum when x = 4 . What are the values of p and q ? A p = − 3 and q = − 8 B p = − 3 and q = 8 C p = 3 and q = − 8 D p = − 9 and q = 24 E p = 9 and q = 24 F p = 9 and q = − 24",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112231/ENGAA_2017_S1_QuestionPaper.pdf#page=32",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112228/ENGAA_2017_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2017-Q41",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2017",
    "paper": 2,
    "qNum": 41,
    "paperPage": 34,
    "workedPage": 1,
    "answer": "D",
    "topic": "geometry",
    "tags": [
      "ESAT Math 2",
      "驻点与极值"
    ],
    "snippet": "In triangle PQR PQ = 4 x cm QR = ( 8 − 3 x ) cm ∠ PQR = 60° 2 What is the maximum value of the area, in cm , of triangle PQR ? 8 3 A 3 16 B 3 69 3 C 16 16 3 D 3 32 E 3 32 3 F 3",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112231/ENGAA_2017_S1_QuestionPaper.pdf#page=34",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112228/ENGAA_2017_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2017-Q43",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2017",
    "paper": 2,
    "qNum": 43,
    "paperPage": 35,
    "workedPage": 1,
    "answer": "E",
    "topic": "sequences",
    "tags": [
      "ESAT Math 2",
      "二项式展开"
    ],
    "snippet": "6 3 d y Given that y = ( 2 + 3 x ) , what is the coefficient of x in ? d x A 240 B 4320 C 4860 D 12 960 E 19 440 –1",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112231/ENGAA_2017_S1_QuestionPaper.pdf#page=35",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112228/ENGAA_2017_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2017-Q45",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2017",
    "paper": 2,
    "qNum": 45,
    "paperPage": 36,
    "workedPage": 1,
    "answer": "A",
    "topic": "trigonometry",
    "tags": [
      "ESAT Math 2",
      "等比数列",
      "统计量"
    ],
    "snippet": "1 A geometric progression has first term equal to 1 and common ratio sin 2 x 2 4 The sum to infinity of the series is 3 Find the possible values of x in the range π ≤ x ≤ 2 π 13 17 A π , π 12 12 7 4 B π , π 6 3 7 11 C π , π 6 6 5 7 D π , π 4 4 E there are no values of x in this range",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112231/ENGAA_2017_S1_QuestionPaper.pdf#page=36",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112228/ENGAA_2017_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2017-Q47",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2017",
    "paper": 2,
    "qNum": 47,
    "paperPage": 38,
    "workedPage": 1,
    "answer": "C",
    "topic": "sequences",
    "tags": [
      "ESAT Math 2"
    ],
    "snippet": "The sequence of numbers u 1 , u 2 , u 3 , ... , u n , ... is given by u 1 = 2 u n + 1 = pu n + 3 where p is an integer. The fourth term, u 4 , is equal to − 7 What is the value of u 1 + u 2 + u 3 + u 4 ? A – 10 B – 2 C – 1 D 8 E 26",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112231/ENGAA_2017_S1_QuestionPaper.pdf#page=38",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112228/ENGAA_2017_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2017-Q49",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2017",
    "paper": 2,
    "qNum": 49,
    "paperPage": 39,
    "workedPage": 1,
    "answer": "A",
    "topic": "algebra",
    "tags": [
      "ESAT Math 2",
      "不等式"
    ],
    "snippet": "Find the complete set of values of x for which 3 2 x − 6 x + 9 x − 4 > 0 x A x < 0 , x > 4 B 0 < x < 4 C 0 < x < 1 , x > 4 D x < 0 , 1 < x < 4 E x < 1 , x > 4 F 1 < x < 4",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112231/ENGAA_2017_S1_QuestionPaper.pdf#page=39",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112228/ENGAA_2017_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2017-Q51",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2017",
    "paper": 2,
    "qNum": 51,
    "paperPage": 40,
    "workedPage": 1,
    "answer": "H",
    "topic": "trigonometry",
    "tags": [
      "ESAT Math 2",
      "图像变换"
    ],
    "snippet": "1 The curve y = sin x is stretched by a scale factor of parallel to the x -axis and then translated 2 π by in the negative x -direction. 4 What is the equation of the new curve? § x π · A y = sin ¨ − ¸ © 2 4 ¹ § x π · B y = sin ¨ + ¸ © 2 4 ¹ § x π · C y = sin ¨ − ¸ © 2 8 ¹ § x π · D y = sin ¨ + ¸ © 2 8 ¹ § π · E y = sin ¨ 2 x − ¸ © 4 ¹ § π · F y = sin ¨ 2 x + ¸ © 4 ¹ § π · G y = sin ¨ 2 x − ¸ © 2 ¹ § π · H y = sin ¨…",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112231/ENGAA_2017_S1_QuestionPaper.pdf#page=40",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112228/ENGAA_2017_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2017-Q53",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2017",
    "paper": 2,
    "qNum": 53,
    "paperPage": 41,
    "workedPage": 1,
    "answer": "B",
    "topic": "algebra",
    "tags": [
      "ESAT Math 2",
      "垂直平分线"
    ],
    "snippet": "2 The equations of two straight lines are y = 3 + ( 2 p − p ) x and y = 7 + ( p − 2 ) x , where p is a real constant. For certain values of p , the two lines are perpendicular. Which of the following numbers is closest to the greatest such value of p ? A 2.00 B 1.75 C 1.50 D 1.00 E − 0 . 25 F − 0 . 50",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112231/ENGAA_2017_S1_QuestionPaper.pdf#page=41",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112228/ENGAA_2017_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2016-Q01",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2016",
    "paper": 1,
    "qNum": 1,
    "paperPage": 4,
    "workedPage": 1,
    "answer": "G",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1",
      "不等式"
    ],
    "snippet": "x Find the complete set of solutions to − 8 < 6 − 2 A x < 4 B x > 4 C x < 20 D x > 20 E x < 22 F x > 22 G x < 28 H x > 28 2",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120539/NSAA_2016_S1_QuestionPaper.pdf#page=4",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120540/NSAA_2016_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2016-Q02",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2016",
    "paper": 1,
    "qNum": 2,
    "paperPage": 4,
    "workedPage": 1,
    "answer": "B",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "2 Which one of the following is a simplification of ( 3 − 2 ) ? A 1 − 2 3 2 B 5 − 2 2 3 C 2 3 − 2 2 D 1 E 5 − 2 3 F 13 − 2 2 3 G 5 + 2 2 3 H 5",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120539/NSAA_2016_S1_QuestionPaper.pdf#page=4",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120540/NSAA_2016_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2016-Q03",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2016",
    "paper": 1,
    "qNum": 3,
    "paperPage": 5,
    "workedPage": 1,
    "answer": "C",
    "topic": "number_stats",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "The ratio of Q:R is 5:2 and the ratio of R:S is 3:10 Which one of the following gives the ratio Q:S in its simplest form? A 1:2 B 2:1 C 3:4 D 3:25 E 4:3 F 25:3",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120539/NSAA_2016_S1_QuestionPaper.pdf#page=5",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120540/NSAA_2016_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2016-Q04",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2016",
    "paper": 1,
    "qNum": 4,
    "paperPage": 5,
    "workedPage": 1,
    "answer": "E",
    "topic": "number_stats",
    "tags": [
      "ESAT Math 1",
      "统计量"
    ],
    "snippet": "The mean age of the twenty members of a running club is exactly 28. The mean age increases by exactly 2 years when two new members join. What is the mean age of the two new members? A 20 years B 22 years C 30 years D 40 years E 50 years F 52 years",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120539/NSAA_2016_S1_QuestionPaper.pdf#page=5",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120540/NSAA_2016_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2016-Q05",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2016",
    "paper": 1,
    "qNum": 5,
    "paperPage": 6,
    "workedPage": 1,
    "answer": "C",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "A medical scanner is bought for £15 000. The value of the scanner depreciates by 20% every year. By how much has the scanner reduced in value after 2 years? A £600 B £3000 C £5400 D £6000 E £9000 F £9600 G £12 000",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120539/NSAA_2016_S1_QuestionPaper.pdf#page=6",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120540/NSAA_2016_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2016-Q06",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2016",
    "paper": 1,
    "qNum": 6,
    "paperPage": 6,
    "workedPage": 1,
    "answer": "B",
    "topic": "trigonometry",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "The point A is 4 km due East of the point B. The bearing of the point C from A is 330 ° and the bearing of C from B is 060 ° Find the distance BC. A 2 km B 2 3 km C 4 km D 2 5 km E 4 2 km",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120539/NSAA_2016_S1_QuestionPaper.pdf#page=6",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120540/NSAA_2016_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2016-Q07",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2016",
    "paper": 1,
    "qNum": 7,
    "paperPage": 7,
    "workedPage": 1,
    "answer": "F",
    "topic": "geometry",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "The quantities x and y are positive. x is inversely proportional to the square root of y. When x = 8, y = 9. What is the value of y when x = 6? 3 A 2 B 2 81 C 16 27 D 14 E 12 F 16",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120539/NSAA_2016_S1_QuestionPaper.pdf#page=7",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120540/NSAA_2016_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2016-Q08",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2016",
    "paper": 1,
    "qNum": 8,
    "paperPage": 7,
    "workedPage": 1,
    "answer": "E",
    "topic": "geometry",
    "tags": [
      "ESAT Math 1",
      "梯形法则"
    ],
    "snippet": "In a trapezium PQRS , the parallel sides are PQ and RS . PQ = ( x − 1) cm, RS = ( x + 5) cm and the vertical height QR = x cm. P x – 1 Q [diagram not to scale] x S R x + 5 2 The area of the trapezium is 120 cm . What is the length of RS ? A 9 cm B 10 cm C 11 cm D 12 cm E 15 cm F 17 cm",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120539/NSAA_2016_S1_QuestionPaper.pdf#page=7",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120540/NSAA_2016_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2016-Q09",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2016",
    "paper": 1,
    "qNum": 9,
    "paperPage": 8,
    "workedPage": 1,
    "answer": "B",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "Make b the subject of the formula: 2 b + 2 a = 2 3 b − 1 ⎛ a + 2 ⎞ A b = ± ⎜ ⎟ ⎜ ⎟ ⎝ 3 a + 1 ⎠ ⎛ a + 2 ⎞ B b = ± ⎜ ⎟ ⎜ ⎟ ⎝ 3 a − 1 ⎠ ⎛ 2 − a ⎞ C b = ± ⎜ ⎟ ⎜ ⎟ ⎝ 3 a + 1 ⎠ ⎛ 2 − a ⎞ D b = ± ⎜ ⎟ ⎜ ⎟ ⎝ 3 a − 1 ⎠ ⎛ 3 ⎞ E b = ± ⎜ ⎟ ⎜ ⎟ ⎝ 3 a + 1 ⎠ ⎛ 3 ⎞ F b = ± ⎜ ⎟ ⎜ ⎟ ⎝ 3 a − 1 ⎠",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120539/NSAA_2016_S1_QuestionPaper.pdf#page=8",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120540/NSAA_2016_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2016-Q10",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2016",
    "paper": 1,
    "qNum": 10,
    "paperPage": 9,
    "workedPage": 1,
    "answer": "C",
    "topic": "geometry",
    "tags": [
      "ESAT Math 1",
      "多项式",
      "立体几何"
    ],
    "snippet": "A thin rectangular sheet of metal 10 m by 5 m is made into an open ended cylinder by joining the edges PS and QR . The height of the cylinder is 10 m. What is the volume, in cubic metres, enclosed by this cylinder? 5 m P Q r [diagram not to scale] 10 m 10 m 10 m S 5 m R 5 A 2 π 25 B 4 π 125 C 2 π D 62 . 5 π 125 E π F 250 π 2 4 − x",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120539/NSAA_2016_S1_QuestionPaper.pdf#page=9",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120540/NSAA_2016_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2016-Q11",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2016",
    "paper": 1,
    "qNum": 11,
    "paperPage": 9,
    "workedPage": 1,
    "answer": "A",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "4 − x Which one of the following is a simplification of 4 + ? 2 x − 2 x 2 A 3 − x 2 B 3 + x 2 C 4 − x 2 D 4 + x 2 E 5 − x 2 F 5 + x",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120539/NSAA_2016_S1_QuestionPaper.pdf#page=9",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120540/NSAA_2016_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2016-Q12",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2016",
    "paper": 1,
    "qNum": 12,
    "paperPage": 10,
    "workedPage": 1,
    "answer": "D",
    "topic": "number_stats",
    "tags": [
      "ESAT Math 1",
      "正余弦定理",
      "概率"
    ],
    "snippet": "During summer activities week 120 students each chose one activity from swimming, archery, and tennis. 46 of the students were girls. 2 36 of the students chose tennis, and of these were boys; 25 girls chose swimming, and 27 3 students chose archery. A boy is picked at random. What is the probability that he chose swimming? 3 A 20 9 B 37 4 C 15 16 D 37 32 E 57 2 n + 1 4 − 3 n 9 × 3",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120539/NSAA_2016_S1_QuestionPaper.pdf#page=10",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120540/NSAA_2016_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2016-Q13",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2016",
    "paper": 1,
    "qNum": 13,
    "paperPage": 10,
    "workedPage": 1,
    "answer": "D",
    "topic": "algebra",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "9 × 3 Which one of the following expressions is equivalent to ? 2 − n 27 9 A 3 − 2 n B 3 2 − 2 n C 3 4 n D 3 6 n − 2 E 3 6 F 3",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120539/NSAA_2016_S1_QuestionPaper.pdf#page=10",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120540/NSAA_2016_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2016-Q14",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2016",
    "paper": 1,
    "qNum": 14,
    "paperPage": 11,
    "workedPage": 1,
    "answer": "E",
    "topic": "coordinate",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "In the diagram below, PQRS is part of a regular polygon. The polygon has n sides. The side PQ is extended to T such that PQT is a straight line. The length of RQ is the same as the length of RT . P [diagram not to scale] Q R x S T Find an equation for n in terms of x , where x is the size of angle ∠ QRT in degrees. 180 A n = x − 90 180 − x B n = 720 360 − x C n = 90 360 D n = 180 − x 720 E n = 180 − x 720 F n = 360…",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120539/NSAA_2016_S1_QuestionPaper.pdf#page=11",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120540/NSAA_2016_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2016-Q15",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2016",
    "paper": 1,
    "qNum": 15,
    "paperPage": 12,
    "workedPage": 1,
    "answer": "B",
    "topic": "number_stats",
    "tags": [
      "ESAT Math 1",
      "概率"
    ],
    "snippet": "3 In a population, of the adults are overweight. 5 9 The probability of an overweight adult having Type 2 diabetes is ; this probability is 6 times 50 the probability of an adult who is not overweight having the disease. An adult is chosen at random from the population. What is the probability the chosen adult has Type 2 diabetes? 27 A 250 3 B 25 63 C 500 37 D 250 39 E 50 21 F 100 2",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120539/NSAA_2016_S1_QuestionPaper.pdf#page=12",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120540/NSAA_2016_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2016-Q16",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2016",
    "paper": 1,
    "qNum": 16,
    "paperPage": 12,
    "workedPage": 1,
    "answer": "A",
    "topic": "coordinate",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "2 The graph of y = x + ax + b meets the straight line y = x + 1 when x = 2 and x = 4 . Find a and b . A a = − 5 , b = 9 B a = 5 , b = 9 C a = − 5 , b = 11 D a = 5 , b = 11 E a = − 6 , b = 11 F a = 6 , b = 11 G a = − 6 , b = 13 H a = 6 , b = 13",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120539/NSAA_2016_S1_QuestionPaper.pdf#page=12",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120540/NSAA_2016_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2016-Q17",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2016",
    "paper": 1,
    "qNum": 17,
    "paperPage": 13,
    "workedPage": 1,
    "answer": "C",
    "topic": "geometry",
    "tags": [
      "ESAT Math 1"
    ],
    "snippet": "A rhombus has diagonals of length 5 cm and 3 cm. An enlargement of the rhombus has sides of length 68 cm. What is the scale factor of the enlargement? A 2 B 2 C 2 2 D 4 E 4 2",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120539/NSAA_2016_S1_QuestionPaper.pdf#page=13",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120540/NSAA_2016_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M1-NSAA-2016-Q18",
    "source": "esat",
    "esatModule": "M1",
    "esatExam": "NSAA",
    "year": "2016",
    "paper": 1,
    "qNum": 18,
    "paperPage": 13,
    "workedPage": 1,
    "answer": "F",
    "topic": "coordinate",
    "tags": [
      "ESAT Math 1",
      "不等式"
    ],
    "snippet": "A straight line is drawn joining the points with coordinates ( , 7 1 − p ) and ( 2 p + 1 , − 1 ), where p is a constant. What is the complete set of values of p for which the gradient of this line is finite and greater than zero? A p < − 4 , p > 0 B − 4 < p < 0 C p < 0 D p < 2 E 2 < p < 3 F p < 2 , p > 3",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120539/NSAA_2016_S1_QuestionPaper.pdf#page=13",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07120540/NSAA_2016_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2016-Q29",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2016",
    "paper": 2,
    "qNum": 29,
    "paperPage": 28,
    "workedPage": 1,
    "answer": "C",
    "topic": "algebra",
    "tags": [
      "ESAT Math 2"
    ],
    "snippet": "3 2 2 When x = 2 is substituted in the expression x + px + qx + p the result is 0. When x = 1 is substituted into the same expression, the result is − 3 . 5 . Find all possible value(s) of p . 6 A p = − 1 ± 3 B p = 1 or p = − 3 C p = 1 D p = 1 ± 7 E there are no values for p",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112055/ENGAA_2016_S1_QuestionPaper.pdf#page=28",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112109/ENGAA_2016_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2016-Q31",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2016",
    "paper": 2,
    "qNum": 31,
    "paperPage": 30,
    "workedPage": 1,
    "answer": "C",
    "topic": "coordinate",
    "tags": [
      "ESAT Math 2",
      "圆"
    ],
    "snippet": "A square PQRS is drawn above the x -axis with the side PQ on the x -axis. P is the point ( − 5, 0) and Q is the point (1, 0). A circle is drawn inside the square with diameter equal in length to the side of the square. Which one of the following is an equation of the circle? 2 2 A x + y − 4 x + 6 y + 4 = 0 2 2 B x + y − 4 x + 6 y + 9 = 0 2 2 C x + y + 4 x − 6 y + 4 = 0 2 2 D x + y + 4 x − 6 y + 9 = 0 2 2 E x + y − 6…",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112055/ENGAA_2016_S1_QuestionPaper.pdf#page=30",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112109/ENGAA_2016_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2016-Q33",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2016",
    "paper": 2,
    "qNum": 33,
    "paperPage": 32,
    "workedPage": 1,
    "answer": "C",
    "topic": "sequences",
    "tags": [
      "ESAT Math 2",
      "等比数列"
    ],
    "snippet": "The first term of a convergent geometric series is 8. The fifth term is 2. The sixth term is real and positive. What is the sum to infinity of this series? a (The sum to infinity of a convergent geometric series is given by , where a is the first term 1 − r and r is the common ratio.) A 8 ( 1 + 2 ) B 8 ( 1 − 2 ) C 8 ( 2 + 2 ) D 8 ( 2 − 2 ) E 16 8 5 4 F 5 4 − 1 8 5 4 G 5 4 + 1",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112055/ENGAA_2016_S1_QuestionPaper.pdf#page=32",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112109/ENGAA_2016_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2016-Q35",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2016",
    "paper": 2,
    "qNum": 35,
    "paperPage": 34,
    "workedPage": 1,
    "answer": "A",
    "topic": "coordinate",
    "tags": [
      "ESAT Math 2",
      "圆",
      "切线"
    ],
    "snippet": "Tangents are drawn from a point P to a circle of radius 10 cm. The centre of the circle is C and the distance PC is 20 cm. [diagram not to scale] P .C Which one of the following is an expression for the shaded area in square centimetres? 100 A ( 3 3 − π ) 3 100 B ( 3 5 − π ) 3 50 C ( 6 3 − π ) 3 50 D ( 6 5 − π ) 3 50 E ( 3 − 2 π ) 3 50 F ( 2 π − 3 ) 3",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112055/ENGAA_2016_S1_QuestionPaper.pdf#page=34",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112109/ENGAA_2016_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2016-Q37",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2016",
    "paper": 2,
    "qNum": 37,
    "paperPage": 35,
    "workedPage": 1,
    "answer": "D",
    "topic": "trigonometry",
    "tags": [
      "ESAT Math 2"
    ],
    "snippet": "Given that 7 cos θ − 3 tan θ sin θ = 1 , which one of the following is true? 3 1 A cos θ = − or − 5 2 3 1 B cos θ = − or 5 2 3 1 C cos θ = or 5 2 3 1 D cos θ = or − 5 2",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112055/ENGAA_2016_S1_QuestionPaper.pdf#page=35",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112109/ENGAA_2016_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2016-Q39",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2016",
    "paper": 2,
    "qNum": 39,
    "paperPage": 36,
    "workedPage": 1,
    "answer": "G",
    "topic": "algebra",
    "tags": [
      "ESAT Math 2",
      "不等式"
    ],
    "snippet": "2 The complete set of values of a for which the equation 3 x = ( a + 2 ) x − 3 has two real distinct roots is A no values of a B − 4 2 < a < 4 2 C a < − 4 2 , a > 4 2 D − 4 < a < 8 E a < − 4 , a > 8 F − 8 < a < 4 G a < − 8 , a > 4 H all values of a",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112055/ENGAA_2016_S1_QuestionPaper.pdf#page=36",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112109/ENGAA_2016_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2016-Q41",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2016",
    "paper": 2,
    "qNum": 41,
    "paperPage": 38,
    "workedPage": 1,
    "answer": "D",
    "topic": "coordinate",
    "tags": [
      "ESAT Math 2",
      "垂直平分线"
    ],
    "snippet": "The straight line with equation y = mx + 3 , where m > 0 , m ≠ 1 , is perpendicular to the line with equation y = px + 2 The lines cut the x -axis at the points L and M respectively. The length of LM is 5 units. What is the value of m + p given that m > 1 ? y [diagram not to scale] (0, 3) (0, 2) L M x 5 8 A − 3 13 B − 6 5 C − 6 5 D 6 13 E 6 8 F 3",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112055/ENGAA_2016_S1_QuestionPaper.pdf#page=38",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112109/ENGAA_2016_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2016-Q43",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2016",
    "paper": 2,
    "qNum": 43,
    "paperPage": 40,
    "workedPage": 1,
    "answer": "G",
    "topic": "differentiation",
    "tags": [
      "ESAT Math 2",
      "不等式",
      "单调性"
    ],
    "snippet": "3 2 f ( x ) = x − a x where a is a positive constant. Find the complete set of values of x for which f ( x ) is an increasing function. A x ≤ − a , x ≥ a B − a ≤ x ≤ a C x ≤ − a , 0 ≤ x ≤ a D − a ≤ x ≤ 0 , x ≥ a a a E x ≤ − , x ≥ 3 3 a a F − ≤ x ≤ 3 3 a a G x ≤ − , x ≥ 3 3 a a H − ≤ x ≤ 3 3",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112055/ENGAA_2016_S1_QuestionPaper.pdf#page=40",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112109/ENGAA_2016_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2016-Q45",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2016",
    "paper": 2,
    "qNum": 45,
    "paperPage": 41,
    "workedPage": 1,
    "answer": "E",
    "topic": "algebra",
    "tags": [
      "ESAT Math 2",
      "图像变换"
    ],
    "snippet": "2 ⎛ 4 ⎞ The curve y = x is translated by the vector ⎜ ⎟ and then reflected in the line y = − 1 ⎝ 3 ⎠ Which one of the following is an equation of the resulting curve? 2 A y = − 3 − ( x − 4 ) 2 B y = − 3 + ( x + 4 ) 2 C y = 3 − ( x + 4 ) 2 D y = 3 + ( x − 4 ) 2 E y = − 5 − ( x − 4 ) 2 F y = − 5 + ( x + 4 ) 2 G y = 5 − ( x + 4 ) 2 H y = 5 + ( x − 4 ) –1",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112055/ENGAA_2016_S1_QuestionPaper.pdf#page=41",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112109/ENGAA_2016_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2016-Q47",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2016",
    "paper": 2,
    "qNum": 47,
    "paperPage": 42,
    "workedPage": 1,
    "answer": "C",
    "topic": "algebra",
    "tags": [
      "ESAT Math 2",
      "不等式"
    ],
    "snippet": "4 2 The complete set of values of x for which 2 x − 9 x + 4 > 0 is 1 A x < , x > 4 2 1 B < x < 4 2 1 1 C x < − 2 , − < x < , x > 2 2 2 − 1 1 D − 2 < x < , < x < 2 2 2 E − 2 < x < 2",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112055/ENGAA_2016_S1_QuestionPaper.pdf#page=42",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112109/ENGAA_2016_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2016-Q49",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2016",
    "paper": 2,
    "qNum": 49,
    "paperPage": 43,
    "workedPage": 1,
    "answer": "B",
    "topic": "graphs",
    "tags": [
      "ESAT Math 2",
      "驻点与极值"
    ],
    "snippet": "A cursor starts at the point (0, 10) and moves parallel to the x -axis in the negative direction. What is the minimum distance parallel to the y -axis between the cursor and the graph of 3 2 y = 4 x − 12 x − 36 x − 15 ? A 0 B 5 C 25 D 69 E 133",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112055/ENGAA_2016_S1_QuestionPaper.pdf#page=43",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112109/ENGAA_2016_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2016-Q51",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2016",
    "paper": 2,
    "qNum": 51,
    "paperPage": 44,
    "workedPage": 1,
    "answer": "A",
    "topic": "integration",
    "tags": [
      "ESAT Math 2",
      "曲线围成面积"
    ],
    "snippet": "2 What is the area enclosed by the line x = 7 and the curve x = 3 ( y − 1 ) + 4 ? A 4 B 8 C 10 D 11 E 14 F 20",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112055/ENGAA_2016_S1_QuestionPaper.pdf#page=44",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112109/ENGAA_2016_S1_AnswerKey.pdf"
  },
  {
    "id": "ESAT-M2-ENGAA-2016-Q53",
    "source": "esat",
    "esatModule": "M2",
    "esatExam": "ENGAA",
    "year": "2016",
    "paper": 2,
    "qNum": 53,
    "paperPage": 45,
    "workedPage": 1,
    "answer": "C",
    "topic": "algebra",
    "tags": [
      "ESAT Math 2",
      "不等式"
    ],
    "snippet": "4 3 2 A curve has equation y = 3 x − 4 x − 12 x + 20 What is the complete set of values of the constant k for which the equation 4 3 2 3 x − 4 x − 12 x + 20 = k has exactly four distinct real roots? A no values of k B − 12 < k < 15 C 15 < k < 20 D k > 20 E 7 < k < 20 F all values of k",
    "customPaperUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112055/ENGAA_2016_S1_QuestionPaper.pdf#page=45",
    "customAnswerKeyUrl": "https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/07112109/ENGAA_2016_S1_AnswerKey.pdf"
  }
];
