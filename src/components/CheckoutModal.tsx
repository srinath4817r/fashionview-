import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  MapPin,
  Navigation,
  Share2,
  Check,
  CreditCard,
  Smartphone,
  Banknote,
  ShieldCheck,
  Truck,
  CheckCircle2,
  Copy,
} from 'lucide-react';
import type { BagLine } from './BagDrawer';
import type { AuthUser } from './AuthModal';
import {
  formatINR,
  APPAREL_GST_RATE,
  FREE_DELIVERY_THRESHOLD_INR,
  STANDARD_DELIVERY_FEE_INR,
  EXPRESS_DELIVERY_FEE_INR,
} from '../utils/currency';

type PaymentMethod = 'upi' | 'card' | 'cod';
type DeliveryTier = 'standard' | 'express';

interface CityPreset {
  label: string;
  city: string;
  state: string;
  pin: string;
  lat: number;
  lng: number;
  locality: string;
}

const CITY_PRESETS: CityPreset[] = [
  {
    label: 'Bengaluru',
    city: 'Bengaluru',
    state: 'Karnataka',
    pin: '560038',
    lat: 12.9716,
    lng: 77.5946,
    locality: 'Indiranagar 100 Feet Road',
  },
  {
    label: 'Mumbai',
    city: 'Mumbai',
    state: 'Maharashtra',
    pin: '400050',
    lat: 19.0596,
    lng: 72.8295,
    locality: 'Bandra West Linking Road',
  },
  {
    label: 'New Delhi',
    city: 'New Delhi',
    state: 'Delhi',
    pin: '110001',
    lat: 28.6315,
    lng: 77.2167,
    locality: 'Connaught Place',
  },
  {
    label: 'Hyderabad',
    city: 'Hyderabad',
    state: 'Telangana',
    pin: '500033',
    lat: 17.4326,
    lng: 78.4071,
    locality: 'Jubilee Hills Road No. 36',
  },
  {
    label: 'Chennai',
    city: 'Chennai',
    state: 'Tamil Nadu',
    pin: '600034',
    lat: 13.0604,
    lng: 80.2496,
    locality: 'Nungambakkam High Road',
  },
];

