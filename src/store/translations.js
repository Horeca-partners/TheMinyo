// Interface copy for every supported language.
//
// Each language defines the same keys. App picks one language object and
// passes it to the components as the `copy` prop.
export const translations = {
  en: {
    selection: "THE SELECTION",
    selectionCopy: "The products we're watching, loving, and bringing closer.",
    all: "ALL",
    viewAll: "VIEW ALL",
    add: "ADD TO BAG",
    soldOut: "SOLD OUT",
    bag: "YOUR BAG",
    empty: "Your bag is taking a moment.",
    emptyLink: "FIND YOUR FIRST FAVOURITE",
    subtotal: "SUBTOTAL",
    checkout: "CONTINUE TO CHECKOUT",
    checkoutNote:
      "Checkout and payment are coming soon. This first edition does not accept orders yet.",
    ourPoint: "OUR POINT OF VIEW",
    ourTitle: "Not more. Just the good stuff.",
    ourCopy:
      "Beauty moves quickly. We keep an eye on what’s happening in Korea, then bring the pieces worth knowing to Kazakhstan.",
    readMore: "A LITTLE ABOUT MINYO",
    footerLine: "KOREAN BEAUTY, CONSIDERED.",
    footerNote: "A first edition in the making. Almaty, Kazakhstan.",
    search: "Search the edit",
    close: "Close",
    details: "DETAILS",
    price: "PRICE",
    productPlaceholder: "Product details are being confirmed.",
  },
  ru: {
    selection: "ВЫБРАННОЕ",
    selectionCopy: "Средства, за которыми мы следим и которые выбираем для вас.",
    all: "ВСЁ",
    viewAll: "СМОТРЕТЬ ВСЁ",
    add: "В КОРЗИНУ",
    soldOut: "НЕТ В НАЛИЧИИ",
    bag: "ВАША КОРЗИНА",
    empty: "В корзине пока пусто.",
    emptyLink: "НАЙТИ ПЕРВОЕ ЛЮБИМОЕ СРЕДСТВО",
    subtotal: "ИТОГО",
    checkout: "ПЕРЕЙТИ К ОФОРМЛЕНИЮ",
    checkoutNote:
      "Оформление и оплата появятся позже. В этой версии заказы пока не принимаются.",
    ourPoint: "НАШ ВЗГЛЯД",
    ourTitle: "Не больше. Только лучшее.",
    ourCopy:
      "Мир красоты меняется быстро. Мы следим за новинками Кореи и привозим в Казахстан то, что действительно заслуживает внимания.",
    readMore: "НЕМНОГО О MINYO",
    footerLine: "КОРЕЙСКАЯ КРАСОТА С ЧУВСТВОМ МЕРЫ.",
    footerNote: "Первая версия готовится. Алматы, Казахстан.",
    search: "Поиск по подборке",
    close: "Закрыть",
    details: "ПОДРОБНОСТИ",
    price: "ЦЕНА",
    productPlaceholder: "Информация о товаре уточняется.",
  },
  kk: {
    selection: "ТАҢДАУЛЫ ӨНІМДЕР",
    selectionCopy: "Біз бақылап, ұнатып, жақындататын өнімдер.",
    all: "БАРЛЫҒЫ",
    viewAll: "БАРЛЫҒЫН КӨРУ",
    add: "СЕБЕТКЕ ҚОСУ",
    soldOut: "ҚАЛМАДЫ",
    bag: "СІЗДІҢ СЕБЕТІҢІЗ",
    empty: "Себетіңіз әзірге бос.",
    emptyLink: "АЛҒАШҚЫ ТАҢДАУЛЫ ӨНІМДІ ТАБУ",
    subtotal: "БАРЛЫҒЫ",
    checkout: "ТӨЛЕМГЕ ӨТУ",
    checkoutNote:
      "Тапсырыс пен төлем қабылдау кейін қосылады. Бұл нұсқада тапсырыс берілмейді.",
    ourPoint: "БІЗДІҢ КӨЗҚАРАС",
    ourTitle: "Артық емес. Тек жақсысы.",
    ourCopy:
      "Сұлулық әлемі жылдам өзгереді. Кореядағы жаңалықтарды бақылап, Қазақстанға лайық өнімдерді таңдаймыз.",
    readMore: "MINYO ТУРАЛЫ",
    footerLine: "КОРЕЯ СҰЛУЛЫҒЫ, ТАЛҒАММЕН.",
    footerNote: "Алғашқы нұсқа дайындалып жатыр. Алматы, Қазақстан.",
    search: "Таңдаудан іздеу",
    close: "Жабу",
    details: "ТОЛЫҒЫРАҚ",
    price: "БАҒАСЫ",
    productPlaceholder: "Өнім туралы ақпарат нақтыланып жатыр.",
  },
};

export const DEFAULT_LANGUAGE = "en";
export const LANGUAGES = Object.keys(translations);
