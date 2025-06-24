import React, { useEffect, useState } from "react";
import Layout from "../../components/Layout/Layout";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import axios from "axios";
import ImageSection from "./ImageSection";
import TitleSection from "./TitleSection";
import ServicesSection from "./ServicesSection";
import HoursSection from "./HoursSection";
import DocumentSection from "./DocumentSection";
import ViewDocuments from "./ViewDocuments";
import { useLocation, useNavigate } from "react-router-dom";

const ManageCard = () => {
  const user = useSelector((state) => state.user);
  const [cardInfo, setCardInfo] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const getCardInfo = async () => {
      try {
        const response = await axios.get(
          `/api/v1/user/cardinfo/${user?.username}`
        );
        if (response.data.success) {
          setCardInfo(response.data.cardInfo);
          console.log(response.data.cardInfo);
        }
      } catch (error) {
        setCardInfo(null);
        toast.error(error?.response?.data?.message);
        navigate(location.state || "/");
      }
    };
    if (user?.username) {
      getCardInfo();
    } else {
      navigate("/user");
    }
  }, [user?.username]);

  return (
    cardInfo && (
      <Layout>
        <div className="container">
          <h2 className="text-center my-5 text-primary jumbotron">
            Manage Your Card
          </h2>
          <ImageSection cardInfo={cardInfo} setCardInfo={setCardInfo} />
          <TitleSection cardInfo={cardInfo} setCardInfo={setCardInfo} />
          <ServicesSection cardInfo={cardInfo} setCardInfo={setCardInfo} />
          <HoursSection cardInfo={cardInfo} setCardInfo={setCardInfo} />
          {cardInfo?.type === "Premium Plan" && (
            <>
              <DocumentSection cardInfo={cardInfo} setCardInfo={setCardInfo} />
              <ViewDocuments cardInfo={cardInfo} setCardInfo={setCardInfo} />
            </>
          )}
        </div>
      </Layout>
    )
  );
};

export default ManageCard;
