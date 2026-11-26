export const categories = [
  { id: 'all', label: 'All Photos' },
  { id: 'nature', label: 'Nature' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'urban', label: 'Urban' },
  { id: 'evidence', label: 'Evidence' },
]

const photoRecords = [
  ['photo-01', 'Mountain Landscape', 'nature', 'mountains.jpg', 'Scenic mountain landscape'],
  ['photo-02', 'Forest Path', 'nature', 'forest.jpg', 'A path surrounded by forest'],
  ['photo-03', 'Ocean Horizon', 'nature', 'ocean.jpg', 'Ocean landscape'],
  ['photo-04', 'Modern Structure', 'architecture', 'modern.jpg', 'Modern architectural structure'],
  ['photo-05', 'Architectural Lines', 'architecture', 'lines.jpg', 'Geometric architectural details'],
  ['photo-06', 'Building Perspective', 'architecture', 'building.jpg', 'Perspective of a building'],
  ['photo-07', 'City Streets', 'urban', 'street.jpg', 'Urban street scenery'],
  ['photo-08', 'City Skyline', 'urban', 'skyline.jpg', 'A city skyline'],
  ['photo-09', 'Urban Transport', 'urban', 'transport.jpg', 'Urban transportation scenery'],
  ['photo-10', 'Project Documentation', 'evidence', 'documentation.jpg', 'Illustrative project documents'],
  ['photo-11', 'Technical Workspace', 'evidence', 'workspace.jpg', 'Illustrative technical workspace'],
  ['photo-12', 'Research Materials', 'evidence', 'research.jpg', 'Illustrative research materials'],
]

export const photos = photoRecords.map(
  ([id, title, category, filename, alt]) => ({
    id,
    title,
    category,
    src: `/images/${filename.replace('.jpg', '-1000.webp')}`,
    thumbnail: `/images/${filename.replace('.jpg', '-400.webp')}`,
    mobileSrc: `/images/${filename.replace('.jpg', '-480.webp')}`,
    mobileLargeSrc: `/images/${filename.replace('.jpg', '-600.webp')}`,
    srcSet: [400, 480, 600, 800, 1000]
      .map(width => `/images/${filename.replace('.jpg', `-${width}.webp`)} ${width}w`)
      .join(', '),
    alt,
    description: `${title} from the FRAME collection.`,
  })
)




