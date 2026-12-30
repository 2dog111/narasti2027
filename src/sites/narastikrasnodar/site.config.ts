export interface SiteConfig {
  slug: string;
  studioName: string;
  brandSubtitle: string;
  serviceNiche: string;
  cityNom: string;
  cityGen: string;
  cityPrep: string;
  district: string;
  streetAddress: string;
  metroOrLandmark: string;
  walkingRoute: string;
  parkingInfo: string;
  phone: string;
  phoneHref: string;
  tgHandle: string;
  waNumber: string;
  workingHours: string;
  yandexMapsUrl: string;
  twogisUrl: string;
  ratingScore: string;
  legalEntity: string;
  domain: string;
  yclientsWidgetId: string;
  yandexMetricaId: string;
  geoLat: string;
  geoLng: string;
}

export const narastikrasnodarConfig: SiteConfig = {
  slug: 'narastikrasnodar',
  studioName: 'NARASTI KRASNODAR',
  brandSubtitle: 'АВТОРСКИЙ КАБИНЕТ НАРАЩИВАНИЯ · КРАСНОДАР',
  serviceNiche: 'наращивание ресниц и натуральных славянских волос',
  cityNom: 'Краснодар',
  cityGen: 'Краснодара',
  cityPrep: 'в Краснодаре',
  district: 'Центральный район',
  streetAddress: 'ул. Красная, 124Б, 3 этаж, кабинет 308',
  metroOrLandmark: 'Александровский бульвар, 4 мин пешком',
  walkingRoute:
    'Вход со стороны Александровского бульвара через арку с вывеской делового центра, на лифте на 3-й этаж, налево до тихой двери с табличкой 308.',
  parkingInfo:
    'Гостевая парковка во внутреннем дворе по предварительному пропуску (сообщите номер авто консьержу), безбарьерный вход и лифт с 1-го этажа.',
  phone: '+7 (918) 000-27-27',
  phoneHref: 'tel:+79180002727',
  tgHandle: 'narastikrasnodar_concierge',
  waNumber: '79180002727',
  workingHours: 'Ежедневно, 09:00–21:00',
  yandexMapsUrl: 'https://yandex.ru/maps/35/krasnodar/',
  twogisUrl: 'https://2gis.ru/krasnodar',
  ratingScore: '5.0 (240+ отзывов)',
  legalEntity: 'ИП [ФИО мастера], ИНН [230000000000]',
  domain: 'https://narastikrasnodar.ru',
  yclientsWidgetId: 'DEMO_KRASNODAR_2027',
  yandexMetricaId: '00000000',
  geoLat: '45.035470',
  geoLng: '38.975313',
};
