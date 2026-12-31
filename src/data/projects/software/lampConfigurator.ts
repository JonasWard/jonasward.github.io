import { ProjectPartnerContext } from '../../../types/keywords/projectPartnerContext';
import { ProjectContext } from '../../../types/keywords/projectContext';
import { ProjectMetaData } from '../../../types/projectContent/projectMetaData';
import { ProjectCategory } from '../../../types/keywords/categoryTypes';
import { ProjectData } from '../../../types/projectContent/projectData';
import { createImage, createText, createTitleImage } from '../../../utils/projectconstructor';
import { Keywords } from '../../../types/keywords/keywords';
import { ProjectContentType } from '../../../types/projectContent/projectContentType';
import { Technologies } from 'src/types/keywords/technologies';

import projectImage from './assets/lamp-configurator/lucernae-turici.jpg?responsive&hero';
import lamp1 from './assets/lamp-configurator/lamp_1.jpg?responsive';
import lamp2 from './assets/lamp-configurator/lamp_2.jpg?responsive';
import lamp3 from './assets/lamp-configurator/lamp_3.jpg?responsive';

import group1 from './assets/lamp-configurator/group_1.jpg?responsive';
import group2 from './assets/lamp-configurator/group_2.jpg?responsive';
import group3 from './assets/lamp-configurator/group_3.jpg?responsive';
import group4 from './assets/lamp-configurator/group_4.jpg?responsive';

import form3 from './assets/lamp-configurator/form_3.jpg?responsive';
import form4 from './assets/lamp-configurator/form_4.jpg?responsive';
import form5 from './assets/lamp-configurator/form_5.jpg?responsive';
import form6 from './assets/lamp-configurator/form_6.jpg?responsive';
import form7 from './assets/lamp-configurator/form_7.jpg?responsive';
import form8 from './assets/lamp-configurator/form_8.jpg?responsive';
import form9 from './assets/lamp-configurator/form_9.jpg?responsive';
import form10 from './assets/lamp-configurator/form_10.jpg?responsive';
import form11 from './assets/lamp-configurator/form_11.jpg?responsive';
import form12 from './assets/lamp-configurator/form_12.jpg?responsive';
import form13 from './assets/lamp-configurator/form_13.jpg?responsive';
import form20 from './assets/lamp-configurator/form_20.jpg?responsive';
import form21 from './assets/lamp-configurator/form_21.jpg?responsive';
import form22 from './assets/lamp-configurator/form_22.jpg?responsive';

import print1 from './assets/lamp-configurator/print_1.jpg?responsive';
import print2 from './assets/lamp-configurator/print_2.jpg?responsive';
import print4 from './assets/lamp-configurator/print_4.jpg?responsive';
import print5 from './assets/lamp-configurator/print_5.jpg?responsive';

import config1 from './assets/lamp-configurator/config_1.png?responsive';
import config2 from './assets/lamp-configurator/config_2.png?responsive';
import config3 from './assets/lamp-configurator/config_3.png?responsive';
import config4 from './assets/lamp-configurator/config_4.png?responsive';
import config5 from './assets/lamp-configurator/config_5.jpg?responsive';
import config6 from './assets/lamp-configurator/config_6.png?responsive';
import config7 from './assets/lamp-configurator/config_7.png?responsive';
import config8 from './assets/lamp-configurator/config_8.png?responsive';
import config9 from './assets/lamp-configurator/config_9.png?responsive';
import config10 from './assets/lamp-configurator/config_10.png?responsive';
import config11 from './assets/lamp-configurator/config_11.png?responsive';
import config12 from './assets/lamp-configurator/config_12.png?responsive';

import data1 from './assets/lamp-configurator/data_1.png?responsive';
import data2 from './assets/lamp-configurator/data_2.png?responsive';

import viewa from './assets/lamp-configurator/view_a.png?responsive';
import viewb from './assets/lamp-configurator/view_b.png?responsive';
import viewc from './assets/lamp-configurator/view_c.png?responsive';

const id = '2024-03';

