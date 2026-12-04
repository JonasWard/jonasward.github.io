import type { PrivateInfo } from 'src/types/cv/cvType';

// phone, street address and birth data stay out of the repo and off the site: they sit in .env.local (see .env.example)
// and only the dev server reads them, a build always renders the public cv
export const privateInfo: PrivateInfo = import.meta.env.DEV
  ? {
      telephone: import.meta.env.CV_PHONE,
      address: import.meta.env.CV_ADDRESS,
      address2: import.meta.env.CV_ADDRESS_2,
      birth: import.meta.env.CV_BIRTH
    }
  : {};
