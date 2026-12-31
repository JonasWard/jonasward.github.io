import { ProjectPartnerContext } from '../../../types/keywords/projectPartnerContext';
import { ProjectContext } from '../../../types/keywords/projectContext';
import { ProjectMetaData } from '../../../types/projectContent/projectMetaData';
import { ProjectCategory } from '../../../types/keywords/categoryTypes';
import { ProjectData } from '../../../types/projectContent/projectData';
import { ResponsivePicture } from '../../../types/projectContent/projectImage';
import { createImage, createText, createTitleImage } from '../../../utils/projectconstructor';
import { Keywords } from '../../../types/keywords/keywords';
import { ProjectContentType } from '../../../types/projectContent/projectContentType';
import { Technologies } from 'src/types/keywords/technologies';

import logo from './assets/lucernae-turici-2/logo.webp?responsive&lossless';
import logoCard from './assets/lucernae-turici-2/logo.webp?responsive&lossless&card';

import hero from './assets/lucernae-turici-2/hero.webp?responsive&hero';
import star from './assets/lucernae-turici-2/star.webp?responsive';
import cylinder from './assets/lucernae-turici-2/cylinder.webp?responsive';
import hex from './assets/lucernae-turici-2/hex.webp?responsive';
import triangle from './assets/lucernae-turici-2/triangle.webp?responsive';
import twist from './assets/lucernae-turici-2/twist.webp?responsive';
import width from './assets/lucernae-turici-2/width.webp?responsive';
import smooth from './assets/lucernae-turici-2/smooth.webp?responsive';
import wireframe from './assets/lucernae-turici-2/wireframe.webp?responsive';
import plain from './assets/lucernae-turici-2/plain.webp?responsive';
import ribs from './assets/lucernae-turici-2/ribs.webp?responsive';
import waves from './assets/lucernae-turici-2/waves.webp?responsive';
import dimples from './assets/lucernae-turici-2/dimples.webp?responsive';
import explore from './assets/lucernae-turici-2/explore.webp?responsive';
import floorPlan from './assets/lucernae-turici-2/floor-plan.webp?responsive';
import shade from './assets/lucernae-turici-2/shade.webp?responsive';
import phone from './assets/lucernae-turici-2/phone.webp?responsive';

const id = '2026-12';

const APP = 'https://jonasward.github.io/lucernae-turici/';

// the whole lamp lives in ?lamp=, the camera and the open panel are not part of it
const LAMP = {
  hero: 'BXQWWW8whglCkYdCAAUZQsljkAKYWgpQo',
  star: 'BW8eee9aAVRGEsZGQyEBgoyAKUKA',
  cylinder: 'BSePPPhQeIxGFGshkIABRkAUoU',
  hex: 'BXQaaa8wpAlCjIVCAAUZAFKFA',
  triangle: 'BW8aaa8iRClCjIVCAAUZAFKFA',
  twist: 'BXQYYY9aAVRGEsZHg6EAAoyFMRgUoU',
  width: 'BXQYYY9aAVRGEsZHg6EAAoyhhGF4AApQo',
  smooth: 'BXQYYY9aAVRGEsZHg6EAAoyhhGF4AUxGCihQ',
  plain: 'BU8aabCg8RiMKNZDIQACjKFkYVAAJSiKUKA',
  ribs: 'BU8aabCg8RiMKNZDIQACjKFkYVAARSiKpUoU',
  waves: 'BU8aabCg8RiMKNZDIQACjKFkYVAAZSiEhapQo',
  dimples: 'BU8aabCg8RiMKNZDIQACjKFkYVAAhSiFmWpQo',
  explore: 'BAA1IyMjIyALuDIyMg'
};

const view = (picture: ResponsivePicture, caption: string, lamp: keyof typeof LAMP) => ({
  ...createImage(picture, caption),
  link: { href: `${APP}?lamp=${LAMP[lamp]}`, title: 'Open this lamp in the configurator' }
});

// the svg-sdf settings the logo was rendered with, packed with densing; the svg itself is not part of the link
const logoSettings =
  'https://jonasward.github.io/svg-sdf/?s=J_AoAnMALuABg9PHqIACs6VX0b5vR-jo9P8gAHBYQPqwejv6OK2eh0xQgB_4q4-ka36IAHVqgeZZD1--AChYcPEzKqJwcAAePDZcZwr___-ldonEA1c';

