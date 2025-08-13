import React, { useState } from 'react';
import { CheckCircle, X, Shield, AlertTriangle } from 'lucide-react';
import { CartItem } from '../types';

interface PaymentModalProps {
  total: number;
  items: CartItem[];
  onClose: () => void;
  onPaymentComplete: () => void;
}

export default function PaymentModal({ total, items, onClose, onPaymentComplete }: PaymentModalProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    phone: '',
    email: '',
    address: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [paymentId, setPaymentId] = useState('');
  const [isVerified, setIsVerified] = useState(false);
  
  const businessUpiId = 'plateworks@paytm';
  const businessPhone = '+91-9876543210';
  
  const handleCustomerInfoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentStep(2);
  };
  
  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentStep(3);
    // Simulate payment processing
    setTimeout(() => {
      setIsVerified(true);
    }, 2000);
  };
  
  const handlePaymentComplete = () => {
    // Save order to localStorage (in real app, this would be sent to backend)
    const order = {
      id: Date.now().toString(),
      items,
      total,
      customerInfo,
      paymentMethod,
      paymentId,
      status: 'confirmed',
      createdAt: new Date()
    };
    
    const existingOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    existingOrders.push(order);
    localStorage.setItem('orders', JSON.stringify(existingOrders));
    
    onPaymentComplete();
  };
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-[60] flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-gray-900">Complete Payment</h3>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              <X className="h-6 w-6" />
            </button>
          </div>
          
          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-8">
            {[1, 2, 3].map(step => (
              <div key={step} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  currentStep >= step ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  {currentStep > step ? <CheckCircle className="h-5 w-5" /> : step}
                </div>
                {step < 3 && <div className={`w-12 h-1 ${currentStep > step ? 'bg-green-600' : 'bg-gray-200'}`} />}
              </div>
            ))}
          </div>
          
          {/* Step 1: Customer Information */}
          {currentStep === 1 && (
            <form onSubmit={handleCustomerInfoSubmit} className="space-y-4">
              <h4 className="text-lg font-semibold mb-4">Your Information</h4>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                <input 
                  type="text"
                  required
                  value={customerInfo.name}
                  onChange={(e) => setCustomerInfo(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                <input 
                  type="tel"
                  required
                  value={customerInfo.phone}
                  onChange={(e) => setCustomerInfo(prev => ({ ...prev, phone: e.target.value }))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input 
                  type="email"
                  value={customerInfo.email}
                  onChange={(e) => setCustomerInfo(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Address *</label>
                <textarea 
                  required
                  value={customerInfo.address}
                  onChange={(e) => setCustomerInfo(prev => ({ ...prev, address: e.target.value }))}
                  rows={3}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500"
                />
              </div>
              
              <button 
                type="submit"
                className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold"
              >
                Continue to Payment
              </button>
            </form>
          )}
          
          {/* Step 2: Payment Method */}
          {currentStep === 2 && (
            <form onSubmit={handlePaymentSubmit} className="space-y-6">
              <h4 className="text-lg font-semibold mb-4">Payment Method</h4>
              
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                <div className="flex items-start gap-3">
                  <Shield className="h-5 w-5 text-yellow-600 mt-0.5" />
                  <div>
                    <h5 className="font-medium text-yellow-800">Payment Verification</h5>
                    <p className="text-sm text-yellow-700 mt-1">
                      Please ensure you are paying to the correct business account. Our official UPI ID is <strong>{businessUpiId}</strong>
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <label className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input 
                    type="radio"
                    name="payment"
                    value="upi"
                    checked={paymentMethod === 'upi'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mr-3"
                  />
                  <div>
                    <div className="font-medium">UPI Payment</div>
                    <div className="text-sm text-gray-600">Pay using UPI ID: {businessUpiId}</div>
                  </div>
                </label>
                
                <label className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input 
                    type="radio"
                    name="payment"
                    value="phone"
                    checked={paymentMethod === 'phone'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mr-3"
                  />
                  <div>
                    <div className="font-medium">Phone Pay / Google Pay</div>
                    <div className="text-sm text-gray-600">Pay to: {businessPhone}</div>
                  </div>
                </label>
              </div>
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h5 className="font-medium text-blue-800 mb-2">Order Summary</h5>
                <div className="text-sm text-blue-700">
                  <p>Total Items: {items.length}</p>
                  <p className="text-lg font-bold">Total Amount: ₹{total.toLocaleString()}</p>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Payment Transaction ID / Reference Number *
                </label>
                <input 
                  type="text"
                  required
                  placeholder="Enter your payment transaction ID"
                  value={paymentId}
                  onChange={(e) => setPaymentId(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500"
                />
              </div>
              
              <button 
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
              >
                Verify Payment
              </button>
            </form>
          )}
          
          {/* Step 3: Payment Verification */}
          {currentStep === 3 && (
            <div className="text-center py-8">
              {!isVerified ? (
                <div>
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
                  <h4 className="text-lg font-semibold mb-2">Verifying Payment...</h4>
                  <p className="text-gray-600">Please wait while we verify your payment</p>
                </div>
              ) : (
                <div>
                  <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
                  <h4 className="text-2xl font-bold text-green-600 mb-2">Payment Successful!</h4>
                  <p className="text-gray-600 mb-6">
                    Your order has been confirmed. We'll contact you shortly to confirm delivery details.
                  </p>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                    <p className="text-sm text-green-700">
                      <strong>Order ID:</strong> {Date.now()}<br />
                      <strong>Payment ID:</strong> {paymentId}<br />
                      <strong>Amount:</strong> ₹{total.toLocaleString()}
                    </p>
                  </div>
                  <button 
                    onClick={handlePaymentComplete}
                    className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold"
                  >
                    Continue Shopping
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}