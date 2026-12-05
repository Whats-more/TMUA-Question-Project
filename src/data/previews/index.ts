import { PREVIEWS_2023_2022 } from './y2023_2022';
import { PREVIEWS_2021_2020 } from './y2021_2020';
import { PREVIEWS_2019_2018 } from './y2019_2018';
import { PREVIEWS_2017_2016 } from './y2017_2016';
import { PREVIEWS_SPECIMEN } from './ySpecimen';
import { PREVIEWS_ESAT_M1_2023_2020 } from './esatM1_2023_2020';
import { PREVIEWS_ESAT_M1_2019_2016 } from './esatM1_2019_2016';
import { PREVIEWS_ESAT_M2 } from './esatM2';
import { PREVIEWS_WEIXUN_MC1_5 } from './weixunMc1_5';
import { PREVIEWS_WEIXUN_MC6_9 } from './weixunMc6_9';
import { PREVIEWS_WEIXUN_HW } from './weixunHw';

export const LATEX_PREVIEWS: Record<string, string> = {
  ...PREVIEWS_2023_2022,
  ...PREVIEWS_2021_2020,
  ...PREVIEWS_2019_2018,
  ...PREVIEWS_2017_2016,
  ...PREVIEWS_SPECIMEN,
  ...PREVIEWS_ESAT_M1_2023_2020,
  ...PREVIEWS_ESAT_M1_2019_2016,
  ...PREVIEWS_ESAT_M2,
  ...PREVIEWS_WEIXUN_MC1_5,
  ...PREVIEWS_WEIXUN_MC6_9,
  ...PREVIEWS_WEIXUN_HW,
};
