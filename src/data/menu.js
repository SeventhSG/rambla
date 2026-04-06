export const MENU_CATEGORIES = ['tapas', 'grill', 'bar']

// Fixed BGN→EUR peg (Bulgaria's currency board)
export const BGN_TO_EUR = 1.95583

export function formatPrice(bgn) {
  const eur = (parseFloat(bgn) / BGN_TO_EUR).toFixed(2)
  return { eur, bgn: parseFloat(bgn).toFixed(2) }
}

export const menuItems = {
  tapas: [
    {
      id: 'rambla-salad',
      translationKey: 'menu.items.ramblaSalad',
      priceBGN: '12.90',
      tag: 'signature',
      image:
        'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80&fit=crop&crop=center',
      span: 'wide',
    },
    {
      id: 'patatas-bravas',
      translationKey: 'menu.items.patatasBravas',
      priceBGN: '8.90',
      tag: 'chefs',
      image:
        'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=600&q=80&fit=crop&crop=center',
      span: 'normal',
    },
    {
      id: 'nachos',
      translationKey: 'menu.items.nachos',
      priceBGN: '13.90',
      tag: null,
      image:
        'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=600&q=80&fit=crop&crop=center',
      span: 'normal',
    },
  ],
  grill: [
    {
      id: 'bbq-platter',
      translationKey: 'menu.items.bbqPlatter',
      priceBGN: '28.90',
      tag: 'signature',
      image:
        'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80&fit=crop&crop=center',
      span: 'wide',
    },
    {
      id: 'fajitas',
      translationKey: 'menu.items.fajitas',
      priceBGN: '22.90',
      tag: null,
      image:
        'https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=600&q=80&fit=crop&crop=center',
      span: 'normal',
    },
    {
      id: 'paella',
      translationKey: 'menu.items.paella',
      priceBGN: '24.90',
      tag: 'chefs',
      image:
        'https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=600&q=80&fit=crop&crop=center',
      span: 'normal',
    },
  ],
  bar: [
    {
      id: 'sangria-pitcher',
      translationKey: 'menu.items.sangria',
      priceBGN: '32.00',
      tag: 'special',
      image:
        'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&q=80&fit=crop&crop=center',
      span: 'wide',
    },
    {
      id: 'crema-catalana',
      translationKey: 'menu.items.cremaCatalana',
      priceBGN: '7.90',
      tag: 'chefs',
      image:
        'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&q=80&fit=crop&crop=center',
      span: 'normal',
    },
    {
      id: 'cocktails',
      translationKey: 'menu.items.cocktails',
      priceBGN: '13.00',
      tag: null,
      image:
        'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&q=80&fit=crop&crop=center',
      span: 'normal',
    },
  ],
}
