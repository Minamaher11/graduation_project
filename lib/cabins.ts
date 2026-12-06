export type Cabin = {
  id: string
  title: string
  image: string
  alt: string
}

export const cabins: Cabin[] = [
  {
    id: 'standard',
    title: 'Standard',
    image: '/images/Standerd.jpeg',
    alt: 'Standard Cabin with twin beds, navy accent pillows, and a warm wood headboard',
  },
  {
    id: 'deluxe-cabin',
    title: 'Deluxe Cabin',
    image: '/images/Deluxe.jpeg',
    alt: 'Deluxe Cabin with a double bed, navy throw, and a river view at dusk',
  },
  {
    id: 'balcony-cabin',
    title: 'Balcony Cabin',
    image: '/images/Balacony.jpeg',
    alt: 'Balcony Cabin with a queen bed and sliding glass doors opening to a private river-view balcony',
  },
  {
    id: 'family-cabin',
    title: 'Family Cabin',
    image: '/images/Family.jpeg',
    alt: 'Spacious Family Cabin with a king bed, separate sleeping area, and panoramic river windows',
  },
  {
    id: 'luxury-suite',
    title: 'Luxury Suite',
    image: '/images/Luxury.jpeg',
    alt: 'Luxury Suite with a king bed, navy runner, lounge seating, and a window overlooking the Nile at sunset',
  },
  {
    id: 'underwater-suite',
    title: 'Underwater Suite',
    image: '/images/Underwater.jpeg',
    alt: 'Underwater Suite featuring floor-to-ceiling submerged viewing windows and a plush king bed',
  },
]