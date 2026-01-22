import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// User pages/components
import Hero from './components/Hero';
import PickupSchedule from './components/PickupSchedule';
import Donation from './components/Donation';
import LiveOrderStatus from './components/LiveOrderStatus';
import LoginSignup from './components/LoginSignup';
import LaundrySteps from './components/LaundrySteps';
import WhyChooseUs from './components/WhyChooseUs';
import ServicesList from './components/ServicesList';
import Payment from './components/payment';
import DonationConfirmation from "./components/DonationConfirmation";
import PaymentSuccess from "./components/PaymentSuccess";
import Profile from './components/ProfilePage';  // ✅ Added Profile page
import UserLayout from './components/UserLayout';
import AuthGuard from "./components/AuthGuard";


// Admin pages/components
import AdminDashboard from './admin/AdminLayout';
import AdminLogin from './admin/components/AdminLogin';
import AdminRoute from './components/AdminRoute';
import CustomerList from "./admin/CustomerList";

const App = () => {
  return (
    <Router>
      <Routes>

        {/* Public User Routes */}
        <Route path="/login-signup" element={<UserLayout><LoginSignup /></UserLayout>} />
        <Route path="/services" element={<UserLayout><ServicesList /></UserLayout>} />
        <Route path="/" element={
          <UserLayout>
            <>
              <Hero />
              <LaundrySteps />
             
              <Donation />
              <WhyChooseUs />
            </>
          </UserLayout>
        } />

        {/* Protected User Routes */}
        <Route element={<AuthGuard />}>
          <Route path="/pickup-schedule" element={<UserLayout><PickupSchedule /></UserLayout>} />
          <Route path="/donation" element={<UserLayout><Donation /></UserLayout>} />
          <Route path="/payment" element={<UserLayout><Payment /></UserLayout>} />
          <Route path="/live-order-status" element={<UserLayout><LiveOrderStatus /></UserLayout>} />
          <Route path="/donation-confirmation" element={<UserLayout><DonationConfirmation /></UserLayout>} />
          <Route path="/services-list" element={<UserLayout><ServicesList /></UserLayout>} />
          <Route path="/payment-success" element={<UserLayout><PaymentSuccess /></UserLayout>} />
          <Route path="/profile" element={<UserLayout><Profile /></UserLayout>} /> {/* ✅ Profile page route */}
        </Route>

        {/* Admin Routes */}
        {/* Admin Routes */}
<Route path="/admin/login" element={<AdminLogin />} />
<Route path="/admin" element={
  <AdminRoute>
    <AdminDashboard />
  </AdminRoute>
} />
<Route path="/admin/customers" element={
  <AdminRoute>
    <CustomerList />
  </AdminRoute>
} />



      </Routes>
    </Router>
  );
};

export default App;