interface CheckoutModalProps {
  open: boolean;
  lines: BagLine[];
  darkMode: boolean;
  user: AuthUser | null;
  onClose: () => void;
  onOrderComplete: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  open,
  lines,
  darkMode,
  user,
  onClose,
  onOrderComplete,
}) => {
  // Delivery Address Fields
  const [fullName, setFullName] = useState(user?.name ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [street, setStreet] = useState('');
  const [landmark, setLandmark] = useState('');
  const [city, setCity] = useState('Bengaluru');
  const [stateName, setStateName] = useState('Karnataka');
  const [pinCode, setPinCode] = useState('560038');

  // Location & Map Pin
  const [coords, setCoords] = useState<{ lat: number; lng: number }>({
    lat: 12.9716,
    lng: 77.5946,
  });
  const [detectingLoc, setDetectingLoc] = useState(false);
  const [locStatus, setLocStatus] = useState('Pin anchored at Bengaluru Studio Zone (drag or click map)');
  const [locationShared, setLocationShared] = useState(false);

  // Delivery & Payment
  const [deliveryTier, setDeliveryTier] = useState<DeliveryTier>('standard');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const [upiApp, setUpiApp] = useState<'GPay' | 'PhonePe' | 'Paytm' | 'BHIM'>('GPay');
  const [upiId, setUpiId] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  const [formError, setFormError] = useState('');
  const [orderReceipt, setOrderReceipt] = useState<{
    orderId: string;
    total: number;
    method: PaymentMethod;
    addressSummary: string;
    mapLink: string;
  } | null>(null);

  useEffect(() => {
    if (open && user) {
      if (!fullName) setFullName(user.name);
      if (!phone) setPhone(user.phone);
      if (!cardHolder) setCardHolder(user.name);
    }
  }, [open, user]);

  useEffect(() => {
    if (open) {
      setFormError('');
      setLocationShared(false);
    }
  }, [open]);

  const subtotal = lines.reduce((sum, l) => sum + l.item.price * l.qty, 0);
  const gstAmount = Math.round(subtotal * APPAREL_GST_RATE);
  const cgstAmount = Math.round(gstAmount / 2);
  const sgstAmount = gstAmount - cgstAmount;
  const standardFee = subtotal >= FREE_DELIVERY_THRESHOLD_INR ? 0 : STANDARD_DELIVERY_FEE_INR;
  const deliveryFee = deliveryTier === 'express' ? EXPRESS_DELIVERY_FEE_INR : standardFee;
  const grandTotal = subtotal + gstAmount + deliveryFee;

  const googleMapsUrl = `https://www.google.com/maps?q=${coords.lat.toFixed(6)},${coords.lng.toFixed(6)}`;
  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${(
    coords.lng - 0.012
  ).toFixed(5)}%2C${(coords.lat - 0.008).toFixed(5)}%2C${(coords.lng + 0.012).toFixed(5)}%2C${(
    coords.lat + 0.008
  ).toFixed(5)}&layer=mapnik&marker=${coords.lat.toFixed(5)}%2C${coords.lng.toFixed(5)}`;

  const handleAutoDetectLocation = () => {
    setDetectingLoc(true);
    setLocStatus('Requesting device GPS / browser location...');
    if (!navigator.geolocation) {
      setDetectingLoc(false);
      setLocStatus('Browser GPS unavailable — tap an Indian city pin or adjust coordinates.');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = Number(pos.coords.latitude.toFixed(6));
        const lng = Number(pos.coords.longitude.toFixed(6));
        setCoords({ lat, lng });
        setLocStatus(`Exact GPS captured (${lat.toFixed(4)}° N, ${lng.toFixed(4)}° E)`);
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`
          );
          if (res.ok) {
            const data = await res.json();
            const addr = data?.address ?? {};
            const detectedCity = addr.city || addr.town || addr.village || addr.state_district || '';
            const detectedState = addr.state || '';
            const detectedPin = addr.postcode || '';
            const detectedRoad = addr.road || addr.suburb || addr.neighbourhood || '';
            if (detectedCity) setCity(detectedCity);
            if (detectedState) setStateName(detectedState);
            if (detectedPin) setPinCode(detectedPin);
            if (detectedRoad && !landmark) setLandmark(detectedRoad);
          }
        } catch {
          // Graceful fallback keeping GPS coordinates accurate
        } finally {
          setDetectingLoc(false);
        }
      },
      () => {
        setDetectingLoc(false);
        setLocStatus('Location access declined — select a preset Indian city pin or fine-tune on the pad.');
      },
      { enableHighAccuracy: true, timeout: 7000 }
    );
  };

  const applyCityPreset = (p: CityPreset) => {
    setCoords({ lat: p.lat, lng: p.lng });
    setCity(p.city);
    setStateName(p.state);
    setPinCode(p.pin);
    setLandmark(p.locality);
    setLocStatus(`Pinned ${p.city} (${p.lat.toFixed(4)}, ${p.lng.toFixed(4)})`);
  };

  const handleInteractivePadClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    // Fine-adjust ~±0.02° around active city center (~2.2 km local radius)
    const nextLat = Number((coords.lat - ny * 0.025).toFixed(6));
    const nextLng = Number((coords.lng + nx * 0.025).toFixed(6));
    setCoords({ lat: nextLat, lng: nextLng });
    setLocStatus(`Precise Pin Updated (${nextLat.toFixed(5)}° N, ${nextLng.toFixed(5)}° E)`);
  };

  const handleShareLocation = async () => {
    const shareText = `FashionView Delivery Location (${city} ${pinCode}): ${googleMapsUrl}`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'FashionView Delivery Pin',
          text: shareText,
          url: googleMapsUrl,
        });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareText);
      }
      setLocationShared(true);
      setLocStatus('Precise Google Maps location link copied & attached to your order!');
      window.setTimeout(() => setLocationShared(false), 3000);
    } catch {
      setLocationShared(true);
      setLocStatus(`Location link ready: ${coords.lat.toFixed(4)}, ${coords.lng.toFixed(4)}`);
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!fullName.trim()) {
      setFormError('Please enter recipient full name.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setFormError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!street.trim()) {
      setFormError('Please enter flat / house number and street address.');
      return;
    }
    if (!/^\d{6}$/.test(pinCode.trim())) {
      setFormError('Please enter a valid 6-digit Indian PIN code.');
      return;
    }
    if (paymentMethod === 'upi' && (!upiId.trim() || !upiId.includes('@'))) {
      setFormError('Please enter a valid UPI ID (for example: name@okicici or mobile@ybl).');
      return;
    }
    if (paymentMethod === 'card') {
      const digits = cardNumber.replace(/\D/g, '');
      if (digits.length < 16 || !cardExpiry.trim() || cardCvv.trim().length < 3) {
        setFormError('Please enter valid 16-digit card number, expiry (MM/YY), and CVV.');
        return;
      }
    }

    const orderId = `FV-IN-${Math.floor(100000 + Math.random() * 899999)}`;
    const addressSummary = `${fullName.trim()}, ${street.trim()}${
      landmark.trim() ? `, near ${landmark.trim()}` : ''
    }, ${city.trim()}, ${stateName.trim()} - ${pinCode.trim()} (${phone.trim()})`;

    setOrderReceipt({
      orderId,
      total: grandTotal,
      method: paymentMethod,
      addressSummary,
      mapLink: googleMapsUrl,
    });
    onOrderComplete();
  };

  const inputClass = `w-full px-3 py-2 rounded-xl border text-xs sm:text-sm outline-none transition ${
    darkMode
      ? 'bg-zinc-900/90 border-white/14 text-zinc-100 placeholder:text-zinc-500 focus:border-white/40'
      : 'bg-white border-black/12 text-[#111111] placeholder:text-neutral-400 focus:border-[#111111]'
  }`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-5"
          onClick={() => {
            setOrderReceipt(null);
            onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 270, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-5xl max-h-[92vh] rounded-t-2xl sm:rounded-2xl border shadow-2xl flex flex-col overflow-hidden ${
              darkMode
                ? 'bg-[#1F2127] border-white/15 text-zinc-100'
                : 'bg-[#F5F5F3] border-black/10 text-[#111111]'
            }`}
          >
            {/* Header */}
            <div
              className={`px-5 sm:px-7 py-4 border-b flex items-center justify-between ${
                darkMode ? 'border-white/10' : 'border-black/8'
              }`}
            >
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-400">
                  FashionView India · Secure Checkout
                </span>
                <h2 className="text-lg sm:text-xl font-medium tracking-tight">
                  {orderReceipt ? 'Order Confirmed' : 'Delivery Address, Live Map & Payment (INR)'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setOrderReceipt(null);
                  onClose();
                }}
                className={`w-9 h-9 rounded-full border flex items-center justify-center cursor-pointer transition ${
                  darkMode
                    ? 'bg-zinc-800 border-white/15 text-zinc-200 hover:bg-zinc-700'
                    : 'bg-white/80 border-black/10 text-neutral-700 hover:bg-white'
                }`}
                aria-label="Close checkout"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {orderReceipt ? (
              <div className="flex-1 overflow-y-auto p-6 sm:p-10 flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full bg-emerald-500/15 text-emerald-500 flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">
                  Reference #{orderReceipt.orderId}
                </p>
                <h3 className="text-2xl font-serif italic mt-1">
                  Thank you — your order is on its way!
                </h3>
                <p className="text-sm text-neutral-400 mt-2 max-w-lg">
                  Total billed: <strong className={darkMode ? 'text-white' : 'text-[#111111]'}>{formatINR(orderReceipt.total)}</strong> via{' '}
                  <strong className="uppercase">{orderReceipt.method}</strong> (inclusive of 12% GST & shipping).
                </p>

                <div
                  className={`w-full max-w-lg mt-6 p-4 rounded-xl border text-left text-xs space-y-2 ${
                    darkMode ? 'bg-zinc-900/70 border-white/12' : 'bg-white border-black/8'
                  }`}
                >
                  <p className="text-[11px] uppercase tracking-[0.14em] text-neutral-400">
                    Dispatch Destination & Shared Pin
                  </p>
                  <p className="leading-relaxed">{orderReceipt.addressSummary}</p>
                  <a
                    href={orderReceipt.mapLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-red-500 hover:underline font-medium pt-1"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Open Pinned Map Coordinates</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setOrderReceipt(null);
                    onClose();
                  }}
                  className={`mt-7 px-7 py-2.5 rounded-full text-sm font-medium cursor-pointer transition ${
                    darkMode
                      ? 'bg-white text-[#111111] hover:bg-neutral-200'
                      : 'bg-[#111111] text-[#F5F5F3] hover:bg-neutral-800'
                  }`}
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <form
                onSubmit={handlePlaceOrder}
                className="flex-1 overflow-y-auto no-scrollbar p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6"
              >
                {/* LEFT COLUMN: ADDRESS + INTERACTIVE MAP + PAYMENT */}
                <div className="lg:col-span-7 space-y-6">
                  {/* 1. Shipping Address Details */}
                  <section
                    className={`p-4 sm:p-5 rounded-2xl border ${
                      darkMode ? 'bg-zinc-800/55 border-white/10' : 'bg-white/80 border-black/8'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-sm font-semibold flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-red-600" />
                        <span>1. Delivery Address Details</span>
                      </h3>
                      <span className="text-[11px] text-neutral-400">India Pan-Dispatch</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] uppercase tracking-[0.14em] text-neutral-400 mb-1">
                          Recipient Full Name *
                        </label>
                        <input
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Srinath Reddy"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase tracking-[0.14em] text-neutral-400 mb-1">
                          Mobile Number (+91) *
                        </label>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className={inputClass}
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-[10px] uppercase tracking-[0.14em] text-neutral-400 mb-1">
                          Flat, House No., Building, Street *
                        </label>
                        <input
                          type="text"
                          value={street}
                          onChange={(e) => setStreet(e.target.value)}
                          placeholder="42, Lotus Residency, 12th Main Road"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase tracking-[0.14em] text-neutral-400 mb-1">
                          Area / Landmark
                        </label>
                        <input
                          type="text"
                          value={landmark}
                          onChange={(e) => setLandmark(e.target.value)}
                          placeholder="Near Metro Station / Park"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase tracking-[0.14em] text-neutral-400 mb-1">
                          PIN Code *
                        </label>
                        <input
                          type="text"
                          maxLength={6}
                          value={pinCode}
                          onChange={(e) => setPinCode(e.target.value.replace(/\D/g, ''))}
                          placeholder="560038"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase tracking-[0.14em] text-neutral-400 mb-1">
                          City *
                        </label>
                        <input
                          type="text"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="Bengaluru"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase tracking-[0.14em] text-neutral-400 mb-1">
                          State *
                        </label>
                        <input
                          type="text"
                          value={stateName}
                          onChange={(e) => setStateName(e.target.value)}
                          placeholder="Karnataka"
                          className={inputClass}
                        />
                      </div>
                    </div>
                  </section>

                  {/* 2. Interactive Map Picker, Auto-Detect GPS & Precise Location Share */}
                  <section
                    className={`p-4 sm:p-5 rounded-2xl border ${
                      darkMode ? 'bg-zinc-800/55 border-white/10' : 'bg-white/80 border-black/8'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <h3 className="text-sm font-semibold flex items-center gap-2">
                        <Navigation className="w-4 h-4 text-red-600" />
                        <span>2. Pin Location on Map & Share Precise GPS</span>
                      </h3>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={handleAutoDetectLocation}
                          disabled={detectingLoc}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-700 hover:bg-red-600 text-white text-[11px] font-medium transition cursor-pointer"
                        >
                          <Navigation className="w-3 h-3" />
                          <span>{detectingLoc ? 'Detecting...' : 'Auto-Detect Location'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={handleShareLocation}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[11px] font-medium transition cursor-pointer ${
                            darkMode
                              ? 'border-white/15 bg-zinc-900 hover:bg-zinc-800 text-zinc-100'
                              : 'border-black/12 bg-white hover:bg-neutral-50 text-[#111111]'
                          }`}
                        >
                          {locationShared ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-500" />
                              <span>Pin Link Shared</span>
                            </>
                          ) : (
                            <>
                              <Share2 className="w-3 h-3" />
                              <span>Share Precise Location</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Quick Indian City Pin Presets */}
                    <div className="flex flex-wrap items-center gap-1.5 mb-3">
                      <span className="text-[10px] uppercase tracking-[0.14em] text-neutral-400 mr-1">
                        Quick Hubs:
                      </span>
                      {CITY_PRESETS.map((p) => (
                        <button
                          key={p.label}
                          type="button"
                          onClick={() => applyCityPreset(p)}
                          className={`px-2.5 py-1 rounded-full text-[11px] border transition cursor-pointer ${
                            city.toLowerCase() === p.city.toLowerCase()
                              ? darkMode
                                ? 'bg-white text-[#111111] border-white'
                                : 'bg-[#111111] text-white border-[#111111]'
                              : darkMode
                              ? 'border-white/12 text-zinc-300 hover:border-white/30'
                              : 'border-black/10 text-neutral-600 hover:border-black/30'
                          }`}
                        >
                          {p.label}
                        </button>
                      ))}
                    </div>

                    {/* Interactive Map Frame + Clickable Precision Drop-Pin Pad */}
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-stretch">
                      <div
                        className={`sm:col-span-8 relative h-[185px] rounded-xl overflow-hidden border ${
                          darkMode ? 'border-white/15 bg-zinc-900' : 'border-black/10 bg-neutral-200'
                        }`}
                      >
                        <iframe
                          title="Interactive delivery location map"
                          src={osmEmbedUrl}
                          className="w-full h-full border-0"
                          loading="lazy"
                        />
                        <a
                          href={googleMapsUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="absolute bottom-2 right-2 px-2.5 py-1 rounded-full bg-black/75 text-white text-[10px] font-medium hover:bg-black"
                        >
                          Open Google Maps ↗
                        </a>
                      </div>

                      {/* Precision Click-Pad for Instant Fine Pin Drop */}
                      <div
                        onClick={handleInteractivePadClick}
                        title="Click anywhere on pad to fine-adjust drop pin"
                        className={`sm:col-span-4 relative h-[185px] rounded-xl border border-dashed cursor-crosshair flex flex-col items-center justify-center p-3 text-center overflow-hidden select-none ${
                          darkMode
                            ? 'bg-zinc-900/90 border-white/20 text-zinc-200'
                            : 'bg-neutral-50 border-black/20 text-neutral-800'
                        }`}
                        style={{
                          backgroundImage: darkMode
                            ? 'radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)'
                            : 'radial-gradient(rgba(0,0,0,0.08) 1px, transparent 1px)',
                          backgroundSize: '14px 14px',
                        }}
                      >
                        <MapPin className="w-6 h-6 text-red-600 mb-1.5 animate-bounce" />
                        <span className="text-[11px] font-semibold">Tap to Fine-Tune Pin</span>
                        <span className="text-[10px] text-neutral-400 mt-1 font-mono">
                          {coords.lat.toFixed(5)}° N
                          <br />
                          {coords.lng.toFixed(5)}° E
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleShareLocation();
                          }}
                          className="mt-2 inline-flex items-center gap-1 text-[10px] text-red-500 hover:underline cursor-pointer"
                        >
                          <Copy className="w-2.5 h-2.5" />
                          <span>Copy Pin URL</span>
                        </button>
                      </div>
                    </div>

                    <p className="text-[11px] text-neutral-400 mt-2">{locStatus}</p>
                  </section>

                  {/* 3. Payment Method: UPI, Card & Cash on Delivery (COD) */}
                  <section
                    className={`p-4 sm:p-5 rounded-2xl border ${
                      darkMode ? 'bg-zinc-800/55 border-white/10' : 'bg-white/80 border-black/8'
                    }`}
                  >
                    <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-500" />
                      <span>3. Payment Options</span>
                    </h3>

                    <div className="grid grid-cols-3 gap-2 mb-4">
                      {[
                        { key: 'upi' as PaymentMethod, label: 'UPI / QR', icon: Smartphone },
                        { key: 'card' as PaymentMethod, label: 'Card', icon: CreditCard },
                        { key: 'cod' as PaymentMethod, label: 'Cash on Delivery', icon: Banknote },
                      ].map((opt) => {
                        const Icon = opt.icon;
                        const active = paymentMethod === opt.key;
                        return (
                          <button
                            key={opt.key}
                            type="button"
                            onClick={() => setPaymentMethod(opt.key)}
                            className={`p-2.5 rounded-xl border text-xs font-medium flex flex-col sm:flex-row items-center justify-center gap-1.5 transition cursor-pointer ${
                              active
                                ? darkMode
                                  ? 'bg-white text-[#111111] border-white'
                                  : 'bg-[#111111] text-white border-[#111111]'
                                : darkMode
                                ? 'bg-zinc-900/70 border-white/12 text-zinc-300 hover:border-white/30'
                                : 'bg-white border-black/10 text-neutral-700 hover:border-black/30'
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                            <span>{opt.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    {paymentMethod === 'upi' && (
                      <div className="space-y-3">
                        <div className="flex flex-wrap gap-2">
                          {(['GPay', 'PhonePe', 'Paytm', 'BHIM'] as const).map((app) => (
                            <button
                              key={app}
                              type="button"
                              onClick={() => setUpiApp(app)}
                              className={`px-3 py-1.5 rounded-full text-xs border transition cursor-pointer ${
                                upiApp === app
                                  ? 'border-red-600 bg-red-600/15 text-red-500 font-semibold'
                                  : darkMode
                                  ? 'border-white/12 text-zinc-300'
                                  : 'border-black/10 text-neutral-600'
                              }`}
                            >
                              {app}
                            </button>
                          ))}
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase tracking-[0.14em] text-neutral-400 mb-1">
                            Enter {upiApp} UPI ID *
                          </label>
                          <input
                            type="text"
                            value={upiId}
                            onChange={(e) => setUpiId(e.target.value)}
                            placeholder="yourname@okicici"
                            className={inputClass}
                          />
                        </div>
                      </div>
                    )}

                    {paymentMethod === 'card' && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="sm:col-span-2">
                          <label className="block text-[10px] uppercase tracking-[0.14em] text-neutral-400 mb-1">
                            Card Number (RuPay / Visa / Mastercard) *
                          </label>
                          <input
                            type="text"
                            maxLength={19}
                            value={cardNumber}
                            onChange={(e) => {
                              const raw = e.target.value.replace(/\D/g, '').slice(0, 16);
                              setCardNumber(raw.replace(/(.{4})/g, '$1 ').trim());
                            }}
                            placeholder="4532 8810 4412 9087"
                            className={inputClass}
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="block text-[10px] uppercase tracking-[0.14em] text-neutral-400 mb-1">
                            Cardholder Name *
                          </label>
                          <input
                            type="text"
                            value={cardHolder}
                            onChange={(e) => setCardHolder(e.target.value)}
                            placeholder="Name on Card"
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase tracking-[0.14em] text-neutral-400 mb-1">
                            Expiry (MM/YY) *
                          </label>
                          <input
                            type="text"
                            maxLength={5}
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                            placeholder="09/29"
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase tracking-[0.14em] text-neutral-400 mb-1">
                            CVV *
                          </label>
                          <input
                            type="password"
                            maxLength={4}
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                            placeholder="123"
                            className={inputClass}
                          />
                        </div>
                      </div>
                    )}

                    {paymentMethod === 'cod' && (
                      <div
                        className={`p-3 rounded-xl border text-xs leading-relaxed ${
                          darkMode
                            ? 'bg-zinc-900/70 border-white/10 text-zinc-300'
                            : 'bg-neutral-50 border-black/8 text-neutral-700'
                        }`}
                      >
                        Pay safely at your doorstep via <strong>Cash</strong> or <strong>Courier UPI QR</strong> once your FashionView order arrives. No advance charge required.
                      </div>
                    )}
                  </section>
                </div>

                {/* RIGHT COLUMN: DELIVERY SPEED + GST + SHIPPING FEE SUMMARY */}
                <div className="lg:col-span-5">
                  <div
                    className={`p-5 rounded-2xl border sticky top-0 space-y-4 ${
                      darkMode ? 'bg-zinc-800/75 border-white/12' : 'bg-white border-black/10'
                    }`}
                  >
                    <h3 className="text-sm font-semibold">Order Summary ({lines.length} styles)</h3>

                    <div className="max-h-48 overflow-y-auto space-y-2.5 pr-1">
                      {lines.map((line) => (
                        <div
                          key={`${line.item.id}-${line.size}-${line.colorName}`}
                          className="flex items-center justify-between gap-2 text-xs"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <img
                              src={line.previewSrc}
                              alt={line.item.name}
                              className="w-10 h-12 object-contain rounded bg-neutral-100/80 p-0.5 shrink-0"
                            />
                            <div className="min-w-0">
                              <p className="font-medium truncate">{line.item.name}</p>
                              <p className="text-[11px] text-neutral-400">
                                {line.colorName} · {line.size} × {line.qty}
                              </p>
                            </div>
                          </div>
                          <span className="font-medium shrink-0">
                            {formatINR(line.item.price * line.qty)}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Shipping Speed Option */}
                    <div
                      className={`pt-3 border-t space-y-2 ${
                        darkMode ? 'border-white/10' : 'border-black/8'
                      }`}
                    >
                      <p className="text-[11px] uppercase tracking-[0.14em] text-neutral-400 flex items-center gap-1.5">
                        <Truck className="w-3.5 h-3.5" />
                        <span>Delivery / Shipping Speed</span>
                      </p>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <button
                          type="button"
                          onClick={() => setDeliveryTier('standard')}
                          className={`p-2.5 rounded-xl border text-left cursor-pointer transition ${
                            deliveryTier === 'standard'
                              ? darkMode
                                ? 'border-white bg-white/10'
                                : 'border-[#111111] bg-black/5'
                              : darkMode
                              ? 'border-white/10'
                              : 'border-black/10'
                          }`}
                        >
                          <div className="font-medium">Standard (3–5 Days)</div>
                          <div className="text-[11px] text-neutral-400">
                            {standardFee === 0 ? 'FREE (Orders ₹2,999+)' : formatINR(STANDARD_DELIVERY_FEE_INR)}
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeliveryTier('express')}
                          className={`p-2.5 rounded-xl border text-left cursor-pointer transition ${
                            deliveryTier === 'express'
                              ? darkMode
                                ? 'border-white bg-white/10'
                                : 'border-[#111111] bg-black/5'
                              : darkMode
                              ? 'border-white/10'
                              : 'border-black/10'
                          }`}
                        >
                          <div className="font-medium">Express Air (1–2 Days)</div>
                          <div className="text-[11px] text-neutral-400">
                            {formatINR(EXPRESS_DELIVERY_FEE_INR)}
                          </div>
                        </button>
                      </div>
                    </div>

                    {/* Price & Tax Breakdown */}
                    <div
                      className={`pt-3 border-t space-y-2 text-xs ${
                        darkMode ? 'border-white/10' : 'border-black/8'
                      }`}
                    >
                      <div className="flex justify-between">
                        <span className="text-neutral-400">Bag Subtotal</span>
                        <span>{formatINR(subtotal)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-neutral-400">GST (12% Apparel · CGST 6% + SGST 6%)</span>
                        <span>
                          {formatINR(gstAmount)}{' '}
                          <span className="text-[10px] text-neutral-400">
                            ({formatINR(cgstAmount)} + {formatINR(sgstAmount)})
                          </span>
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-neutral-400">Delivery & Handling Fee</span>
                        <span>
                          {deliveryFee === 0 ? (
                            <span className="text-emerald-500 font-medium">FREE</span>
                          ) : (
                            formatINR(deliveryFee)
                          )}
                        </span>
                      </div>
                      <div
                        className={`pt-2 border-t flex justify-between text-base font-semibold ${
                          darkMode ? 'border-white/10' : 'border-black/10'
                        }`}
                      >
                        <span>Total Payable (INR)</span>
                        <span>{formatINR(grandTotal)}</span>
                      </div>
                    </div>

                    {formError && (
                      <p className="text-xs text-red-500 font-medium bg-red-500/10 border border-red-500/20 rounded-xl px-3 py-2">
                        {formError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className={`w-full py-3 rounded-full text-sm font-medium transition cursor-pointer ${
                        darkMode
                          ? 'bg-white text-[#111111] hover:bg-neutral-200'
                          : 'bg-[#111111] text-[#F5F5F3] hover:bg-neutral-800'
                      }`}
                    >
                      Place Order · {formatINR(grandTotal)}
                    </button>
                  </div>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
