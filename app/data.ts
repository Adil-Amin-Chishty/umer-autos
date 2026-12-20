export const business = {
  name: 'Umer Autos',
  phone: '+92 331 6596742',
  call: 'tel:+923316596742',
  address: '[Add Umer Autos Workshop Address]',
  mapsUrl: '',
  openingHours: '',
  serviceArea: '',
  website: '',
};

export function whatsapp(message = 'Assalamualaikum, I would like to inquire about motorcycle service at Umer Autos.') {
  return 'https://wa.me/923316596742?text=' + encodeURIComponent(message);
}

export const services = [
  ['General Motorcycle Repair', 'Mechanical troubleshooting and repair for common motorcycle issues.', 'Wrench'],
  ['Honda CD 70 Service', 'Maintenance and mechanical service for your Honda CD 70.', 'Bike'],
  ['Honda CG 125 Service', 'Maintenance, tuning and repair for your Honda CG 125.', 'Bike'],
  ['Engine & Performance', 'Engine inspection, tuning and mechanical troubleshooting.', 'Cog'],
  ['Oil Change & Routine Maintenance', 'Regular maintenance to keep your motorcycle running smoothly.', 'Droplet'],
  ['Brake & Clutch Service', 'Inspection, adjustment and repair of braking and clutch components.', 'Disc'],
  ['Tuning & Adjustment', 'Motorcycle tuning and adjustments for smoother everyday riding.', 'Sliders'],
  ['Electrical Troubleshooting', 'Basic motorcycle electrical diagnosis and troubleshooting.', 'Zap'],
  ['Chain & Drive Maintenance', 'Chain inspection, adjustment and maintenance.', 'Link'],
  ['Motorcycle Inspection', 'General inspection to identify potential mechanical problems.', 'Clipboard'],
];

export const problems = ['Bike not starting?', 'Engine making unusual noise?', 'Poor pickup?', 'Excessive fuel consumption?', 'Clutch problem?', 'Brake issue?', 'Chain noise?', 'Bike needs tuning?', 'Regular service due?', 'Electrical issue?'];
