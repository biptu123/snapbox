import React from "react";
import Layout from "../../components/Layout/Layout";

const RefundPolicy = () => {
  return (
    <Layout>
      <div className="container my-5">
        <h2 className="mb-4">Unique Snapbox Refund Policy</h2>

        <p>
          <strong>Effective Date: 13-08-2024</strong>
        </p>

        <p>
          At Unique Snapbox, we strive to provide high-quality digital services.
          We want you to be satisfied with your subscription. This refund policy
          outlines our guidelines for refunds and cancellations.
        </p>

        <h4>1. Subscription Plans</h4>
        <ol
          className="mb-4"
          style={{ paddingLeft: "20px", listStyleType: "none" }}
        >
          <li className="my-2">
            <strong>1.1 Free Plans:</strong> We offer a free plan with basic
            features. No refund is applicable for free plans.
          </li>
          <li className="my-2">
            <strong>1.2 Paid Plans:</strong> We offer various paid subscription
            plans with additional features and storage capacity.
          </li>
        </ol>

        <h4>2. Refund Eligibility</h4>
        <ol
          className="mb-4"
          style={{ paddingLeft: "20px", listStyleType: "none" }}
        >
          <li className="my-2">
            <strong>2.1 New Subscriptions:</strong> If you are not satisfied
            with your paid subscription, you may request a full refund within 14
            days of your initial purchase. This is a one-time courtesy for new
            subscribers.
          </li>
          <li className="my-2">
            <strong>2.2 Renewal Payments:</strong> Automatic renewal payments
            are generally not eligible for refunds. It is your responsibility to
            cancel your subscription before the renewal date if you do not wish
            to continue the service.
          </li>
        </ol>

        <h4>3. Refund Process</h4>
        <ol
          className="mb-4"
          style={{ paddingLeft: "20px", listStyleType: "none" }}
        >
          <li className="my-2">
            <strong>3.1</strong> To request a refund, please contact our
            customer support team at{" "}
            <a href="mailto:officesnapbox.official@gmail.com">
              officesnapbox.official@gmail.com
            </a>{" "}
            within the eligible refund period.
          </li>
          <li className="my-2">
            <strong>3.2</strong> Please provide your account details and reason
            for the refund request.
          </li>
          <li className="my-2">
            <strong>3.3</strong> Refunds will be processed to the original
            payment method used for the purchase.
          </li>
        </ol>

        <h4>4. Non-Refundable Items</h4>
        <ol
          className="mb-4"
          style={{ paddingLeft: "20px", listStyleType: "none" }}
        >
          <li className="my-2">
            <strong>4.1</strong> Partial months of service are not refundable.
          </li>
          <li className="my-2">
            <strong>4.2</strong> Any add-on services or one-time purchases are
            generally non-refundable.
          </li>
        </ol>

        <h4>5. Cancellation Policy</h4>
        <ol
          className="mb-4"
          style={{ paddingLeft: "20px", listStyleType: "none" }}
        >
          <li className="my-2">
            <strong>5.1</strong> You may cancel your subscription at any time by
            logging into your account settings or contacting our customer
            support.
          </li>
          <li className="my-2">
            <strong>5.2</strong> Cancellation will stop future recurring charges
            but will not refund any fees already paid.
          </li>
          <li className="my-2">
            <strong>5.3</strong> Upon cancellation, you will continue to have
            access to the paid features until the end of your current billing
            cycle.
          </li>
        </ol>

        <h4>6. Data Retention After Cancellation</h4>
        <ol
          className="mb-4"
          style={{ paddingLeft: "20px", listStyleType: "none" }}
        >
          <li className="my-2">
            <strong>6.1</strong> After cancellation or downgrade to a free plan,
            your data will be retained according to our data retention policy as
            outlined in our Privacy Policy.
          </li>
          <li className="my-2">
            <strong>6.2</strong> You may download your data before cancelling
            your subscription to ensure you retain all your photos.
          </li>
        </ol>

        <h4>7. Exceptions</h4>
        <ol
          className="mb-4"
          style={{ paddingLeft: "20px", listStyleType: "none" }}
        >
          <li className="my-2">
            <strong>7.1</strong> In cases of technical issues or service
            unavailability caused by Unique Snapbox, we may offer pro-rated
            refunds or service credits at our discretion.
          </li>
        </ol>

        <h4>8. Changes to This Policy</h4>
        <p>
          We reserve the right to modify this refund policy at any time. Any
          changes will be effective immediately upon posting on our website.
        </p>

        <h4>9. Contact Us</h4>
        <p>
          If you have any questions about this refund policy or would like to
          request a refund, please contact us at:
        </p>
        <address>
          Unique Snapbox
          <br />
          Email:{" "}
          <a href="mailto:officesnapbox.official@gmail.com">
            officesnapbox.official@gmail.com
          </a>
          <br />
          Phone: <a href="tel:+7099480497">7099480497</a>
        </address>

        <p className="mt-4">
          By using our Service, you acknowledge that you have read and
          understood this Refund Policy and agree to its terms.
        </p>
      </div>
    </Layout>
  );
};

export default RefundPolicy;
