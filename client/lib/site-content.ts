import {
  Car,
  Globe,
  HardHat,
  KeyRound,
  Smartphone,
  Truck,
  Warehouse,
  Wrench,
  type LucideIcon,
} from 'lucide-react'

export const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Vision and Mission', href: '#vision' },
  { label: 'Services', href: '#services' },
  { label: 'Track Record', href: '#track-record' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Contact', href: '#contact' },
]

export const company = {
  name: 'Gorilla Motors Ltd.',
  brand: 'Gorilla Motors',
  establishedYear: 2010,
  location: 'Gahanga, Rwanda',
  website: 'https://www.gorillamotorsltd.rw',
  websiteLabel: 'www.gorillamotorsltd.rw',
}

export const overview = [
  'Gorilla Motors Ltd. is a Rwandan automotive and logistics company established in 2010.',
  'We operate in vehicle sales, importation, rental, garage services, transport, trade, and construction-machinery rental.',
]

export const timeline = [
  { year: '2010', text: 'Founded in Gikondo, opposite the former RWANDEX.' },
  { year: '2014', text: 'Opened a South Sudan branch in November 2014.' },
  { year: '2018', text: 'Moved headquarters to a new showroom in Gahanga.' },
]

export const vision = {
  statement: 'To become a leading automotive-industry company through:',
  values: [
    'Customer satisfaction',
    'Innovation',
    'Trust',
    'Community responsibility',
    'Environmental responsibility',
  ],
}

export const mission =
  'To provide exceptional automotive services and guidance throughout the entire vehicle-buying and ownership journey.'

export const businessAreas: { label: string; icon: LucideIcon }[] = [
  { label: 'Vehicle importation and sales', icon: Car },
  { label: 'Car rental', icon: KeyRound },
  { label: 'Vehicle maintenance and mechanical repairs', icon: Wrench },
  { label: 'Commercial and private transport', icon: Truck },
  { label: 'Import/export and general trade', icon: Globe },
  { label: 'Construction-machinery rental', icon: HardHat },
  { label: 'Private bond and logistics services', icon: Warehouse },
  { label: 'Wholesale electronics distribution', icon: Smartphone },
]

export type Project = {
  period?: string
  title: string
  detail: string
}

export const projects: Project[] = [
  {
    period: '2011 to 2016',
    title: 'More than 375 Great Wall vehicles sold',
    detail: 'Sold to government officials and public institutions.',
  },
  {
    period: '2014 to 2017',
    title: 'Approximately 2.8 million iTel phones supplied',
    detail: 'Supplied in South Sudan.',
  },
  {
    period: 'Five years',
    title: 'Commercial trucking operations',
    detail: 'Operated trucks for commercial transport.',
  },
  {
    title: 'More than 20,000 machinery operating hours',
    detail: 'Completed across major construction and renovation projects.',
  },
  {
    title: 'Bugesera Airport',
    detail: 'Participated in work connected to the airport.',
  },
  {
    title: 'Trusted partnerships',
    detail:
      'Worked with the Rwandan government and major construction, logistics, financial, and telecommunications organizations.',
  },
]

export const partners = [
  { name: 'Government of Rwanda', logo: '/partners/rwandan-government.png' },
  { name: 'Crystal Ventures', logo: '/partners/crystal-ventures.png' },
  { name: 'Land Rover', logo: '/partners/land-rover.png' },
  { name: 'Maersk', logo: '/partners/maersk.png' },
  { name: 'CIMERWA', logo: '/partners/cimerwa.png' },
  { name: 'Equity Bank', logo: '/partners/equity-bank.png' },
  { name: 'Master Steel', logo: '/partners/master-steel.png' },
  { name: 'Ratego Freight', logo: '/partners/ratego-freight.png' },
  { name: 'BK Group', logo: '/partners/bk-group.png' },
  { name: 'GWM', logo: '/partners/gwm.png' },
  { name: 'iTel', logo: '/partners/itel.png' },
  { name: 'Gorilla Logistics', logo: '/partners/gorilla-logistics.png' },
  { name: 'Simba Logistics', logo: '/partners/simba-logistics.png' },
  { name: 'General Petroleum', logo: '/partners/general-petroleum.png' },
  { name: 'Ghassan Aboud Group', logo: '/partners/ghassan-aboud-group.png' },
  {
    name: 'University of Global Health Equity',
    logo: '/partners/university-global-health-equity.png',
  },
]

export const leadership = [
  { role: 'Chairman', name: 'Mudaheranwa Yusufu' },
  { role: 'Managing Director', name: 'Musemakweri Shadadi' },
]

export const managementTeams =
  'Management also includes finance, human resources, marketing, technical, sales, logistics, accounting, and mechanical teams.'

export const ownership = [
  { name: 'Mudaheranwa Yusufu', share: 82 },
  { name: 'Mukabalisa Madina', share: 12 },
  { name: 'Musemakweri Shadadi', share: 3 },
  { name: 'Uwamahoro Chadia', share: 3 },
]

export const environmentCommitment =
  'The company operates with consideration for environmental protection and sustainability. It emphasizes clean operations and responsible use of resources.'

export const contact = {
  address: 'Gahanga, next to Merez Gas Station',
  phones: ['+250 788 300 228', '+250 788 319 264'],
  email: 'info@gorillamotorsltd.rw',
}
