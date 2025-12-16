export type AreaRecord = {
  id: string
  shortName: string
  name: string
  country: 'UK' | 'Qatar'
  center: [number, number]
  avgRent: number
  avgCommuteMins: number
  friendlinessScore: number
  affordabilityScore: number
}

export const AreaSampleData: AreaRecord[] = [
  {
    id: 'stratford',
    shortName: 'Stratford',
    name: 'Stratford (East London)',
    country: 'UK',
    center: [51.541, 0.003],
    avgRent: 950,
    avgCommuteMins: 24,
    friendlinessScore: 78,
    affordabilityScore: 72,
  },
  {
    id: 'camden',
    shortName: 'Camden',
    name: 'Camden Town',
    country: 'UK',
    center: [51.541, -0.143],
    avgRent: 1200,
    avgCommuteMins: 18,
    friendlinessScore: 82,
    affordabilityScore: 58,
  },
  {
    id: 'wembley',
    shortName: 'Wembley',
    name: 'Wembley',
    country: 'UK',
    center: [51.556, -0.279],
    avgRent: 880,
    avgCommuteMins: 32,
    friendlinessScore: 74,
    affordabilityScore: 76,
  },
  {
    id: 'edgware-road',
    shortName: 'Edgware Rd',
    name: 'Edgware Road',
    country: 'UK',
    center: [51.519, -0.169],
    avgRent: 1150,
    avgCommuteMins: 20,
    friendlinessScore: 81,
    affordabilityScore: 54,
  },
  {
    id: 'west-bay',
    shortName: 'West Bay',
    name: 'West Bay (Doha)',
    country: 'Qatar',
    center: [25.327, 51.53],
    avgRent: 6500,
    avgCommuteMins: 18,
    friendlinessScore: 79,
    affordabilityScore: 52,
  },
  {
    id: 'education-city',
    shortName: 'Edu. City',
    name: 'Education City',
    country: 'Qatar',
    center: [25.319, 51.425],
    avgRent: 5200,
    avgCommuteMins: 10,
    friendlinessScore: 86,
    affordabilityScore: 63,
  },
  {
    id: 'al-sadd',
    shortName: 'Al Sadd',
    name: 'Al Sadd',
    country: 'Qatar',
    center: [25.280, 51.513],
    avgRent: 4800,
    avgCommuteMins: 17,
    friendlinessScore: 74,
    affordabilityScore: 70,
  },
]



