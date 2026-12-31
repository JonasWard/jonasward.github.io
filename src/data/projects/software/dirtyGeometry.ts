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

import logo from './assets/dirty-geometry/logo.webp?responsive&lossless';
import logoCard from './assets/dirty-geometry/logo.webp?responsive&lossless&card';

import hero from './assets/dirty-geometry/hero.webp?responsive&hero';
import plate from './assets/dirty-geometry/plate.webp?responsive';
import gear from './assets/dirty-geometry/gear.webp?responsive';
import ring from './assets/dirty-geometry/ring.webp?responsive';
import cells from './assets/dirty-geometry/cells.webp?responsive';
import sketches from './assets/dirty-geometry/sketches.webp?responsive';
import minkowski from './assets/dirty-geometry/minkowski.webp?responsive';
import cuts from './assets/dirty-geometry/cuts.webp?responsive';
import halfEdge from './assets/dirty-geometry/half-edge.webp?responsive';
import phone from './assets/dirty-geometry/phone.webp?responsive';

const id = '2026-12';

const APP = 'https://dirty-geometry.onrender.com/';

// `<definition>` opens the node view, `<definition>/<input values>` the View tab; the part before the ~ is the schema version
const STATE = {
  wave:
    'AC~OAAAIREQTp6Rs7UCJNAABgke0E5xxKwAEJSSNJMhKSWpJkJSTdJMhKSgpJkWAAZJuJLRJuA0fVgDjJ44wIAAAADRR916nNgDIIAA',
  plate:
    'AC~CgAAwLqiNoZgUlLANBhOn_s4KSZAGlPo_idIFJDIC2ZvIj0FJDICNqb5UFJA8CR7PYoFJAyEDPRxliWqgDBDAGEGAMMMBpT6P4nSBR9YIAQgiBGBHcdyAYDYAgGyBA0p9H8TpApAqiUEEEIIgGgTuABhKSZJAncEDCUAASSBO4QGEoAAgAECdwwMJSTAAIEx2g-MBAwCAYYBAAMAgCCgAICY7gfGAgYBAAMAgCGAQCBQAEBMd4PjAQMAgCGAQCDAIBgoACAmPAHxgIGAQCDAIBhgEAAUABA-rXfdW3xBAxYAEBASa8ICLAgKEBZrwgKsCAwQGmvCAywIDhAea8IDrAgIBcQnMDtnqv1WAAIQIMAAQMEwIABgQADBQAIGCYEHIAAAAYEAAwUACBgmBByAAAAGBByAAQAGCgAQMEwIABgQcgAEABgoAEwMQB91Ag-jrfBbM3OPtkDggQABQI13BjcADgOA4DioQ9ECQAAqEPRAkAAahD0QJAAKoQ9ECQADqEPRAkABASHXdYYAHM8IETwgU/AgASwyAyDIDwMg',
  gear:
    'AC~ecAAgNKfR_E6QKSKA0GE6f-zgpIMC6ojaGYFJBQRtTjgApIMCC5vi52gwXVEbQzAoLkahzUwUHt9AD1LIcCJXsgBEpJ9EOxABASfUSghh2CAk-pyNQIgCguRqHNTAAOAAAAAQRweRqhAqiUk-iSfQAAAI2psog9V-uwAJCAIwDBQAECgQAAiT6BgGCgAIFAgABEoKjAMFAAQKBAACJRCGAYKAAgUCAAESjeMAwUABAoEAAIlJwYBgoACBQIAARKZIwDBQAECgQAAiU9hgGCgAIFAgABEqR4GIA-6gQfR1vgjqnSPz1X6hAJiiUk-iSfQAA2BiAPuoEH0db4I13BjcADioQ9EAwAAqEPRAMAAQ/AcAFAwUM',
  ring:
    'AC~EcDAoNI0gcVUYISMAaU-j-J0gUkUBp5AKCHRBSQwEiO5uIGSQHA5WeICJUDBo_Q0CHvQBkggRQQYv2JYLcMAZwIC5aqjgEhDJNEpJUkoOAhCIwAADoIQiMAAQ5HBCERgAEHQICThIKHQIA7DQEQNFH0J0PxguIdrewDAGSCAcrPEBAwwuBACIEQm6xvHHyeEFxDtb2AYBLwQAICQ67rAHTAAABIVgAGAAQAEAAwfVrvurb4slUEAAR72dPY6eCHToI6EAIEABALSVt6L8EHjoQC/CcDGBQYgPA',
  cells:
    'AC~CYAAINKfR_E6QKSIEEcHkapANgCBpT6P4nSBSBVEoIJJBCAUBghAMAgIkgoAAAYQQDAICAAAKAAAR9fF_Z6r9NgACEADAABBAHAxAH3UCD6Ot8EbU5QOeq_XYABBAAIA4GIA-6gQfR1vgjXcGNwCeQ9EAgAA'
};

