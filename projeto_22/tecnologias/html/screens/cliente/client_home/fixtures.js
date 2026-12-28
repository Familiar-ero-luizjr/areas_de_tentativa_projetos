const maxRadius = 4178;
const legalAreas = ['Cível', 'Trabalhista', 'Família', 'Criminal', 'Consumidor', 'Previdenciário', 'Tributário', 'Empresarial', 'Imobiliário', 'Bancário', 'Trânsito', 'Direito Intelectual'];
const center = { lat: -23.55, lon: -46.63 };
const professionals = [
  { id: 'demo-1', name: 'Profissional simulado A', initials: 'PA', online: true, areas: ['Cível', 'Família'], types: ['Consultoria', 'Contato prioritário'], lat: -23.524, lon: -46.657 },
  { id: 'demo-2', name: 'Profissional simulado B', initials: 'PB', online: false, areas: ['Trabalhista'], types: ['Consultoria'], lat: -23.586, lon: -46.588 },
  { id: 'demo-3', name: 'Profissional simulado C', initials: 'PC', online: true, areas: ['Consumidor'], types: ['Contato prioritário'], lat: -23.477, lon: -46.735 }
];

export {maxRadius,legalAreas,center,professionals};
