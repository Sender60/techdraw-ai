export const getTotalLabel = (title: string): string => {
  const labels: Record<string, string> = {
    Трудозатраты: 'Итого трудозатраты:',
    'Материалы и расходники': 'Итого материалы:',
    'Дополнительные расходы': 'Итого доп. расходы:',
  };
  return labels[title] || 'Итого:';
};
