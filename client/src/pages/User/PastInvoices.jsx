import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  PDFDownloadLink,
  Image,
} from "@react-pdf/renderer";
import { useSelector } from "react-redux";
import logo from "../../assets/images/logo.png";

// Styles for the PDF document
const styles = StyleSheet.create({
  page: {
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    flexDirection: "row",
    backgroundColor: "#ffffff",
    background: "linear-gradient(to right, #ffffff, #f0f0f0)",
    boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.1)",
    position: "relative",
  },
  section: {
    margin: 10,
    marginTop: 200,
    padding: 10,
    width: "60%",
    height: "60%",
    display: "flex",
    justifyContent: "center",
    gap: "5px",
    flexDirection: "column",
    background: "linear-gradient(to bottom, #ffffff, #f0f0f0)",
    borderRadius: 8,
    boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
  },
  watermarkContainer: {
    position: "absolute",
    top: 20,
    left: 40,
    zIndex: -1, // Ensure the watermark is behind the main content
    opacity: 0.2, // Adjust the opacity of the watermark
  },
  watermarkImage: {
    width: 500 - 40 - 40, // Adjust the size of the watermark image
  },
  heading: {
    fontSize: 50,
    fontWeight: "bold",
    color: "#534d4d",
    fontStyle: "italic",
    textAlign: "center",
    margin: "10px 0",
    textShadow: "1px 1px 2px rgba(0, 0, 0, 0.2)",
  },
  info: {
    fontSize: 15,
    color: "#696161",
    textAlign: "left",
    textShadow: "1px 1px 2px rgba(0, 0, 0, 0.1)",
  },
  divider: {
    width: "calc(120%)",
    height: 0,
    borderTop: "2px dashed #696161",
    margin: "10px -10%",
  },
  time: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  amount: {
    fontSize: 20,
    color: "#363131",
    textAlign: "left",
    fontWeight: "bold",
    textShadow: "1px 1px 2px rgba(0, 0, 0, 0.1)",
  },
});

// Function to generate the PDF document
const generatePdfDocument = (invoiceData) => {
  const platformFee = 0;
  return (
    <Document>
      <Page size={{ width: 500, height: 700 }} style={styles.page}>
        <View style={styles.watermarkContainer}>
          <Image src={logo} style={styles.watermarkImage} />
        </View>
        <View style={styles.section}>
          <Text style={styles.heading}>Invoice</Text>
          <Text style={styles.info}>
            Username: {invoiceData?.user?.username}
          </Text>
          <Text style={styles.info}>Email: {invoiceData?.user?.email}</Text>
          <View style={styles.divider} />
          <View style={styles.time}>
            <Text style={styles.info}>Date: {invoiceData?.date}</Text>
            <Text style={styles.info}>{invoiceData?.time}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.time}>
            <Text style={styles.info}>Invoice Id</Text>
            <Text style={styles.info}>{invoiceData?._id}</Text>
          </View>
          <View style={styles.time}>
            <Text style={styles.info}>Transaction Id</Text>
            <Text style={styles.info}>{invoiceData?.transaction_id}</Text>
          </View>
          <View style={styles.time}>
            <Text style={styles.info}>Plan Type</Text>
            <Text style={styles.info}>{invoiceData?.type}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.time}>
            <Text style={styles.amount}>Amount</Text>
            <Text style={styles.amount}>{invoiceData?.totalAmount}</Text>
          </View>
          <View style={styles.time}>
            <Text style={styles.info}>Service charge</Text>
            <Text style={styles.info}>
              {invoiceData?.totalAmount > 0
                ? invoiceData?.totalAmount - platformFee
                : "0"}
            </Text>
          </View>
          <View style={styles.time}>
            <Text style={styles.info}>Plateform Fee</Text>
            <Text style={styles.info}>
              {invoiceData?.totalAmount > 0 ? platformFee : "0"}
            </Text>
          </View>
          <View style={styles.time}>
            <Text style={styles.info}>Sub-total</Text>
            <Text style={styles.info}>{invoiceData?.totalAmount}</Text>
          </View>
        </View>
      </Page>
    </Document>
  );
};

const PastInvoices = ({ payments }) => {
  const user = useSelector((state) => state.user);
  console.log(user);
  return (
    <div className="tab-pane" id="timeline">
      <div className="card-body p-0">
        <div className="table-responsive">
          <table className="table table-bordered table-striped table-hover text-dark">
            <thead className="thead-light">
              <tr>
                <th>Date</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {payments?.map((payment, index) => (
                <tr key={payment._id}>
                  <td>
                    {new Date(payment?.updatedAt).toLocaleDateString(
                      undefined,
                      {
                        year: "2-digit",
                        month: "short",
                        day: "numeric",
                      }
                    )}
                  </td>
                  <td>{payment.type}</td>
                  <td>INR {payment.amount}</td>
                  <td>
                    {payment?.isVerified ? (
                      <span className="badge bg-success">Verified</span>
                    ) : (
                      <span className="badge bg-danger">Pending</span>
                    )}
                  </td>
                  <td>
                    {payment?.isVerified ? (
                      <PDFDownloadLink
                        document={generatePdfDocument({
                          user,
                          _id: payment._id,
                          type: payment.type,
                          date: new Date(
                            payment?.updatedAt
                          ).toLocaleDateString(),
                          time:
                            new Date(payment?.updatedAt).getHours() +
                            " : " +
                            new Date(payment?.updatedAt).getMinutes(),
                          totalAmount: payment.amount,
                          transaction_id: payment.transaction_id,
                        })}
                        fileName={`invoice_${payment._id}.pdf`}
                      >
                        {({ blob, url, loading, error }) =>
                          loading ? (
                            <span className="text-muted">
                              Loading document...
                            </span>
                          ) : (
                            <button className="btn btn-sm btn-outline-secondary">
                              Download PDF Invoice
                            </button>
                          )
                        }
                      </PDFDownloadLink>
                    ) : (
                      <span className="text-muted">Not verified</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PastInvoices;
