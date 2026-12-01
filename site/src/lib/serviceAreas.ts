export type ServiceArea = {
  slug: string;
  city: string;
  county: string;
  region: string;
  jobCities: string[];
};

export const serviceAreas: ServiceArea[] = [
  {slug: 'san-francisco', city: 'San Francisco', county: 'San Francisco County', region: 'San Francisco', jobCities: ['San Francisco']},
  {slug: 'danville', city: 'Danville', county: 'Contra Costa County', region: 'the East Bay', jobCities: ['Danville', 'Danville/Blackhawk']},
  {slug: 'walnut-creek', city: 'Walnut Creek', county: 'Contra Costa County', region: 'the East Bay', jobCities: ['Walnut Creek']},
  {slug: 'palo-alto', city: 'Palo Alto', county: 'Santa Clara County', region: 'the Peninsula', jobCities: ['Palo Alto']},
  {slug: 'san-ramon', city: 'San Ramon', county: 'Contra Costa County', region: 'the East Bay', jobCities: ['San Ramon']},
  {slug: 'san-carlos', city: 'San Carlos', county: 'San Mateo County', region: 'the Peninsula', jobCities: ['San Carlos']},
  {slug: 'san-mateo', city: 'San Mateo', county: 'San Mateo County', region: 'the Peninsula', jobCities: ['San Mateo']},
  {slug: 'fremont', city: 'Fremont', county: 'Alameda County', region: 'the East Bay', jobCities: ['Fremont']},
  {slug: 'belmont', city: 'Belmont', county: 'San Mateo County', region: 'the Peninsula', jobCities: ['Belmont']},
  {slug: 'burlingame', city: 'Burlingame', county: 'San Mateo County', region: 'the Peninsula', jobCities: ['Burlingame']},
  {slug: 'daly-city', city: 'Daly City', county: 'San Mateo County', region: 'the Peninsula', jobCities: ['Daly City']},
  {slug: 'foster-city', city: 'Foster City', county: 'San Mateo County', region: 'the Peninsula', jobCities: ['Foster City']},
  {slug: 'hillsborough', city: 'Hillsborough', county: 'San Mateo County', region: 'the Peninsula', jobCities: ['Hillsborough']},
  {slug: 'redwood-city', city: 'Redwood City', county: 'San Mateo County', region: 'the Peninsula', jobCities: ['Redwood City']},
  {slug: 'redwood-shores', city: 'Redwood Shores', county: 'San Mateo County', region: 'the Peninsula', jobCities: ['Redwood Shores']},
  {slug: 'san-bruno', city: 'San Bruno', county: 'San Mateo County', region: 'the Peninsula', jobCities: ['San Bruno']},
  {slug: 'concord', city: 'Concord', county: 'Contra Costa County', region: 'the East Bay', jobCities: ['Concord']},
  {slug: 'castro-valley', city: 'Castro Valley', county: 'Alameda County', region: 'the East Bay', jobCities: ['Castro Valley']},
  {slug: 'dublin', city: 'Dublin', county: 'Alameda County', region: 'the East Bay', jobCities: ['Dublin']},
  {slug: 'livermore', city: 'Livermore', county: 'Alameda County', region: 'the East Bay', jobCities: ['Livermore']},
  {slug: 'los-altos-hills', city: 'Los Altos Hills', county: 'Santa Clara County', region: 'the South Bay', jobCities: ['Los Altos Hills']},
  {slug: 'san-jose', city: 'San Jose', county: 'Santa Clara County', region: 'the South Bay', jobCities: ['San Jose']},
  {slug: 'sunnyvale', city: 'Sunnyvale', county: 'Santa Clara County', region: 'the South Bay', jobCities: ['Sunnyvale']},
  {slug: 'union-city', city: 'Union City', county: 'Alameda County', region: 'the East Bay', jobCities: ['Union City']},
];

export const serviceAreaByCity = new Map(serviceAreas.map((area) => [area.city, area]));