const metaData: ProjectMetaData = {
  id,
  webstring: 'lamp-configurator',
  name: 'Home Lamp Configurator',
  projectType: ProjectCategory.Software,
  description: 'POC and WIP lamp configurator',
  keyImage: undefined,
  projectContext: ProjectContext.Professional,
  projectPartnerContext: ProjectPartnerContext.Solo,
  keywords: [
    Keywords.ThreeDPrinting,
    Keywords.Product,
    Keywords.Lamps,
    Keywords.ThreeDPrinting,
    Technologies.BabylonJS,
    Technologies.Densing
  ],
  projectPartners: []
};

export const lampConfigurator: ProjectData = {
  id,
  metaData,
  projectImage: createTitleImage(projectImage, metaData.name, 'black-on-white'),
  projectContent: [
    createText(1, [
      'Lamp Configurator',
      'This project is the culmination of a whole bunch of preceding projects. A trajectory that started of with hand cut models had an intermediate stop at 2D CAD lasercut and 3D stl print files to reaching a first POC milestone in the beginning of 2024. A configurator for my life-long companion: Architectural Lamps.'
    ]),
    {
      type: ProjectContentType.ExternalLinkList,
      links: [
        {
          type: ProjectContentType.ExternalLink,
          href: 'https://jonasward.github.io/lucernae-turici/',
          alternativeName: 'GitHub Pages Deployment'
        },
        {
          type: ProjectContentType.ExternalLink,
          href: '#/project/lucernae-turici-2/',
          alternativeName: 'Lucernae Turici'
        }
      ]
    },
    {
      type: ProjectContentType.ImageGrid,
      images: [projectImage, lamp1, lamp2, lamp3].map((i) => createImage(i, '© J.W.'))
    },

    createText(1, [
      'Initial Geometry Experiments',
      'The lamp geometries consist of two main components: the architectural geometry and the shade. The architectural geometry is defined by three base parameters: the footprint, which includes the cell count and shape; the heights, which refer to the geometry of the cell grid; and the profile of the roof, which can vary from flat to elliptical, gothic arch, nested arch, and more. The shade, on the other hand, utilizes a signed distance field to achieve its design.'
    ]),
    {
      type: ProjectContentType.ImageGrid,
      images: [group1, group2].map((i) => createImage(i, '© J.W.'))
    },
    {
      type: ProjectContentType.ImageGrid,
      images: [form3, form4, form5, form6].map((i) => createImage(i, '© J.W.'))
    },
    createText(1, [
      'Post Processing',
      'As the process started to come along I decided to also try to see how far I could push the deformation of the geometries. Right now one can twist and scale the geoemtries along its z-axis'
    ]),
    {
      type: ProjectContentType.ImageGrid,
      images: [group3, group4].map((i) => createImage(i, '© J.W.'))
    },
    {
      type: ProjectContentType.ImageGrid,
      images: [form7, form8, form9, form10, form11, form12, form13, form20, form21, form22].map((i) =>
        createImage(i, '© J.W.')
      )
    },
    createText(1, [
      'Visualisation',
      'The whole geometry is rendered in the browser with the help of BabylonJS and a variable paramteric model (using my url-safe-bitpacking library).'
    ]),
    {
      type: ProjectContentType.ImageGrid,
      images: [
        config1,
        config2,
        config3,
        config4,
        config5,
        config6,
        config7,
        config8,
        config9,
        config10,
        config11,
        config12
      ].map((i) => createImage(i, '© J.W.'))
    },
    createText(
      1,
      'To be sure the geometries are geometrically sound, I heavily constrain the topology of the geometries. All the cells in the end ar extruded prismas which are hollowed out. This makes it so that it is virtually impossible to have geometric inconsistenties'
    ),

    {
      type: ProjectContentType.ImageGrid,
      images: [viewa, viewb, viewc].map((i) => createImage(i, '© J.W.'))
    },
    {
      type: ProjectContentType.ImageGrid,
      images: [print1, print2, print4, print5].map((i) => createImage(i, '© J.W.'))
    },
    {
      type: ProjectContentType.ImageGrid,
      images: [data1, data2].map((i) => createImage(i, '© J.W.'))
    }
  ]
};
