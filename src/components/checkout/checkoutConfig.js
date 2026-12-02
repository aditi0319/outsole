export const EXPRESS_FEE = 299;

export const SHIPPING_FIELDS = ['email', 'phone', 'name', 'address1', 'city', 'state', 'pin'];

export const PAYMENT_FIELDS = {
  card: ['cardNumber', 'cardName', 'expiry', 'cvc'],
  upi: ['upi'],
  cod: [],
};

export const FIELD_LABELS = {
  email: 'Email',
  phone: 'Mobile',
  name: 'Full name',
  address1: 'Street',
  city: 'City',
  state: 'State',
  pin: 'PIN code',
  cardNumber: 'Card number',
  cardName: 'Name on card',
  expiry: 'Expiry',
  cvc: 'Security code',
  upi: 'UPI ID',
};

export const EMPTY_FORM = {
  email: '',
  phone: '',
  name: '',
  address1: '',
  address2: '',
  city: '',
  state: '',
  pin: '',
  delivery: 'standard',
  payMethod: 'card',
  cardNumber: '',
  cardName: '',
  expiry: '',
  cvc: '',
  upi: '',
};

// Only these are saved as a draft (sessionStorage). Payment details never are.
export const DRAFT_KEYS = ['email', 'phone', 'name', 'address1', 'address2', 'city', 'state', 'pin', 'delivery'];
