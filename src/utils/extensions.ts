// import { formatCurrency } from '@coingecko/cryptoformat';
// import faker, { Faker } from '@faker-js/faker';
// import i18n from '@i18n';
// import numeral from 'numeral';

import _, { LoDashStatic } from 'lodash';

declare global {
    interface Window {
        _: LoDashStatic;
        // faker: Faker;
        // numeral: any;
        // clients: any;
        // appInfo: {
        //   version: string;
        // };
        // formatCurrency: any;
        // i18n: any;
        // t: (key: string, value?: undefined | null | object) => string;
    }
}

window._ = _;
