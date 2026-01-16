export type ISurvey = {
    answerId: number | null;
    answerName: string | null;
    answerText: string | null;
    answers: IAnswer[];
    campaignId: number;
    id: number;
    questionId: number | null;
    questionName: string;
    questionNote: string;
    questionType: 'radio' | 'text' | 'number' | 'checkbox';
    required: number;
    surveyId: number;
    surveyName: string;
    surveyType: string;
};

export type IAnswer = {
    answerName: string;
    id: number;
    label: string;
    questionId: number;
    selected: boolean | null;
    showLabel: boolean;
    text: string | null;
    typing: boolean;
    value: string;
};

export type CreateCustomerType =
    | {
          id: number;
          reportId: number;
          customerName: string;
          customerNameOther: string;
          customerMobile: string;
          customerMobile2: string;
          customerAddress: string;
          customerEmail: string;
          customerGender: number;
          customerAge: number;
          customerBirthday: string;
          customerProvince: number;
          customerDistrict: number;
          customerWard: number;
          customerIdCardPhoto1: string;
          customerIdCardPhoto2: string;
          invoiceNo: string;
          totalBill: number;
          totalOrder: number;
          orderCode: string;
          place: string;
          result: number;
          quantity: number;
          deviceId: string;
          gamePoint: number;
          samplingCase: number;
          hasPhone: boolean;
          zaloUniqueId: string;
          gameName: string;
          sellOutType: number;
          accepted: number;
          createdDate: string;
          prizePhoto: string;
          isDeleted: boolean;
          customerRelationship: string;
          customerChildAge: number;
          statusId: number;
          numofApartment: string;
          zaloOrderId: string;
          zaloAppId: string;
          otp: string;
          shopId: number;
          employeeId: number;
          reportDate: string;
          shiftId: number;
          shopName: string;
          address: string;
          shopCode: string;
          campaignId: number;
          campaignName: string;
          isCheckOTP: boolean;
          details: {
              id: number;
              sellId: number;
              productId: number;
              quantity: number;
              price: number;
              isDelete: number;
          }[];
          photos: {
              id: number;
              sellId: number;
              photoType: number;
              photoUrl: string;
              photoTime: string;
              latitude: number;
              longitude: number;
              accuracy: number;
              mocked: boolean;
              isDelete: number;
              photoByte: string;
              photoS3: string;
              platform: string;
              appVersion: string;
              photoCode: string;
          }[];
          gifts: {
              giftId: number;
              quantity: number;
              giftCode: string;
              luckyId: number;
              productId: number;
          }[];
          survey: {
              questionId: number;
              answerId: number;
              answerText: string;
              sellId: number;
          }[];
          luckyWheelQuantity: {
              sellId: number;
              luckyWheelId: number;
              quantity: number;
          }[];
      }
    | undefined;

export type CheckUniqueCustomerType = {
    mobile: string;
    zaloId: string;
    campaignId: number;
};