const definition = (picture: ResponsivePicture, caption: string, state: keyof typeof STATE) => ({
  ...createImage(picture, caption),
  link: { href: `${APP}lab/vec2/playground/#/${STATE[state]}`, title: 'Open this definition in the playground' }
});

const demo = (picture: ResponsivePicture, caption: string, path: string) => ({
  ...createImage(picture, caption),
  link: { href: `${APP}${path}`, title: 'Open on the Dirty Geometry site' }
});

const metaData: ProjectMetaData = {
  id,
  webstring: 'dirty-geometry',
  name: 'Dirty Geometry',
  projectType: ProjectCategory.Software,
  description: '2D geometry libraries and a playground in the url',
  keyImage: logoCard,
  projectContext: ProjectContext.Personal,
  projectPartnerContext: ProjectPartnerContext.Solo,
  keywords: [
    Keywords.Frontend,
    Keywords.Geometry,
    Technologies.TypeScript,
    Technologies.ReactThreeFiber,
    Technologies.NextJS,
    Technologies.Densing,
    Technologies.AI
  ]
};

export const dirtyGeometry: ProjectData = {
  id,
  metaData,
  projectImage: createTitleImage(hero, metaData.name, 'black-on-white'),
  projectContent: [
    createText(
      2,
      [
        'Dirty Geometry',
        'A shape can be a list of coordinates, a sequence of operations or a short definition that rebuilds it. Each of them is good at something else, and going from one to the other tends to lose something along the way. Dirty Geometry is me messing about with exactly that.'
      ],
      'What falls out of it are a few small typescript libraries. The main one - vec2 - starts from a single vector and works its way up to booleans, cuts and Minkowski sums. Arcs are stored as a chord and a bulge rather than as a row of points, so a rounded corner actually stays an arc.',
      'Though geometry bugs are rather hard to spot in a list of numbers. Therefore every algorithm has a demo that draws its hard cases, like collinear points, shapes that only just touch and cuts that do not separate anything.'
    ),
    {
      type: ProjectContentType.ExternalLinkList,
      links: [
        { type: ProjectContentType.ExternalLink, href: APP, alternativeName: 'Render Deployment' },
        {
          type: ProjectContentType.ExternalLink,
          href: 'https://github.com/JonasWard/dirty-geometry',
          alternativeName: 'github'
        },
        {
          type: ProjectContentType.ExternalLink,
          href: 'https://www.npmjs.com/package/@dirty-geometry/vec2',
          alternativeName: 'npm'
        },
        { type: ProjectContentType.ExternalLink, href: '#/project/densing/', alternativeName: 'Densing' },
        {
          type: ProjectContentType.ExternalLink,
          href: '#/project/state-to-function-2/',
          alternativeName: 'State to Function λ'
        }
      ]
    },
    demo(logo, 'Logo triangulated and offset with vec2 © J.W.', ''),
    createText(
      2,
      [
        'Playground',
        'State to Function λ stores simple math in a url, the playground does the same for geometry. Inputs, functions and operations are wired together as nodes, or typed as cells, code or JSON. The View tab only keeps the sliders and the result.'
      ],
      'Entire definition stored in the url, packed with densing! The gear below takes 364 characters. A shape can also be described in words, a language model then writes the definition, though the free ones only take a few requests per minute. The graph library, for path search and half-edge meshes, only has demos and isn\'t part of the playground.'
    ),
    {
      type: ProjectContentType.ImageGrid,
      images: [
        definition(plate, 'Mounting plate', 'plate'),
        definition(gear, 'Gear', 'gear'),
        definition(ring, 'Wobbly ring from seeded noise', 'ring'),
        definition(cells, 'Lens and union of two discs, as cells', 'cells')
      ]
    },
    {
      type: ProjectContentType.ImageGrid,
      images: [
        demo(sketches, 'Sketches computed when the site is built', ''),
        demo(minkowski, 'Minkowski sum in four steps', 'lab/vec2/convex-decomposition2/'),
        demo(cuts, 'Cuts along lines and curves', 'lab/vec2/cut2/'),
        demo(halfEdge, 'Half-edge meshes', 'lab/graph/half-edge/')
      ]
    },
    {
      type: ProjectContentType.ImageGrid,
      images: [definition(hero, 'Wavy path and its offset, as nodes', 'wave'), definition(phone, 'On a phone', 'gear')]
    }
  ]
};