const metaData: ProjectMetaData = {
  id,
  webstring: 'lucernae-turici-2',
  name: 'Lucernae Turici',
  projectType: ProjectCategory.Software,
  description: 'Building volumes and shades for 3D printed lamps',
  keyImage: logoCard,
  projectContext: ProjectContext.Personal,
  projectPartnerContext: ProjectPartnerContext.Solo,
  keywords: [
    Keywords.Frontend,
    Keywords.ThreeDPrinting,
    Keywords.Lamps,
    Keywords.Geometry,
    Keywords.Architecture,
    Technologies.TypeScript,
    Technologies.ReactThreeFiber,
    Technologies.Densing
  ]
};

export const lucernaeTurici2: ProjectData = {
  id,
  metaData,
  projectImage: createTitleImage(hero, metaData.name, 'black-on-white'),
  projectContent: [
    createText(
      2,
      [
        'Lucernae Turici',
        'A lamp drawn as a building: a floor plan, a number of storeys and arches in the walls. The geometry itself is rather simple, every cell is an extruded prism that gets hollowed out. The complex part is the topology, namely which cells share a wall and which walls end up on the outside, as the whole has to stay one closed volume that can be 3D printed.'
      ],
      'Second iteration of the Home Lamp Configurator, which started as an entry for the AEC Hackathon 2024 in Zürich. The geometry was rewritten, BabylonJS made place for React Three Fiber and the lamps can now get a shade. Links from the first version still work.',
      'Entire state stored in the url, packed with densing! Lamp and shade are exported separately as STL, and with a phone the lamp can be placed on your own table in AR. Though not everything that can be configured is a good idea to print, the app warns when a lamp gets too large for most printers or when its walls get too thin.'
    ),
    {
      type: ProjectContentType.ExternalLinkList,
      links: [
        {
          type: ProjectContentType.ExternalLink,
          href: APP,
          alternativeName: 'GitHub Pages Deployment'
        },
        {
          type: ProjectContentType.ExternalLink,
          href: 'https://github.com/JonasWard/lucernae-turici',
          alternativeName: 'github'
        },
        {
          type: ProjectContentType.ExternalLink,
          href: '#/project/lamp-configurator/',
          alternativeName: 'Home Lamp Configurator'
        },
        {
          type: ProjectContentType.ExternalLink,
          href: '#/project/densing/',
          alternativeName: 'Densing'
        },
        {
          type: ProjectContentType.ExternalLink,
          href: '#/project/sdf-svg/',
          alternativeName: 'SVG SDF'
        }
      ]
    },
    {
      ...createImage(logo, 'Logo rendered with SVG SDF © J.W.'),
      link: { href: logoSettings, title: 'Open these settings in the playground' }
    },
    createText(1, [
      'Building Volume',
      'The cells of the floor plan are repeated on every storey. In a grid only the ones close to the facade are kept, which leaves a courtyard for the light.'
    ]),
    {
      type: ProjectContentType.ImageGrid,
      images: [
        view(star, 'Star', 'star'),
        view(cylinder, 'Cylinder', 'cylinder'),
        view(hex, 'Hexagon grid', 'hex'),
        view(triangle, 'Triangle grid', 'triangle')
      ]
    },
    createText(1, [
      'Width, Twist and Smoothing',
      'These deform the building, but which cells and openings connect stays the same. All four are the same plan with the same eight storeys.'
    ]),
    {
      type: ProjectContentType.ImageGrid,
      images: [
        view(twist, 'Twist', 'twist'),
        view(width, 'Width', 'width'),
        view(smooth, 'Both, with a smooth outline', 'smooth'),
        view(wireframe, 'Wireframe', 'smooth')
      ]
    },
    createText(1, [
      'Shade',
      'A second skin that follows the outline of the building at a distance, between 0.4 and 3 mm thick. It stands on the base and is printed on its own.'
    ]),
    {
      type: ProjectContentType.ImageGrid,
      images: [
        view(plain, 'Plain', 'plain'),
        view(ribs, 'Ribs', 'ribs'),
        view(waves, 'Spiral waves', 'waves'),
        view(dimples, 'Bumps', 'dimples')
      ]
    },
    createText(1, [
      'Configurator',
      'Either explore a loop of lamps with a single slider, or edit every value by hand.'
    ]),
    {
      type: ProjectContentType.ImageGrid,
      images: [
        view(explore, 'Explore', 'explore'),
        view(floorPlan, 'Floor plan by hand', 'hero'),
        view(shade, 'Shade by hand', 'waves'),
        view(phone, 'On a phone', 'explore')
      ]
    }
  ]
};
