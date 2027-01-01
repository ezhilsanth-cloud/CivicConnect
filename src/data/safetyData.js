export const DEMO_ACCOUNT = {
  username: 'test',
  email: 'test@gmail.com',
  location: 'Kilinochchi, Sri Lanka',
};

export const INITIAL_ALERTS = [
  {
    id: 'alert-1',
    type: 'SAFETY ADVISORY',
    tone: 'warning',
    title: 'Stay alert in public places',
    message:
      'Keep valuables secure around busy market areas and report suspicious activity without confronting anyone.',
    time: 'Today · 09:30 · Demo',
    area: 'Kilinochchi town centre',
  },
  {
    id: 'alert-2',
    type: 'COMMUNITY UPDATE',
    tone: 'primary',
    title: 'Safer journeys after dark',
    message:
      'Use well-lit main roads in the evening and share your trip plan with a trusted contact.',
    time: 'Today · 08:15 · Demo',
    area: 'Station Road',
  },
  {
    id: 'alert-3',
    type: 'COMMUNITY REMINDER',
    tone: 'success',
    title: 'Speak up about harassment',
    message:
      'Move to a safe public place, contact someone you trust, and log the concern when you feel ready.',
    time: 'Yesterday · 18:00 · Demo',
    area: 'Town area',
  },
  {
    id: 'alert-4',
    type: 'LIGHTING ISSUE',
    tone: 'warning',
    title: 'Streetlight outage reported',
    message:
      'A lamp post near the bus stand walkway is not working. Take extra care while walking at night.',
    time: '15 min ago · Demo',
    area: 'Central Bus Stand',
  },
];

export const SAFETY_SERVICES = [
  {
    id: 'svc-1',
    name: 'Kilinochchi Police Station',
    category: 'Police Station',
    distance: '0.6 km',
    hours: 'Open 24/7',
    icon: 'shield-checkmark-outline',
    details: 'Safety concerns and in-person assistance (sample data).',
  },
  {
    id: 'svc-2',
    name: 'District General Hospital',
    category: 'Hospital',
    distance: '1.4 km',
    hours: 'Emergency 24/7',
    icon: 'medkit-outline',
    details: 'Medical care and emergency support (sample data).',
  },
  {
    id: 'svc-3',
    name: 'Community Safety Point',
    category: 'Support Point',
    distance: '0.5 km',
    hours: '08:00 - 20:00',
    icon: 'people-outline',
    details: 'Local guidance, first aid, and safe waiting area (sample data).',
  },
];
