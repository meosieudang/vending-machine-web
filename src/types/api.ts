export interface QRCodeData {
    status: 'success' | 'error';
    error: string;
    data: {
        id: number;
        reportId: number;
        createdDate: string;
        shopId: number;
        employeeId: number;
        reportDate: string;
        shiftId: number;
        orderCode: string;
        content: string;
        shopName: string;
        campaignId: string;
    };
}

export interface LuckyGiftData {
    giftName: string;
    giftWinImage: string;
    id: number;
    sellId: number;
    giftId: number;
    quantity: number;
    planId: number;
    giftCode: string;
    luckyId: null;
    createdDate?: string;
    productId: null;
}

export interface Product {
    productId: number;
    campaignId: number;
    productCode: string;
    productName: string;
    productDesc: string | null;
    categoryId: number;
    subCateId: number | null;
    brandId: number;
    productSize: string;
    photo: string;
    barCode: string | null;
    barCode2: string | null;
    barCode3: string | null;
    unit: string | null;
    isNew: boolean | null;
    quantity: number;
}

export interface Gift {
    rowNumber: number | null;
    giftId: number;
    giftIndex: number | null;
    giftName: string;
    giftMessage: string;
    giftBackgroundColor: string;
    giftIcon: string;
    giftWinImage: string;
    giftBackground: string;
    topupValue: number | null;
    productName: string;
    quantity: number;
}

export interface Invoice {
    billCode: string | null;
    photos: string[];
}

export interface ReportContent {
    accessToken: string;
    customerEmail: string | null;
    customerInfo: string | null;
    giftTypeName: string;
    gifts: Gift[];
    hasPhone: boolean | null;
    invoice: null;
    phoneInput: null;
    products: Product[];
    samples: [];
    sellOutTypeId: number;
    totalAmount: number | null;
}

export interface Confirm {
    phoneNumber: string;
    phoneNumberOther: string;
    fullName: string;
    fullNameOther: string;
    orderCode: string;
    gifts: any;
    isOnlyUserInfo: boolean;
}

export interface GiftItem {
    id: number;
    giftId: number;
    campaignId: number;
    giftName: string;
    giftMessage: string;
    giftIcon: string;
    giftBackground: string;
    giftWinImage: string;
    giftBackgroundColor: string;
    defaultRate: number;
    totalQuantity: number;
    quantity: number;
    totalUsed: number | null;
    giftIndex: number | null;
    isWin: boolean;
    createdDate: string;
    provinceApply: string | null;
    productApply: string | null;
    channelApply: string | null;
    isLuckyDraw: boolean;
    isTakeGift: boolean;
    isValid: boolean;
}

interface RecommendOption {
    title: string;
    hint: string;
    maxGift: number;
    listGiftMapped: GiftItem[];
}

interface ProductRecommendResult {
    'option-1': RecommendOption[];
    'option-2': RecommendOption[];
    'option-3': RecommendOption[];
}

interface ProductRecommend {
    productId: number;
    productName: string;
    productQuantity: number;
    productRecommendResult: ProductRecommendResult;
}

export interface DataSchemeGift {
    campaignId: number;
    limitGift: number;
    arrayRecommend: ProductRecommend[];
}

export interface ResponseSchemeGift {
    status: string;
    data: DataSchemeGift;
    error: string;
}

export interface ResponseLuckyGift {
    status: string;
    data: LuckyGiftData[];
    error: string;
}

export interface HistoryItem {
    rowIndex: null;
    id: number;
    uniqueId: string;
    campaignId: number;
    giftId: number;
    dailyWorkingId: number;
    orderCode: string;
    point: number;
    createdDate: string;
    content: string;
}

export interface ResponseLoyalty {
    status: string;
    data: HistoryItem[];
    error: string | null;
}

export interface ResponseLoyaltyTotal {
    status: string;
    data: Campaign[];
    error: null;
}

export interface Campaign {
    campaignId: number;
    campaignName: string;
    totalPoint: number;
}

export interface RewardItemData {
    quantity: number | null;
    id: number;
    giftId: number;
    campaignId: number;
    giftName: string;
    giftMessage: string;
    giftIcon: string;
    giftBackground: string;
    giftWinImage: string;
    giftBackgroundColor: string;
    defaultRate: number;
    totalQuantity: number;
    totalUsed: number;
    giftIndex: number | null;
    isWin: boolean;
    createdDate: string;
    provinceApply: string | null;
    productApply: string | null;
    channelApply: string | null;
    isLuckyDraw: boolean;
    isTakeGift: boolean;
}

export interface ResponseReward {
    status: string;
    data: RewardItemData[];
    error: any | null;
}

export interface CreateRedeem {
    campaignId: number;
    userUniqueId: string;
    giftId: number;
    point: number;
}

export interface ConfirmTBWARequest {
    phoneNumber: string;
    phoneNumberOther: string;
    fullName: string;
    fullNameOther: string;
    orderCode: string;
    gifts: string;
    zaloUserId: string;
    isOnlyUserInfo: boolean;
    isIncluedCreateSellout: boolean;
    customerEmail: string;
    campaignId: number;
    sellOutTypeId: number;
    shopId: number;
}

export interface GetOutletResponse {
    accountId: number;
    accountName: string | null;
    address: string;
    areaId: number | null;
    asm: string;
    campaignId: number;
    channelId: number;
    contactMobile: string;
    contactName: string;
    createdDate: string;
    districtId: number;
    latitude: number;
    longitude: number;
    noPoster: number;
    numOfHouse: string;
    photo: string;
    provinceId: number;
    provinceName: string;
    regionCode: null;
    regionId: number;
    shopCode: string;
    shopId: number;
    shopName: string;
    shopTypeId: number;
    street: string;
    subCampaignId: number | null;
    supervisor: string;
    wardId: number;
}

export interface ResponseNetwork<T> {
    error: { code: string; message: string };
    status: 'success' | 'error';
    data: T;
}

export interface VNMOutletResponse {
    campaignName: string;
    shopId: number;
    campaignId: number;
    subCampaignId: number | null;
    shopCode: string;
    shopName: string;
    address: string;
    shopTypeId: number | null;
    regionId: number | null;
    regionCode: string | null;
    areaId: number | null;
    provinceId: number;
    districtId: number;
    accountId: number | null;
    channelId: number | null;
    latitude: number;
    longitude: number;
    photo: string;
    supervisor: string;
    accountName: string | null;
    contactName: string;
    contactMobile: string;
    provinceName: string;
    numOfHouse: string;
    street: string;
    wardId: number | null;
    noPoster: number;
    asm: string;
    createdDate: string;
    active: boolean;
}

export interface VNMRegisterResponse {
    shopName: string;
    createdDate: string;
    orderCode: string;
    id: number;
}
