import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ServicesList.css';

const services = [
  { id: 1, title: 'Washing', price: 100, unit: '/General Item', description: 'High-quality washing services.' },
  { id: 2, title: 'Ironing', price: 450, unit: '/item', description: 'Professional ironing services.' },
  { id: 3, title: 'Dry Cleaning', price: 500, unit: '/item', description: 'Expert dry cleaning solutions.' },
  { id: 4, title: 'Express Laundry', price: 1150, unit: '/item', description: 'Laundry done in 24 hours.' },
  { id: 5, title: 'Stain Removal', price: 100, unit: '/item', description: 'Effective treatment for tough stains.' },
  { id: 6, title: 'Shoe Cleaning', price: 200, unit: '/pair', description: 'Deep cleaning & polishing for shoes.' },
  { id: 7, title: 'Curtain Cleaning', price: 1200, unit: '/piece', description: 'Professional curtain cleaning.' },
  { id: 8, title: 'Carpet Cleaning', price: 2000, unit: '/carpet', description: 'Deep cleaning for carpets.' },
  { id: 9, title: 'Eco-Friendly Laundry', price: 600, unit: '/item', description: 'Organic detergent washing.' },
  { id: 10, title: 'Fabric Softener', price: 300, unit: '/item', description: 'Choose fragrance & softener.' },
  { id: 11, title: 'Wedding Dress Cleaning', price: 3500, unit: '/dress', description: 'Preserve your dress.' },
  { id: 12, title: 'Winter Wear Cleaning', price: 400, unit: '/item', description: 'Special care for winter clothes.' },
];

const ServicesList = () => {
  const [selectedServices, setSelectedServices] = useState({});
  const navigate = useNavigate();

  const handleAdd = (service) => {
    if (service.price > 0) {
      setSelectedServices(prev => ({
        ...prev,
        [service.id]: {
          ...service,
          quantity: (prev[service.id]?.quantity || 0) + 1
        }
      }));
    }
  };

  const handleRemove = (service) => {
    setSelectedServices(prev => {
      const current = prev[service.id];
      if (!current || current.quantity <= 1) {
        const { [service.id]: removed, ...rest } = prev;
        return rest;
      }
      return {
        ...prev,
        [service.id]: {
          ...current,
          quantity: current.quantity - 1
        }
      };
    });
  };

  const getSelectedCount = (serviceId) => {
    return selectedServices[serviceId]?.quantity || 0;
  };

  const selectedServicesArray = Object.values(selectedServices);
  const total = selectedServicesArray.reduce((sum, service) => sum + (service.price * service.quantity), 0);

  const handlePlaceOrder = () => {
    const orderData = {
      selectedServices: selectedServicesArray,
      totalPrice: total,
      orderSummary: selectedServicesArray.map(service => ({
        id: service.id,
        title: service.title,
        price: service.price,
        unit: service.unit,
        quantity: service.quantity,
        subtotal: service.price * service.quantity
      }))
    };

    navigate('/pickup-schedule', {
      state: { order: orderData }
    });
    setTimeout(() => window.scrollTo(0, 0), 0);
  };

  return (
    <div className="pricing-wrapper">
      <h2 className="services-title">Our Laundry Services</h2>
      <div className="pricing-content">
        <ul className="pricing-list">
          {services.map((service) => (
            <li key={service.id} className="pricing-item">
              <div className="pricing-left">
                <span className="service-title">{service.title}</span>
                <span className="service-price">
                  Rs. {service.price > 0 ? service.price : '—'}{service.unit}
                </span>
                <p className="service-description">{service.description}</p>
              </div>
              {service.price > 0 && (
                <div className="pricing-actions">
                  <button className="action-btn" onClick={() => handleAdd(service)}>+</button>
                  {getSelectedCount(service.id) > 0 && (
                    <span className="quantity-display">{getSelectedCount(service.id)}</span>
                  )}
                  <button 
                    className="action-btn" 
                    onClick={() => handleRemove(service)}
                    disabled={getSelectedCount(service.id) === 0}
                  >
                    -
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>

        <div className="summary-panel sticky">
          {selectedServicesArray.length > 0 && (
            <div className="selected-items">
              <h3>Selected Services:</h3>
              <div className="selected-services-list">
                {selectedServicesArray.map((service) => (
                  <div key={service.id} className="selected-service-item">
                    <div className="selected-service-info">
                      <span className="selected-service-name">{service.title}</span>
                      <span className="selected-service-details">
                        {service.quantity} × Rs. {service.price}{service.unit}
                      </span>
                    </div>
                    <div className="selected-service-actions">
                      <button 
                        className="mini-btn" 
                        onClick={() => handleRemove(service)}
                        title="Remove one"
                      >
                        -
                      </button>
                      <span className="selected-quantity">{service.quantity}</span>
                      <button 
                        className="mini-btn" 
                        onClick={() => handleAdd(service)}
                        title="Add one"
                      >
                        +
                      </button>
                    </div>
                    <div className="selected-service-subtotal">
                      Rs. {service.price * service.quantity}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="total-section">
            <p className="total-price">Total Amount: <strong>Rs. {total}</strong></p>
            <button
              className="place-order-btn"
              disabled={total === 0}
              onClick={handlePlaceOrder}
            >
              Place Order {selectedServicesArray.length > 0 && `(${selectedServicesArray.length} items)`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesList;