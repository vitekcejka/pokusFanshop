import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '@/contexts/CartContext';
import { supabase } from '@/integrations/supabase/client';
import CheckoutHeader from '@/components/checkout/CheckoutHeader';
import CheckoutProgress from '@/components/checkout/CheckoutProgress';
import OrderSummary from '@/components/checkout/OrderSummary';
import AuthStep, { AuthUserData } from '@/components/checkout/AuthStep';
import ContactDetailsStep, { ContactDetails } from '@/components/checkout/ContactDetailsStep';
import ShippingStep from '@/components/checkout/ShippingStep';
import PaymentStep, { CardDetails } from '@/components/checkout/PaymentStep';

const PokladnaPage = () => {
  const navigate = useNavigate();
  const { cartItems, cartItemCount } = useCart();

  // Redirect if cart is empty
  useEffect(() => {
    if (cartItemCount === 0) {
      navigate('/');
    }
  }, [cartItemCount, navigate]);

  // Checkout state - now 4 steps (1=auth, 2=contact, 3=shipping, 4=payment)
  const [currentStep, setCurrentStep] = useState(1);
  const [isDiscountApplied, setIsDiscountApplied] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check if user is already logged in
  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        // User already logged in, fetch profile and skip to step 2
        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('auth_id', session.user.id)
          .maybeSingle() as any;

        if (profile) {
          setContactDetails(prev => ({
            ...prev,
            firstName: profile.first_name || prev.firstName,
            lastName: profile.last_name || prev.lastName,
            email: profile.email || session.user.email || prev.email,
            phone: profile.phone || prev.phone,
            street: profile.street || prev.street,
            houseNumber: profile.house_number || prev.houseNumber,
            city: profile.city || prev.city,
            postalCode: profile.postal_code || prev.postalCode,
            country: profile.country || prev.country,
          }));
        } else {
          setContactDetails(prev => ({
            ...prev,
            email: session.user.email || prev.email,
          }));
        }

        setIsAuthenticated(true);
        setCurrentStep(2);
      }
    };

    checkAuth();
  }, []);

  // Form data
  const [contactDetails, setContactDetails] = useState<ContactDetails>({
    firstName: '',
    lastName: '',
    street: '',
    houseNumber: '',
    city: '',
    postalCode: '',
    country: 'cz',
    email: '',
    phone: ''
  });

  const [shippingMethod, setShippingMethod] = useState<'gls' | 'zasilkovna'>('gls');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'transfer' | 'googlepay' | 'cod'>('card');
  const [cardDetails, setCardDetails] = useState<CardDetails>({
    cardNumber: '',
    expiry: '',
    cvv: '',
    cardName: ''
  });

  const handleAuthenticated = (userData: AuthUserData) => {
    setIsAuthenticated(true);
    setContactDetails(prev => ({
      ...prev,
      firstName: userData.firstName || prev.firstName,
      lastName: userData.lastName || prev.lastName,
      email: userData.email || prev.email,
    }));
    setCurrentStep(2);
  };

  const handleStepClick = (step: number) => {
    if (step < currentStep) {
      // Don't allow going back to auth step if authenticated
      if (step === 1 && isAuthenticated) return;
      setCurrentStep(step);
    }
  };

  const handleApplyDiscount = (isValid: boolean) => {
    setIsDiscountApplied(isValid);
  };

  const handleSubmitOrder = async () => {
    // Save contact details to profile for future use
    const { data: { session } } = await supabase.auth.getSession();
    if (session?.user) {
      await supabase
        .from('profiles')
        .update({
          first_name: contactDetails.firstName,
          last_name: contactDetails.lastName,
          email: contactDetails.email,
          phone: contactDetails.phone,
          street: contactDetails.street,
          house_number: contactDetails.houseNumber,
          city: contactDetails.city,
          postal_code: contactDetails.postalCode,
          country: contactDetails.country,
        } as any)
        .eq('auth_id', session.user.id);
    }

    console.log('Order submitted', {
      contactDetails,
      shippingMethod,
      paymentMethod,
      cardDetails: paymentMethod === 'card' ? cardDetails : null,
      cartItems,
      isDiscountApplied
    });
  };

  // Don't render if cart is empty
  if (cartItemCount === 0) {
    return null;
  }

  const hasFreeShipping = (cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0) * (isDiscountApplied ? 0.95 : 1)) >= 2000;

  return (
    <div className="min-h-screen bg-background">
      <CheckoutHeader />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-5 gap-8">
          {/* Left Side - Checkout Form (60%) */}
          <div className="col-span-3">
            <CheckoutProgress
              currentStep={currentStep}
              onStepClick={handleStepClick}
            />

            {/* Step 1: Authentication */}
            {currentStep === 1 && !isAuthenticated && (
              <AuthStep onAuthenticated={handleAuthenticated} />
            )}

            {/* Step 2: Contact Details */}
            {currentStep === 2 && (
              <ContactDetailsStep
                details={contactDetails}
                onChange={setContactDetails}
                onNext={() => setCurrentStep(3)}
              />
            )}

            {/* Step 3: Shipping */}
            {currentStep === 3 && (
              <ShippingStep
                contactDetails={contactDetails}
                shippingMethod={shippingMethod}
                onShippingChange={setShippingMethod}
                onNext={() => setCurrentStep(4)}
                onEditContact={() => setCurrentStep(2)}
                hasFreeShipping={hasFreeShipping}
              />
            )}

            {/* Step 4: Payment */}
            {currentStep === 4 && (
              <PaymentStep
                contactDetails={contactDetails}
                shippingMethod={shippingMethod}
                paymentMethod={paymentMethod}
                cardDetails={cardDetails}
                onPaymentChange={setPaymentMethod}
                onCardDetailsChange={setCardDetails}
                onEditContact={() => setCurrentStep(2)}
                onEditShipping={() => setCurrentStep(3)}
                onSubmit={handleSubmitOrder}
                hasFreeShipping={hasFreeShipping}
              />
            )}
          </div>

          {/* Right Side - Order Summary (40%) */}
          <div className="col-span-2">
            <OrderSummary
              shippingMethod={currentStep >= 3 ? shippingMethod : null}
              paymentMethod={currentStep >= 4 ? paymentMethod : null}
              isDiscountApplied={isDiscountApplied}
              onApplyDiscount={handleApplyDiscount}
              currentStep={currentStep}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PokladnaPage;
