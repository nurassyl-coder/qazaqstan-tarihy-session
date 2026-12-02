export const ERAS = [
  {
    id: 'all',
    label: 'Барлығы',
    short: 'Барлығы',
    range: '1–90',
    color: '#163A5F',
  },
  {
    id: 'ancient',
    label: 'Ежелгі дәуір',
    short: 'Ежелгі дәуір',
    range: '1–5',
    color: '#B45309',
  },
  {
    id: 'turkic',
    label: 'Түрік және орта ғасыр',
    short: 'Түрік / Орта ғасыр',
    range: '6–15',
    color: '#0F766E',
  },
  {
    id: 'khanate',
    label: 'Қазақ хандығы',
    short: 'Қазақ хандығы',
    range: '16–26',
    color: '#1D4ED8',
  },
  {
    id: 'empire',
    label: 'Ресей империясы кезеңі',
    short: 'Империя кезеңі',
    range: '27–47',
    color: '#7C2D12',
  },
  {
    id: 'soviet',
    label: 'Кеңестік кезең',
    short: 'Кеңестік кезең',
    range: '48–77',
    color: '#991B1B',
  },
  {
    id: 'independence',
    label: 'Тәуелсіздік және 2026',
    short: 'Тәуелсіздік / 2026',
    range: '78–90',
    color: '#15803D',
  },
];

export const ERA_MAP = Object.fromEntries(ERAS.map((e) => [e.id, e]));
