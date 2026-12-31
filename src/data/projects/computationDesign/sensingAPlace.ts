import { ProjectPartnerContext } from '../../../types/keywords/projectPartnerContext';
import { ProjectContext } from '../../../types/keywords/projectContext';
import { ProjectMetaData } from '../../../types/projectContent/projectMetaData';
import { ProjectCategory } from '../../../types/keywords/categoryTypes';
import { ProjectData } from '../../../types/projectContent/projectData';
import { createImage, createText, createTitleImage } from '../../../utils/projectconstructor';
import { Keywords } from '../../../types/keywords/keywords';
import { ProjectContentType } from '../../../types/projectContent/projectContentType';
import { Technologies } from 'src/types/keywords/technologies';

import logo from './assets/sensing-a-place/logo.webp?responsive&lossless';
import logoCard from './assets/sensing-a-place/logo.webp?responsive&lossless&card';

import hero from './assets/sensing-a-place/hero.webp?responsive&hero';
import wall from './assets/sensing-a-place/wall.webp?responsive';
import column from './assets/sensing-a-place/column.webp?responsive';
import growth from './assets/sensing-a-place/growth.webp?responsive';
import blob from './assets/sensing-a-place/blob.webp?responsive';
import tree from './assets/sensing-a-place/tree.webp?responsive';
import reef from './assets/sensing-a-place/reef.webp?responsive';
import voxels from './assets/sensing-a-place/voxels.webp?responsive';
import phone from './assets/sensing-a-place/phone.webp?responsive';

const id = '2022-03';

const APP = 'https://jonasward.github.io/babsrects/';

// the svg-sdf settings the logo was rendered with, packed with densing; the svg itself is not part of the link
const logoSettings =
  'https://jonasward.github.io/svg-sdf/?s=J_AegnMALuABg9PHqIACs6VX0b5vR-jo9P8gAHBYQPqwejv6OK2eh0xQgAiKS4-m7p4glnV-hkyZDzI8AChYcPEzKqJwcAAedmJEZwr___-8ClGhPBU';

const metaData: ProjectMetaData = {
  id,
  webstring: 'sensing-a-place',
  name: 'Sensing a Place',
  projectType: ProjectCategory.Design,
  description: 'Topology and geometry studies for clay printing',
  keyImage: logoCard,
  projectContext: ProjectContext.Professional,
  projectPartnerContext: ProjectPartnerContext.Team,
  keywords: [
    Keywords.ThreeDPrinting,
    Keywords.DigitalFabrication,
    Keywords.Geometry,
    Keywords.Shaders,
    Keywords.Frontend,
    Technologies.ClayPrinting,
    Technologies.GCode,
    Technologies.BabylonJS,
    Technologies.TypeScript,
    Technologies.React
  ],
  projectPartners: ['Joana Schmitz', 'Leon Kilbert']
};

export const sensingAPlace: ProjectData = {
  id,
  metaData,
  projectImage: createTitleImage(hero, metaData.name),
  projectContent: [
    createText(
      2,
      [
        'Hearing, Feeling, Seeing',
        'What does a place look like when its light and its noise get to decide on the shape? In the summer of 2022 we 3D printed clay in-situ, using the material of the site itself, together with the Berlin based artists Joana Schmitz and Leon Kilbert and funded by a European Horizon 2020 grant. This tool holds the topology and geometry studies that were made to give shape to those prints.'
      ],
      'Light, noise, temperature and humidity were logged over a couple of days in July. In the wall the light pushes one side out and the noise the other, in the column every corner follows one of the four readings. Both are drawn as a single continuous line.',
      [
        'Growing Shapes',
        'Besides the readings there is a whole bunch of other generators: differential growth, half-edge voxel cells, a reef profile deformed by shaders. The blob and the tree were only added in 2026, when the old code got a proper interface. The blob grows as a mesh and is sliced afterwards. Though it has quite some overhangs, so it needs support or a material that can take them.'
      ],
      'Everything runs in the browser with BabylonJS and exports to STL, GLB, USDZ or straight to G-code. On a phone the shapes can be placed in AR, at real size!'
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
          href: 'https://github.com/JonasWard/babsrects',
          alternativeName: 'github'
        },
        {
          type: ProjectContentType.ExternalLink,
          href: 'https://www.youtube.com/watch?v=tIDVZ1KbwcA',
          alternativeName: 'Video'
        },
        {
          type: ProjectContentType.ExternalLink,
          href: '#/project/coral-bricks/',
          alternativeName: 'rrreefs'
        }
      ]
    },
    {
      ...createImage(logo, 'Logo rendered with SVG SDF © J.W.'),
      link: { href: logoSettings, title: 'Open these settings in the playground' }
    },
    {
      type: ProjectContentType.ImageGrid,
      images: [
        createImage(wall, 'Light & sound wall'),
        createImage(column, 'Four-corner column'),
        createImage(growth, 'Differential growth'),
        createImage(blob, 'Growing blob, sliced'),
        createImage(tree, 'Tree growing towards three lights'),
        createImage(reef, 'Reef profile with gyroid ripples')
      ]
    },
    {
      type: ProjectContentType.ImageGrid,
      images: [createImage(voxels, 'Voxel cells'), createImage(phone, 'On a phone')]
    }
  ]
};
