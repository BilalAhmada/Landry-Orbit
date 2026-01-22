// pages/StripeSuccess.jsx or src/pages/StripeSuccess.jsx
import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const sessionId = searchParams.get("session_id");

    if (!sessionId) {
      console.error("Missing session_id in URL");
      navigate("/service");
      return;
    }

    const confirmOrder = async () => {
      try {
        const response = await fetch(
          "http://localhost:5050/api/stripe/checkout-success",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ sessionId }),
          }
        );

        const data = await response.json();

        if (data?.orderId) {
          navigate("/live-order-status"); // ✅ Redirect after confirming payment
        } else {
          console.error("Order confirmation failed.");
          navigate("/service"); // Or show a custom error page
        }
      } catch (error) {
        console.error("Error confirming order:", error);
        navigate("/service");
      } finally {
        setLoading(false);
      }
    };

    confirmOrder();
  }, [searchParams, navigate]);

  return (
    <p style={{ padding: "2rem" }}>
      {loading ? "Processing payment..." : "Redirecting..."}
    </p>
  );
};

export default PaymentSuccess;
