export const serviceRegions = [
  {title: 'The Peninsula', county: 'San Mateo County', cities: ['Belmont', 'Brisbane', 'Burlingame', 'Daly City', 'East Palo Alto', 'Foster City', 'Half Moon Bay', 'Hillsborough', 'Menlo Park', 'Millbrae', 'Pacifica', 'Portola Valley', 'Redwood City', 'Redwood Shores', 'San Bruno', 'San Carlos', 'San Mateo', 'South San Francisco', 'Woodside']},
  {title: 'East Bay · Contra Costa', county: 'Contra Costa County', cities: ['Alamo', 'Antioch', 'Bay Point', 'Blackhawk', 'Brentwood', 'Clayton', 'Concord', 'Danville', 'Discovery Bay', 'El Cerrito', 'Hercules', 'Lafayette', 'Martinez', 'Moraga', 'Oakley', 'Orinda', 'Pinole', 'Pittsburg', 'Pleasant Hill', 'Richmond', 'San Ramon', 'Walnut Creek']},
  {title: 'East Bay · Alameda', county: 'Alameda County', cities: ['Alameda', 'Albany', 'Berkeley', 'Castro Valley', 'Dublin', 'Emeryville', 'Fremont', 'Hayward', 'Livermore', 'Newark', 'Oakland', 'Piedmont', 'Pleasanton', 'San Leandro', 'San Lorenzo', 'Union City']},
  {title: 'South Bay', county: 'Santa Clara County', cities: ['Campbell', 'Cupertino', 'Gilroy', 'Los Altos', 'Los Altos Hills', 'Los Gatos', 'Milpitas', 'Monte Sereno', 'Morgan Hill', 'Mountain View', 'Palo Alto', 'San Jose', 'San Martin', 'Santa Clara', 'Saratoga', 'Sunnyvale']},
  {title: 'San Francisco', county: 'San Francisco County', cities: ['San Francisco']},
];

// Preserve the existing combined label so older jobs remain editable.
export const jobCityOptions = [...new Set([...serviceRegions.flatMap(region => region.cities), 'Danville/Blackhawk'])].sort((a, b) => a.localeCompare(b));
